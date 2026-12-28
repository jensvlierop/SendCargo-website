/** Generic on purpose. Details about the operations follow from the owner: add only what is confirmed. */
import { both } from "../lib/lang";
export const about = both(
  {
    title: "About",
    h1: "A freight forwarder that builds its own platform",
    lead: "SendCargo is a logistics company that works internationally in Europe. We arrange transport, storage and customs for companies that trade across borders.",
    why: { h: "Why freight needs one plan", p: ["A shipment between two continents passes through many hands: a trucker, a warehouse, a shipping line, a customs broker, another trucker. Each of them needs to know what the others are doing.", "That is why SendCargo has its own platform. It holds one plan for each shipment, and everyone who works on it reads the same steps and the same dates. We are opening it on the route between Europe and Saudi Arabia, for companies of every size."] },
    hands: { label: "One shipment in five hands", list: ["Trucker", "Warehouse", "Shipping line", "Customs broker", "Trucker"], plan: "One plan, from the first door to the last" },
    values: { h: "How we work", list: [["Open", "Independent companies do the transport, and every one that passes our check can take part."], ["Clear", "One price that shows its parts, one plan that shows its steps, and plain words for both."], ["Careful", "We check companies, papers and goods before the journey starts, because that is when a problem is still small."]] },
    photos: { h: "Photos", p: "The photos come from Unsplash. They were made by" },
  },
  {
    title: "من نحن",
    h1: "شركة شحن تبني منصتها بنفسها",
    lead: "سند كارجو شركة خدمات لوجستية تعمل دوليًا في أوروبا. نرتب النقل والتخزين والتخليص الجمركي للشركات التي تتاجر عبر الحدود.",
    why: { h: "لماذا يحتاج الشحن إلى خطة واحدة", p: ["تمر الشحنة بين قارتين بأيدٍ كثيرة: ناقل بري، ومستودع، وخط ملاحي، ومخلّص جمركي، ثم ناقل بري آخر. ويحتاج كل منهم إلى معرفة ما يفعله الآخرون.", "لهذا السبب لسند كارجو منصتها الخاصة. فيها خطة واحدة لكل شحنة، ويقرأ كل من يعمل عليها الخطوات نفسها والتواريخ نفسها. ونفتحها الآن على المسار بين أوروبا والسعودية للشركات من كل الأحجام."] },
    hands: { label: "شحنة واحدة بين خمس أيدٍ", list: ["ناقل بري", "مستودع", "خط ملاحي", "مخلّص جمركي", "ناقل بري"], plan: "خطة واحدة من الباب الأول إلى الباب الأخير" },
    values: { h: "كيف نعمل", list: [["الانفتاح", "تنفذ النقل شركات مستقلة، ويمكن لكل شركة تجتاز التحقق أن تشارك."], ["الوضوح", "سعر واحد تظهر أجزاؤه، وخطة واحدة تظهر خطواتها، وكلمات بسيطة لكليهما."], ["العناية", "نتحقق من الشركات والمستندات والبضائع قبل بدء الرحلة، لأن المشكلة تكون عندها ما زالت صغيرة."]] },
    photos: { h: "الصور", p: "الصور من موقع Unsplash، وهي من تصوير" },
  },
);
