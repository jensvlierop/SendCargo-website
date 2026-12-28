/** The texts of the parts that you can play with: the journey, the load planner, the route explorer and the delivery terms. */
import { both } from "../lib/lang";

/** The journey. `at` in src/lib/journey.ts says where in the scene each chapter plays. */
export const journey = both(
  {
    h: "Follow one container", p: "From a factory in Europe to a warehouse in Riyadh. Scroll, and see who does what.", hint: "Scroll to travel", who: "Who acts", skip: "Skip the journey", alt: "A long 3D view from above: a factory in Europe, a port, ships at sea, a Saudi port, a customs gate, a road and a warehouse in the desert.",
    list: [
      ["Collection", "The factory has packed the goods. A truck brings them to the port, with one plan that everybody already read.", "Carrier in Europe"],
      ["The port of departure", "The papers are checked and customs has cleared the export. The crane lifts the container on board.", "Customs broker and SendCargo"],
      ["At sea", "The shipping line reports the departure. From that moment you see where the ship probably is, and whether it will be on time.", "Shipping line"],
      ["Arrival in Saudi Arabia", "The next truck already knows the day. When the ship is late, its date moves too.", "Agent and carrier"],
      ["Customs", "The customs broker has had the file since the ship left. The invoice, the packing list and the Saber certificate say the same thing.", "Customs broker"],
      ["Delivery", "The truck drives to Riyadh. The receiver signs, and you get one invoice.", "Carrier in Saudi Arabia"],
    ],
  },
  {
    h: "تابعوا رحلة حاوية واحدة", p: "من مصنع في أوروبا إلى مستودع في الرياض. مرّروا الصفحة لتروا دور كل طرف.", hint: "مرّروا لتبدأ الرحلة", who: "على من الخطوة", skip: "تخطي الرحلة", alt: "مشهد ثلاثي الأبعاد طويل من الأعلى: مصنع في أوروبا، وميناء، وسفن في البحر، وميناء سعودي، وبوابة جمارك، وطريق، ومستودع في الصحراء.",
    list: [
      ["الاستلام", "عبّأ المصنع البضاعة. تنقلها شاحنة إلى الميناء وفق خطة واحدة قرأها الجميع مسبقًا.", "الناقل في أوروبا"],
      ["ميناء المغادرة", "تمت مراجعة المستندات وتخليص التصدير. ترفع الرافعة الحاوية إلى السفينة.", "المخلّص الجمركي وسند كارجو"],
      ["في البحر", "يسجّل الخط الملاحي المغادرة. ومن تلك اللحظة ترون الموقع المتوقع للسفينة وهل ستصل في موعدها.", "الخط الملاحي"],
      ["الوصول إلى السعودية", "الشاحنة التالية تعرف اليوم مسبقًا. وإذا تأخرت السفينة تغيّر موعدها أيضًا.", "الوكيل والناقل"],
      ["الجمارك", "الملف لدى المخلّص الجمركي منذ مغادرة السفينة. والفاتورة وقائمة التعبئة وشهادة سابر متطابقة.", "المخلّص الجمركي"],
      ["التسليم", "تتجه الشاحنة إلى الرياض، ويوقّع المستلم، وتصلكم فاتورة واحدة.", "الناقل في السعودية"],
    ],
  },
);

/** The box that opens and fills while the page scrolls. The shares at which each text starts are in src/components/Box.astro. */
export const inside = both(
  {
    h: "Look inside one shipment", alt: "A yellow container with its near side open. Ten pallets with boxes stand on the wooden floor.",
    list: [
      ["It starts empty", "You tell us what you send, what it weighs and when it is ready. That is enough to begin."],
      ["Your pallets find their place", "Do they fill a container, or a part of one? You pay for the way that fits what you send."],
      ["The papers match the pallets", "The invoice and the packing list have to say exactly what is inside. We compare them before the doors close."],
      ["Doors closed, plan open", "The carrier, the customs broker and you now read the same plan. The container can leave."],
    ],
  },
  {
    h: "نظرة داخل شحنة واحدة", alt: "حاوية صفراء جانبها القريب مفتوح، وعلى أرضيتها الخشبية عشر منصات تحمل صناديق.",
    list: [
      ["البداية حاوية فارغة", "أخبرونا بما ترسلونه ووزنه وموعد جاهزيته. هذا يكفي للبدء."],
      ["لكل منصة مكانها", "هل تملأ بضاعتكم حاوية أم جزءًا منها؟ تدفعون مقابل الطريقة التي تناسب ما ترسلونه."],
      ["المستندات تطابق المنصات", "يجب أن تذكر الفاتورة وقائمة التعبئة ما في الداخل تمامًا. نقارنها قبل إغلاق الأبواب."],
      ["الأبواب مغلقة والخطة مفتوحة", "يقرأ الناقل والمخلّص الجمركي وأنتم الخطة نفسها الآن. الحاوية جاهزة للمغادرة."],
    ],
  },
);

export const load = both(
  {
    h: "How much room do you need?", p: "Set your pallets and see what they fill. Then ask a price for exactly that load.",
    kind: "Pallet", kinds: { euro: "Euro, 120\u00a0×\u00a080\u00a0cm", block: "Block, 120\u00a0×\u00a0100\u00a0cm" }, count: "Number of pallets", height: "Height of a pallet", weight: "Weight of a pallet", stack: "Another pallet may stand on top",
    boxes: { c20: "20 ft container", c40: "40 ft container", truck: "European trailer" }, floor: "of the floor", used: "loaded", tonnes: "t", metres: "m³", kilos: "kg", cm: "cm",
    fits: "It fits in one.", more: "You need {n}.", heavy: "The weight decides here, not the room.", small: "You use less than half. A shared container or a part load is probably cheaper.", tall: "Too high for this one.",
    ask: "Ask a price for this load", drag: "Drag to turn it", less: "Less", moreOf: "More", alt: "A drawing of the load in the container", note: "This is a first guide. The exact limits depend on the carrier, the roads and how the load is packed.",
    text: "{n} pallets ({kind}), {h} cm high, {w} kg each, {t} tonnes in total. Chosen: {box}.", stackText: "Can be stacked.",
  },
  {
    h: "كم من المساحة تحتاجون؟", p: "حددوا منصاتكم لتروا ما تشغله، ثم اطلبوا سعرًا لهذه الحمولة تمامًا.",
    kind: "المنصة", kinds: { euro: "أوروبية، 120\u00a0×\u00a080\u00a0سم", block: "قياسية، 120\u00a0×\u00a0100\u00a0سم" }, count: "عدد المنصات", height: "ارتفاع المنصة", weight: "وزن المنصة", stack: "يمكن رص منصة أخرى فوقها",
    boxes: { c20: "حاوية 20 قدمًا", c40: "حاوية 40 قدمًا", truck: "مقطورة أوروبية" }, floor: "من الأرضية", used: "الحمولة", tonnes: "طن", metres: "م³", kilos: "كغ", cm: "سم",
    fits: "تكفي واحدة.", more: "تحتاجون إلى {n}.", heavy: "الوزن هو الذي يحدد هنا، لا المساحة.", small: "تستخدمون أقل من النصف. الحاوية المشتركة أو الحمولة الجزئية أوفر على الأرجح.", tall: "الارتفاع أكبر من المتاح هنا.",
    ask: "طلب سعر لهذه الحمولة", drag: "اسحبوا لتدويرها", less: "أقل", moreOf: "أكثر", alt: "رسم للحمولة داخل الحاوية", note: "هذا تقدير أولي. تتوقف الحدود الدقيقة على الناقل والطرق وطريقة التعبئة.",
    text: "{n} منصة ({kind})، بارتفاع {h} سم، ووزن {w} كغ لكل منها، والمجموع {t} طن. الاختيار: {box}.", stackText: "يمكن رصها.",
  },
);

export const explorer = both(
  {
    h: "One route, many hands", p: "Choose a route. Each part can be done by another carrier, and each carrier gives a price for its own part.", part: "Part {n}", whole: "The whole way", offer: "Offer to do this part", ship: "Send goods on this route",
    does: { sea: "For shipping lines and companies that combine loads", road: "For truckers, also with a few trucks", air: "For airlines and air freight companies" }, port: "Between two parts, a warehouse, an agent or a customs broker can have work too.",
  },
  {
    h: "مسار واحد وأطراف كثيرة", p: "اختاروا مسارًا. يمكن لناقل مختلف أن ينفذ كل جزء، ويقدّم كل ناقل سعرًا لجزئه.", part: "الجزء {n}", whole: "الطريق كاملًا", offer: "عرض تنفيذ هذا الجزء", ship: "شحن بضائع على هذا المسار",
    does: { sea: "للخطوط الملاحية وشركات تجميع الحمولات", road: "لشركات النقل البري، حتى لو كان لديها بضع شاحنات", air: "لشركات الطيران والشحن الجوي" }, port: "وبين الجزأين قد يكون هناك عمل لمستودع أو وكيل أو مخلّص جمركي.",
  },
);

/** The delivery terms (Incoterms 2020): 1 for each part that the seller arranges, 0 for the buyer. */
export const TERMS = [["EXW", [0, 0, 0, 0, 0, 0]], ["FCA", [1, 1, 0, 0, 0, 0]], ["FOB", [1, 1, 1, 0, 0, 0]], ["CIF", [1, 1, 1, 1, 0, 0]], ["DAP", [1, 1, 1, 1, 0, 1]], ["DDP", [1, 1, 1, 1, 1, 1]]] as const;
export const terms = both(
  {
    h: "Who arranges which part?", p: "Your contract with the buyer has three letters in it. They decide what you arrange and pay. Choose yours.", seller: "You, the seller", buyer: "Your buyer", label: "Delivery term",
    parts: ["Collection", "Export customs", "Loading at the port", "Main transport", "Import customs, duty and VAT", "Delivery to the door"],
    says: {
      EXW: "The buyer collects at your door and arranges everything, also the export papers. Easy for you, but the buyer often can’t make an export declaration in Europe.",
      FCA: "You hand the goods to the carrier of the buyer at the agreed place, cleared for export. A good choice for containers.",
      FOB: "You pay until the goods are on board of the ship. Made for sea transport only.",
      CIF: "You pay the ship and the insurance to the port of arrival. The risk goes to the buyer when the goods are on board. For sea transport only.",
      DAP: "You bring the goods to the door. The buyer does the import and pays duty and VAT.",
      DDP: "You do everything, also the import. Check first whether you can be the importer in Saudi Arabia: most sellers choose DAP for that reason.",
    },
  },
  {
    h: "من يرتب كل جزء؟", p: "في عقدكم مع المشتري ثلاثة أحرف تحدد ما ترتبونه وتدفعونه. اختاروا شرطكم.", seller: "أنتم، البائع", buyer: "المشتري", label: "شرط التسليم",
    parts: ["الاستلام", "جمارك التصدير", "التحميل في الميناء", "النقل الرئيسي", "جمارك الاستيراد والرسوم والضريبة", "التوصيل إلى الباب"],
    says: {
      EXW: "يستلم المشتري البضاعة من بابكم ويرتب كل شيء، بما في ذلك مستندات التصدير. هذا سهل لكم، لكن المشتري لا يستطيع غالبًا تقديم بيان تصدير في أوروبا.",
      FCA: "تسلّمون البضاعة إلى ناقل المشتري في المكان المتفق عليه بعد تخليص التصدير. خيار جيد للحاويات.",
      FOB: "تدفعون حتى تصبح البضاعة على متن السفينة. مخصص للنقل البحري فقط.",
      CIF: "تدفعون النقل البحري والتأمين حتى ميناء الوصول، وتنتقل المخاطر إلى المشتري عندما تصبح البضاعة على متن السفينة. للنقل البحري فقط.",
      DAP: "توصلون البضاعة إلى الباب، ويتولى المشتري الاستيراد ويدفع الرسوم والضريبة.",
      DDP: "تقومون بكل شيء بما فيه الاستيراد. تحققوا أولًا من إمكانية أن تكونوا المستورد في السعودية، ولهذا السبب يختار معظم البائعين DAP.",
    },
  },
);
export const papers = both({ ready: "{n} of {all} ready", done: "The file is complete. Now we compare the papers with each other.", from: "From", ask: "Something missing? Ask us" }, { ready: "{n} من {all} جاهز", done: "الملف مكتمل. والآن نقارن المستندات ببعضها.", from: "من", ask: "هل ينقص شيء؟ اسألونا" });

/** The boxes in 3D on the page about air freight. The sizes and weights come from src/lib/load.ts. */
export const packing = both(
  { ask: "How are the boxes packed?", ways: { loose: "Loosely", tight: "Tightly" }, scale: "On the scale", counts: "You pay for", kg: "kg", m: "m" },
  { ask: "كيف عُبّئت الصناديق؟", ways: { loose: "بفراغات", tight: "بإحكام" }, scale: "على الميزان", counts: "تدفعون مقابل", kg: "كغ", m: "م" },
);
