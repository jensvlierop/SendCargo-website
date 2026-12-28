import { both } from "../lib/lang";
/** The forms. Each kind of visitor has its own, with only the questions that somebody at SendCargo needs to call back with an answer. */
export type FormKind = "quote" | "project" | "carrier" | "warehouse" | "agent" | "broker" | "partner" | "contact";
export type Field = { name: keyof (typeof form)["en"]["fields"]; type?: "text" | "area" | "one" | "some" | "date"; optional?: boolean; full?: boolean; auto?: string };
const company: Field = { name: "company", auto: "organization" }, you: Field[] = [{ name: "name", auto: "name" }, { name: "reach", auto: "email" }];
/** The steps of each form, with the fields of each step. */
export const FORMS: Record<FormKind, { step: keyof (typeof form)["en"]["steps"]; fields: Field[] }[]> = {
  quote: [{ step: "route", fields: [{ name: "from" }, { name: "to" }, { name: "mode", type: "one" }] }, { step: "goods", fields: [{ name: "goods", type: "area" }, { name: "date", type: "date", optional: true }] }, { step: "you", fields: [{ ...company, optional: true, full: true }, ...you] }],
  project: [{ step: "project", fields: [{ name: "site", full: true }, { name: "day", type: "date", full: true }, { name: "parts", type: "area" }] }, { step: "you", fields: [{ ...company, full: true }, ...you] }],
  carrier: [{ step: "work", fields: [{ name: "does", type: "some" }, { name: "routes", full: true }, { name: "fleet", optional: true, full: true }] }, { step: "company", fields: [company, { name: "country", auto: "country-name" }, ...you] }],
  warehouse: [{ step: "space", fields: [{ name: "place", full: true }, { name: "jobs", type: "some" }, { name: "room", optional: true, full: true }] }, { step: "company", fields: [{ ...company, full: true }, ...you] }],
  agent: [{ step: "country", fields: [{ name: "countries", full: true }, { name: "knows", type: "some" }, { name: "languages", optional: true, full: true }] }, { step: "company", fields: [{ ...company, full: true }, ...you] }],
  broker: [{ step: "licence", fields: [{ name: "licensed", full: true }, { name: "best", optional: true, full: true }] }, { step: "company", fields: [{ ...company, full: true }, ...you] }],
  partner: [{ step: "idea", fields: [{ name: "organisation" }, { name: "country", auto: "country-name" }, { name: "idea", type: "area" }, ...you] }],
  contact: [{ step: "message", fields: [{ name: "subject", type: "one" }, { name: "message", type: "area" }, ...you] }],
};
/** The sign in front of each field and choice. */
export const ICONS = {
  fields: { goods: "package", date: "calendar", site: "pin", day: "calendar", parts: "boxes", routes: "globe", fleet: "truck", place: "warehouse", room: "boxes", countries: "globe", languages: "languages", licensed: "done", best: "package", organisation: "building", idea: "message", company: "building", country: "globe", message: "message", name: "user", reach: "mail" } as Record<string, string>,
  options: { advise: "compass", sea: "ship", road: "truck", air: "plane", combine: "combine", store: "boxes", pack: "open", cool: "cold", bonded: "lock", ports: "anchor", airports: "flight", borders: "truck", offices: "bank", ship: "package", join: "hands", partnership: "building", press: "news" } as Record<string, string>,
};
type Ask = { label: string; hint?: string; options?: Record<string, string> };
const asks = <T extends Record<string, Ask>>(x: T): { [K in keyof T]: Ask } => x;
export const form = both(
  {
    steps: { route: "The route", goods: "The goods", you: "Your details", project: "The project", work: "Your work", company: "Your company", space: "Your space", country: "Your country", licence: "Your licence", idea: "Your idea", message: "Your message" },
    fields: asks({
      from: { label: "From", hint: "City, port or factory address" }, to: { label: "To", hint: "City, port or address" }, mode: { label: "How should it travel?", options: { advise: "Advise me", sea: "By sea", road: "By road", air: "By air" } },
      goods: { label: "What are you sending?", hint: "The goods, and the weight or number of pallets if you know it" }, date: { label: "Ready to leave on" },
      site: { label: "Where is the site?", hint: "City or address" }, day: { label: "On which day must it be there?" }, parts: { label: "What has to come?", hint: "The goods, from which countries, and the size and weight of the largest piece" },
      does: { label: "What do you do?", options: { road: "Road transport", sea: "Sea transport", air: "Air transport", combine: "Combine loads" } }, routes: { label: "Where do you work?", hint: "Countries or routes, such as Jeddah to Riyadh" }, fleet: { label: "How large is your fleet?", hint: "Such as: 10 trucks, 4 of them cooled" },
      place: { label: "Where is your warehouse?", hint: "City and country" }, jobs: { label: "What can you do there?", options: { store: "Store pallets", pack: "Pack and unpack containers", cool: "Keep goods cooled", bonded: "Store goods before customs clearance" } }, room: { label: "How many pallets have room now?", hint: "About is enough" },
      countries: { label: "In which countries do you work?" }, knows: { label: "What do you know well?", options: { ports: "Ports", airports: "Airports", borders: "Border crossings", offices: "Authorities and papers" } }, languages: { label: "Which languages does your team speak?" },
      licensed: { label: "In which countries are you licensed?" }, best: { label: "Which goods do you know best?" },
      organisation: { label: "Organisation" }, idea: { label: "What do you have in mind?" }, company: { label: "Company" }, country: { label: "Country" },
      subject: { label: "What is it about?", options: { ship: "Sending goods", join: "Joining the network", partnership: "Partnerships", press: "Press" } }, message: { label: "Your message" },
      name: { label: "Your name" }, reach: { label: "Email or phone", hint: "A phone number with country code" },
    }),
    send: { quote: "Request a quote", project: "Request a plan", carrier: "Join as a carrier", warehouse: "Offer your space", agent: "Become an agent", broker: "Join as a customs broker", partner: "Start the conversation", contact: "Send your message" },
    next: "Next", back: "Back", swap: "Swap from and to", suggest: "Places", again: "Fill in another one", soon: [[7, "In a week"], [14, "In two weeks"], [30, "In a month"]] as [number, string][], optional: "optional", progress: "Steps of the form",
    privacy: "We use your details only to answer you.", privacyLink: "Read the privacy notice",
    missing: "Fill in this field.", missingKind: "Choose at least one.", badReach: "Fill in an email address, or a phone number with country code.",
    sending: "Sending", sent: "Thank you. We received it.", sentText: "Someone from SendCargo will contact you.", failed: "It was not sent. Your answers are still here, so you can try again.",
    whatsapp: "Send by WhatsApp", email: "Send by email", compose: "Your message is ready. Choose how to send it.",
    preview: "Nothing was sent. This website is a preview and is not connected to an inbox yet.",
  },
  {
    steps: { route: "المسار", goods: "البضاعة", you: "بياناتكم", project: "المشروع", work: "عملكم", company: "شركتكم", space: "مساحتكم", country: "بلدكم", licence: "ترخيصكم", idea: "فكرتكم", message: "رسالتكم" },
    fields: asks({
      from: { label: "من", hint: "مدينة أو ميناء أو مصنع" }, to: { label: "إلى", hint: "مدينة أو ميناء أو عنوان" }, mode: { label: "كيف تُنقل؟", options: { advise: "انصحوني", sea: "بحرًا", road: "برًا", air: "جوًا" } },
      goods: { label: "ما الذي تريدون شحنه؟", hint: "البضاعة، والوزن أو عدد المنصات إن كان معروفًا" }, date: { label: "تاريخ جاهزية البضاعة" },
      site: { label: "أين الموقع؟", hint: "المدينة أو العنوان" }, day: { label: "في أي يوم يجب أن تصل؟" }, parts: { label: "ما الذي يجب أن يصل؟", hint: "البضاعة، وبلدان المنشأ، ومقاس أكبر قطعة ووزنها" },
      does: { label: "ما نشاطكم؟", options: { road: "نقل بري", sea: "نقل بحري", air: "نقل جوي", combine: "تجميع الحمولات" } }, routes: { label: "أين تعملون؟", hint: "البلدان أو المسارات، مثل جدة إلى الرياض" }, fleet: { label: "ما حجم أسطولكم؟", hint: "مثل: 10 شاحنات، 4 منها مبرّدة" },
      place: { label: "أين يقع مستودعكم؟", hint: "المدينة والبلد" }, jobs: { label: "ما الذي يمكنكم القيام به فيه؟", options: { store: "تخزين المنصات", pack: "تعبئة الحاويات وتفريغها", cool: "التخزين المبرّد", bonded: "التخزين قبل التخليص الجمركي" } }, room: { label: "كم منصة تتسع لديكم الآن؟", hint: "يكفي رقم تقريبي" },
      countries: { label: "في أي بلدان تعملون؟" }, knows: { label: "ما الذي تعرفونه جيدًا؟", options: { ports: "الموانئ", airports: "المطارات", borders: "المعابر الحدودية", offices: "الجهات الحكومية والمستندات" } }, languages: { label: "ما اللغات التي يتحدثها فريقكم؟" },
      licensed: { label: "في أي بلدان لديكم ترخيص؟" }, best: { label: "ما البضائع التي تعرفونها أكثر؟" },
      organisation: { label: "الجهة" }, idea: { label: "ما الذي تفكرون فيه؟" }, company: { label: "الشركة" }, country: { label: "البلد" },
      subject: { label: "ما الموضوع؟", options: { ship: "شحن بضائع", join: "الانضمام إلى الشبكة", partnership: "الشراكات", press: "الإعلام" } }, message: { label: "الرسالة" },
      name: { label: "الاسم" }, reach: { label: "البريد الإلكتروني أو الهاتف", hint: "رقم الهاتف مع رمز الدولة" },
    }),
    send: { quote: "طلب عرض سعر", project: "طلب خطة", carrier: "الانضمام كناقل", warehouse: "عرض مساحتكم", agent: "العمل كوكيل", broker: "الانضمام كمخلّص جمركي", partner: "بدء الحديث", contact: "إرسال الرسالة" },
    next: "التالي", back: "السابق", swap: "تبديل نقطة الانطلاق والوجهة", suggest: "أماكن", again: "تعبئة نموذج آخر", soon: [[7, "بعد أسبوع"], [14, "بعد أسبوعين"], [30, "بعد شهر"]] as [number, string][], optional: "اختياري", progress: "خطوات النموذج",
    privacy: "نستخدم بياناتكم للرد عليكم فقط.", privacyLink: "قراءة إشعار الخصوصية",
    missing: "يرجى تعبئة هذا الحقل.", missingKind: "يرجى اختيار خيار واحد على الأقل.", badReach: "يرجى كتابة بريد إلكتروني، أو رقم هاتف مع رمز الدولة.",
    sending: "جارٍ الإرسال", sent: "شكرًا لكم، وصلنا طلبكم.", sentText: "سيتواصل معكم أحد أفراد فريق سند كارجو.", failed: "لم يتم الإرسال. ما زالت إجاباتكم هنا، ويمكنكم المحاولة مرة أخرى.",
    whatsapp: "إرسال عبر واتساب", email: "إرسال بالبريد الإلكتروني", compose: "رسالتكم جاهزة. اختاروا طريقة الإرسال.",
    preview: "لم يتم إرسال أي شيء. هذا الموقع نسخة للمعاينة وليس مرتبطًا بصندوق بريد بعد.",
  },
);
export const contact = both(
  { title: "Contact", h1: "Talk to SendCargo", lead: "Do you want a price? The quote form is faster, because it asks for what we need to know.", quote: "Request a quote", join: "Join the network", direct: "Or contact us directly", phone: "Phone", email: "Email" },
  { title: "التواصل", h1: "تواصلوا مع سند كارجو", lead: "هل تريدون سعرًا؟ نموذج طلب عرض السعر أسرع، لأنه يسأل عمّا نحتاج إلى معرفته.", quote: "طلب عرض سعر", join: "الانضمام إلى الشبكة", direct: "أو تواصلوا معنا مباشرة", phone: "الهاتف", email: "البريد الإلكتروني" },
);
export const privacy = both(
  {
    title: "Privacy notice", h1: "Privacy notice", lead: "What happens with your details when you use this website.",
    list: [
      ["What we ask", "Only what you fill in on a form: your name, how we can reach you, your company, and what you want to send or carry."],
      ["Why we use it", "To answer you, to make a quote, or to start your application to the network. We don’t sell your details and don’t use them for advertising."],
      ["Who can read it", "The people at SendCargo who answer you. A carrier only gets your details when a shipment needs it."],
      ["How long we keep it", "Until your question is answered. If you become a customer or partner, your details become part of that file. Otherwise we delete them."],
      ["Cookies and tracking", "This website sets no cookies and has no trackers. The fonts and pictures come from the website itself."],
      ["Your rights", "You can ask to see, correct or delete your details. European and Saudi privacy law give you these rights, and the right to complain to the privacy authority in your country."],
    ],
    who: "Who is responsible", ask: "Ask us about your details",
  },
  {
    title: "إشعار الخصوصية", h1: "إشعار الخصوصية", lead: "ما الذي يحدث لبياناتكم عند استخدام هذا الموقع.",
    list: [
      ["ما الذي نطلبه", "ما تكتبونه في النموذج فقط: الاسم، ووسيلة التواصل، والشركة، وما تريدون شحنه أو نقله."],
      ["لماذا نستخدمه", "للرد عليكم، أو إعداد عرض سعر، أو بدء طلب انضمامكم إلى الشبكة. لا نبيع بياناتكم ولا نستخدمها في الإعلانات."],
      ["من يمكنه قراءته", "موظفو سند كارجو الذين يردون عليكم. ولا يحصل الناقل على بياناتكم إلا إذا احتاجت الشحنة إلى ذلك."],
      ["مدة الاحتفاظ", "حتى نجيب عن سؤالكم. وإذا أصبحتم عملاء أو شركاء تصبح بياناتكم جزءًا من ذلك الملف، وإلا فإننا نحذفها."],
      ["ملفات الارتباط والتتبع", "لا يضع هذا الموقع ملفات ارتباط ولا يستخدم أدوات تتبع. والخطوط والصور من الموقع نفسه."],
      ["حقوقكم", "يمكنكم طلب الاطلاع على بياناتكم أو تصحيحها أو حذفها. وتمنحكم الأنظمة الأوروبية والسعودية هذه الحقوق، وحق تقديم شكوى إلى جهة حماية البيانات في بلدكم."],
    ],
    who: "الجهة المسؤولة", ask: "السؤال عن بياناتكم",
  },
);
