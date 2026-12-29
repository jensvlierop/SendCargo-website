import { expect, test } from "@playwright/test";
import { createHash } from "node:crypto";
import { closeSync, existsSync, mkdirSync, mkdtempSync, openSync, readdirSync, readFileSync, readSync, realpathSync, renameSync, statSync, unlinkSync, writeFileSync, writeSync } from "node:fs";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import ssh2 from "ssh2";
import { LIST, run } from "../scripts/hosting.mjs";

/** A pretend hosting: an SFTP server that keeps its files in a temporary folder. */
const { Server, utils } = ssh2, { STATUS_CODE: S, flagsToString } = utils.sftp, key = utils.generateKeyPairSync("ed25519");
const fingerprint = `SHA256:${createHash("sha256").update((utils.parseKey(key.public) as { getPublicSSH(): Buffer }).getPublicSSH()).digest("base64").replace(/=+$/, "")}`;
let home: string, dist: string, server: any, port: number, passwords: string[], failOn: string | null;

test.beforeEach(async () => {
  home = realpathSync(mkdtempSync(join(tmpdir(), "hosting-"))); dist = realpathSync(mkdtempSync(join(tmpdir(), "dist-"))); passwords = []; failOn = null;
  mkdirSync(join(home, "web"));
  server = new Server({ hostKeys: [key.private] }, (client: any) => {
    client.on("error", () => {});
    client.on("authentication", (a: any) => {
      if (a.method !== "password") return a.reject(["password"]);
      passwords.push(a.password); return a.password === "right" ? a.accept() : a.reject(["password"]);
    });
    client.on("session", (accept: any) => accept().on("sftp", (open: any) => {
      const s = open(), handles = new Map<number, any>(); let next = 0;
      const real = (p: string) => p.startsWith(home) ? p : join(home, p);
      const attrs = (p: string) => { const t = statSync(p); return { mode: t.mode, uid: 0, gid: 0, size: t.size, atime: 0, mtime: 0 }; };
      const handle = (v: any) => { const b = Buffer.alloc(4); b.writeUInt32BE(next); handles.set(next++, v); return b; };
      const of = (b: Buffer) => handles.get(b.readUInt32BE(0));
      const on = (name: string, work: (id: number, ...rest: any[]) => void) => s.on(name, (id: number, ...rest: any[]) => { try { work(id, ...rest); } catch (e: any) { s.status(id, e.code === "ENOENT" ? S.NO_SUCH_FILE : S.FAILURE); } });
      const ok = (id: number) => s.status(id, S.OK);
      on("REALPATH", (id, p) => s.name(id, [{ filename: realpathSync(real(p)), longname: "", attrs: {} }]));
      for (const name of ["STAT", "LSTAT"]) on(name, (id, p) => s.attrs(id, attrs(real(p))));
      on("FSTAT", (id, h) => s.attrs(id, attrs(of(h).path)));
      on("OPENDIR", (id, p) => s.handle(id, handle({ path: real(p), names: readdirSync(real(p)) })));
      on("READDIR", (id, h) => { const d = of(h), names = d.names.splice(0); return names.length ? s.name(id, names.map((n: string) => { const a = attrs(join(d.path, n)); return { filename: n, longname: `${a.mode & 0o040000 ? "d" : "-"}rw-r--r-- 1 u g 0 Jan 1 00:00 ${n}`, attrs: a }; })) : s.status(id, S.EOF); });
      on("OPEN", (id, p, flags) => { if (failOn && p.endsWith(failOn)) throw new Error("full"); s.handle(id, handle({ path: real(p), fd: openSync(real(p), flagsToString(flags)!) })); });
      on("READ", (id, h, at, length) => { const b = Buffer.alloc(length), n = readSync(of(h).fd, b, 0, length, at); if (n) s.data(id, b.subarray(0, n)); else s.status(id, S.EOF); });
      on("WRITE", (id, h, at, data) => { writeSync(of(h).fd, data, 0, data.length, at); ok(id); });
      on("CLOSE", (id, h) => { const v = of(h); if (v.fd !== undefined) closeSync(v.fd); ok(id); });
      for (const name of ["SETSTAT", "FSETSTAT"]) on(name, id => ok(id));
      on("MKDIR", (id, p) => { mkdirSync(real(p)); ok(id); });
      on("RENAME", (id, a, b) => { renameSync(real(a), real(b)); ok(id); });
      on("REMOVE", (id, p) => { unlinkSync(real(p)); ok(id); });
    }));
  });
  await new Promise<void>(done => server.listen(0, "127.0.0.1", done)); port = (server.address() as AddressInfo).port;
  build({ "index.html": "home", "about/index.html": "about", "_astro/a.css": "a" });
});
test.afterEach(() => { server.close(); });

function build(files: Record<string, string>) { for (const [name, text] of Object.entries(files)) { mkdirSync(dirname(join(dist, name)), { recursive: true }); writeFileSync(join(dist, name), text); } }
const web = (name: string) => join(home, "web", name), text = (name: string) => readFileSync(web(name), "utf8"), lines: string[] = [];
const go = (mode: string, more = {}) => run({ mode, dist, host: "127.0.0.1", port, user: "u", password: "right", fingerprint, folder: "web", log: (l: string) => lines.push(l), ...more });

test("a check changes nothing on the hosting", async () => {
  expect((await go("check")).send).toHaveLength(3); expect(readdirSync(home)).toEqual(["web"]); expect(readdirSync(web(""))).toEqual([]);
});
test("the password is not sent to a server that we don't know", async () => {
  await expect(go("check", { fingerprint: null })).rejects.toThrow(fingerprint);
  await expect(go("upload", { fingerprint: "SHA256:other" })).rejects.toThrow("another fingerprint"); expect(passwords).toEqual([]);
});
test("a wrong password and a wrong folder say what to do", async () => {
  await expect(go("upload", { password: "wrong" })).rejects.toThrow(/HOSTING_PASSWORD[^]*accepts: password/); await expect(go("upload", { folder: "nowhere" })).rejects.toThrow("does not exist"); await expect(go("upload", { folder: null })).rejects.toThrow("hosting.json");
  mkdirSync(join(home, "webroots/5dfa"), { recursive: true }); writeFileSync(join(home, "webroots/5dfa/index.html"), "old"); await expect(go("check", { folder: null })).rejects.toThrow("- webroots/5dfa: 1 item(s), with a home page");
});
test("a second upload sends only what changed and removes only what we put there", async () => {
  writeFileSync(web("mine.pdf"), "keep"); mkdirSync(web("_astro")); writeFileSync(web("_astro/other.css"), "keep");
  await go("upload"); expect([text("index.html"), text("about/index.html"), text("_astro/a.css")]).toEqual(["home", "about", "a"]);
  unlinkSync(join(dist, "_astro/a.css")); build({ "index.html": "new home", "_astro/b.css": "b" });
  const result = await go("upload"); expect(result.send.sort()).toEqual(["_astro/b.css", "index.html"]); expect(result.gone).toEqual(["_astro/a.css"]);
  expect(existsSync(web("_astro/a.css"))).toBe(false); expect([text("index.html"), text("mine.pdf"), text("_astro/other.css")]).toEqual(["new home", "keep", "keep"]);
});
test("old files stop the upload, and move aside only when somebody asks for it", async () => {
  writeFileSync(web("index.php"), "old shop"); mkdirSync(web("about")); writeFileSync(web("about/index.html"), "old about");
  await expect(go("upload")).rejects.toThrow("Nothing was changed"); expect(readdirSync(web("")).sort()).toEqual(["about", "index.php"]); expect(text("about/index.html")).toBe("old about");
  await go("upload", { moveOld: true }); expect(text("about/index.html")).toBe("about"); expect(existsSync(web("index.php"))).toBe(false);
  const aside = readdirSync(home).find(n => n.startsWith("sendcargo-old-files-"))!; expect(readFileSync(join(home, aside, "index.php"), "utf8")).toBe("old shop"); expect(readFileSync(join(home, aside, "about/index.html"), "utf8")).toBe("old about");
});
test("after an upload that broke off, the next one finishes it", async () => {
  await go("upload"); build({ "index.html": "new home", "about/index.html": "new about" });
  failOn = "about/index.html"; await expect(go("upload")).rejects.toThrow(); failOn = null;
  await go("upload"); expect([text("index.html"), text("about/index.html")]).toEqual(["new home", "new about"]);
});
test("a damaged list on the hosting never deletes anything outside the website", async () => {
  writeFileSync(join(home, "private.txt"), "keep"); writeFileSync(web(LIST), JSON.stringify({ files: { "../private.txt": "" } }));
  await expect(go("upload")).rejects.toThrow("can't be read"); expect(existsSync(join(home, "private.txt"))).toBe(true);
});
