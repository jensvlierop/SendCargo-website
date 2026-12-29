/**
 * Puts `dist` on the hosting over SFTP. The button "Upload website" on GitHub runs this: see "The hosting" in docs/guide.md.
 *
 *   node scripts/hosting.mjs check     looks, and changes nothing
 *   node scripts/hosting.mjs upload    uploads; stops when it would replace a file that it did not put there
 *   node scripts/hosting.mjs upload --move-old    moves such files to a folder beside the website first
 *
 * The logs on GitHub are public. So never print the password, or names of files on the hosting that are not part of this website.
 */
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { posix, relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import Client from "ssh2-sftp-client";

/** The list of files that this script put on the hosting. It only ever replaces or deletes files on this list. */
export const LIST = ".sendcargo-files.json";
/** These decide what a visitor sees first, so an old one counts as in the way, also when we don't have a file with that name. */
const FRONT = ["index.html", "index.htm", "index.php"];

/** A reason to stop that the person can do something about. */
export class Stop extends Error {}

const safe = name => typeof name === "string" && name !== "" && !name.startsWith("/") && !name.includes("\\") && posix.normalize(name) === name && name.split("/")[0] !== "..";

function localFiles(dist) {
  const files = new Map();
  for (const entry of readdirSync(dist, { recursive: true, withFileTypes: true })) if (entry.isFile()) {
    const path = resolve(entry.parentPath, entry.name);
    files.set(relative(dist, path).split(sep).join("/"), createHash("sha256").update(readFileSync(path)).digest("hex"));
  }
  if (!files.has("index.html")) throw new Stop("There is no built website in dist. Run npm run build first.");
  return files;
}

async function connect({ host, port = 22, user, password, fingerprint }) {
  const sftp = new Client(); let seen, accepts = "", asked = false;
  sftp.on("keyboard-interactive", (_name, _text, _lang, prompts, finish) => { asked = true; finish(prompts.map(() => password)); });
  try {
    await sftp.connect({
      host, port, username: user, password, tryKeyboard: true, readyTimeout: 20_000,
      // Only to learn which ways to sign in the server accepts. The rest of these lines is not kept or shown.
      debug: line => { const found = /USERAUTH_FAILURE \((.*)\)/.exec(line); if (found) accepts = found[1]; },
      // Runs before the password is sent, so that a stranger who poses as the hosting never gets it.
      hostVerifier: key => { seen = `SHA256:${createHash("sha256").update(key).digest("base64").replace(/=+$/, "")}`; return seen === fingerprint; },
    });
  } catch (error) {
    await sftp.end().catch(() => {});
    if (seen && !fingerprint) throw new Stop(`The hosting answers. Its fingerprint is ${seen}\nPut it in hosting.json as "fingerprint", and run this again. The password was not sent.`);
    if (seen && seen !== fingerprint) throw new Stop(`The hosting shows another fingerprint than the one in hosting.json: ${seen}\nThe password was not sent. Ask the hosting company whether they changed their server before you change hosting.json.`);
    if (/authentication/i.test(error.message)) throw new Stop(`The hosting does not accept the username or password. Check HOSTING_USER and HOSTING_PASSWORD in the secrets on GitHub.
Ways to sign in that the server accepts: ${accepts || "unknown"}.${asked ? " It asked for the password itself." : ""}${password !== password.trim() ? " HOSTING_PASSWORD starts or ends with a space or an empty line." : ""}${/\s|@/.test(user) ? " HOSTING_USER has a space or an @ in it." : ""}`);
    throw error;
  }
  return sftp;
}

/** Says which of the usual folders for a website exist, for when hosting.json has no folder yet. */
async function suggest(sftp) {
  const lines = [], names = ["httpd.www", "public_html", "www"];
  if (await sftp.exists("webroots")) for (const item of (await sftp.list("webroots")).slice(0, 10)) if (item.type !== "-") names.push(`webroots/${item.name}`);
  for (const name of names) if (await sftp.exists(name)) {
    const items = await sftp.list(name); lines.push(`- ${name}: ${items.length} item(s)${items.some(item => FRONT.includes(item.name)) ? ", with a home page" : ""}`);
  }
  return lines.length ? `Found:\n${lines.join("\n")}` : "None of the usual folders were found.";
}

async function readList(sftp, root) {
  const path = posix.join(root, LIST);
  if (!await sftp.exists(path)) return new Map();
  try {
    const { files } = JSON.parse(String(await sftp.get(path))), list = new Map(Object.entries(files));
    if (![...list.keys()].every(safe)) throw new Error();
    return list;
  } catch { throw new Stop(`The list ${LIST} on the hosting can't be read, so it is not clear which files are ours. Nothing was changed.`); }
}

/** Everything on the hosting in the folders that the website uses: name → "-" file, "d" folder, "l" link. */
async function remoteFiles(sftp, root, names) {
  const found = new Map(), dirs = new Set(["."]);
  for (const name of names) for (let dir = posix.dirname(name); dir !== "."; dir = posix.dirname(dir)) dirs.add(dir);
  for (const dir of [...dirs].sort((a, b) => a === "." ? -1 : b === "." ? 1 : a < b ? -1 : 1))
    if (dir === "." || found.get(dir) === "d") for (const item of await sftp.list(posix.join(root, dir))) found.set(posix.join(dir, item.name), item.type);
  return { found, dirs };
}

async function each(items, work) {
  const queue = [...items];
  await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await work(queue.shift()); }));
}

export async function run({ mode, moveOld = false, dist = "dist", folder, log = console.log, ...login }) {
  if (mode !== "check" && mode !== "upload") throw new Stop("Say what to do: check or upload.");
  for (const [key, name] of [["host", "HOSTING_HOST"], ["user", "HOSTING_USER"], ["password", "HOSTING_PASSWORD"]]) if (!login[key]) throw new Stop(`${name} is missing. Add it to the secrets on GitHub.`);
  const local = localFiles(resolve(dist)), sftp = await connect(login);
  try {
    log("Signed in to the hosting.");
    if (!folder) throw new Stop(`Put the folder of the website in hosting.json as "folder". ${await suggest(sftp)}`);
    if (!["d", "l"].includes(await sftp.exists(folder))) throw new Stop(`The folder in hosting.json does not exist on the hosting. ${await suggest(sftp)}`);
    const root = await sftp.realPath(folder), at = name => posix.join(root, name);
    if (root === "/") throw new Stop("The folder in hosting.json is the top of the hosting. Choose the folder of the website.");

    const ours = await readList(sftp, root), { found, dirs } = await remoteFiles(sftp, root, new Set([...local.keys(), ...ours.keys()]));
    const needed = new Set([...local.keys()].flatMap(name => { const up = []; for (let d = posix.dirname(name); d !== "."; d = posix.dirname(d)) up.push(d); return up; }));
    const clash = [...[...needed].filter(dir => found.has(dir) && found.get(dir) !== "d"), ...[...local.keys()].filter(name => found.has(name) && found.get(name) !== "-")];
    if (clash.length) throw new Stop(`A folder and a file have the same name: ${clash.slice(0, 20).join(", ")}. Nothing was changed. Move them by hand.`);

    const old = [...new Set([...local.keys(), ...FRONT])].filter(name => found.has(name) && !ours.has(name));
    const send = [...local].filter(([name, hash]) => !found.has(name) || ours.get(name) !== hash).map(([name]) => name);
    const gone = [...ours.keys()].filter(name => !local.has(name) && found.get(name) === "-");
    log(`The website has ${local.size} files. To send: ${send.length}. Of an earlier upload and no longer needed: ${gone.length}.`);
    log(old.length ? `In the way, and not put there by this button: ${old.slice(0, 20).join(", ")}${old.length > 20 ? ` and ${old.length - 20} more` : ""}.` : "No other files are in the way.");
    if (mode === "check") { log("This was only a check. Nothing was changed."); return { send, gone, old }; }
    if (old.length && !moveOld) throw new Stop("Nothing was changed. To go on, run this again and tick the box to move the old files. They are kept in a folder beside the website.");

    if (old.length) {
      const aside = posix.join(posix.dirname(root), `sendcargo-old-files-${new Date().toISOString().slice(0, 19).replace(/\D/g, "")}`);
      await sftp.mkdir(aside);
      for (const name of old) { if (name.includes("/")) await sftp.mkdir(posix.join(aside, posix.dirname(name)), true); await sftp.rename(at(name), posix.join(aside, name)); }
      log(`Moved ${old.length} old file(s) to ${posix.basename(aside)}, beside the folder of the website.`);
    }

    // First the list, with an empty mark for what is still on its way: after a broken upload the next one knows which files are ours, and sends them again.
    const writeList = files => sftp.put(Buffer.from(JSON.stringify({ files: Object.fromEntries(files) })), at(LIST));
    const sending = new Set(send);
    await writeList([...ours, ...local].map(([name, hash]) => [name, sending.has(name) ? "" : hash]));
    for (const dir of [...needed].sort()) if (dirs.has(dir) && !found.has(dir)) await sftp.mkdir(at(dir));
    // Pages last, so that a new page never asks for a picture or style that is not there yet.
    const put = name => sftp.fastPut(resolve(dist, name), at(name));
    await each(send.filter(name => !name.endsWith(".html")), put);
    await each(send.filter(name => name.endsWith(".html")), put);
    await each(gone, name => sftp.delete(at(name)));
    await writeList(local);
    log("The website is uploaded.");
    return { send, gone, old };
  } finally { await sftp.end().catch(() => {}); }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const env = process.env, { fingerprint, folder } = JSON.parse(readFileSync(new URL("../hosting.json", import.meta.url), "utf8"));
  try {
    await run({ mode: process.argv[2], moveOld: process.argv.includes("--move-old"), host: env.HOSTING_HOST?.trim(), user: env.HOSTING_USER?.trim(), password: env.HOSTING_PASSWORD, fingerprint, folder });
  } catch (error) { console.error(error instanceof Stop ? error.message : `Something went wrong: ${error.message}`); process.exit(1); }
}
