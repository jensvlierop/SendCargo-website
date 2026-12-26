/** Everything that changes from one installation to the next. Fill this in before the launch: `npm run check:launch` says what is missing. */
export const site = {
  /** The address of the website, without a slash at the end. */
  url: "https://www.sendcargo.example",
  /** While false, search engines are asked to leave the website out. */
  launched: false,
  /** Where the forms go. Leave a line null when it does not exist: the website then hides it. */
  contact: {
    /** A web address that accepts the form as JSON (POST). Without it, the form opens the visitor's own WhatsApp or email with the answers filled in. */
    formUrl: null as string | null,
    email: null as string | null,
    /** With country code, such as "+31 10 000 0000". */
    phone: null as string | null,
    whatsapp: null as string | null,
  },
  /** The company behind the website, for the privacy notice and the bottom of each page. */
  company: { legalName: null as string | null, address: null as string | null, registration: null as string | null },
};
