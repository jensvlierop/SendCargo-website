/** The pages for the services. */
import { both, type Both } from "../../lib/lang";
import type { Text } from "./types";
const formH = both("Ask for a price", "اطلبوا سعرًا"), formP = both("Three short steps. We answer with a price, or with the one thing that we still need to know.", "ثلاث خطوات قصيرة. نجيبكم بسعر، أو بالمعلومة الوحيدة التي ما زلنا نحتاج إليها.");
const end = (lang: "en" | "ar") => ({ formH: formH[lang], formP: formP[lang] });

export const sea: Both<Text> = both<Text>(
  {
    nav: "Sea freight", short: "Full containers, planned ahead", title: "Sea freight between Europe and Saudi Arabia",
    h1: "The quiet way to move a lot", lead: "A container ship carries heavy and large loads for the lowest price per kilo. SendCargo books the ship, and plans the trucks, the papers and the customs around it.",
    blocks: [
      { is: "scale", long: 13, h: "Which container do you need?", p: "Drawn at one scale, with usual sizes. They differ a little for each shipping line.", rows: [
        { draw: "c20", name: "20 ft", text: "Heavy goods, such as machines, tiles or metal", facts: [["Length inside", "5.9 m"], ["Room", "33 m³"], ["Euro pallets", "11"]] },
        { draw: "c40", name: "40 ft", text: "Light and large goods", facts: [["Length inside", "12.0 m"], ["Room", "67 m³"], ["Euro pallets", "24"]] },
        { draw: "high", name: "40 ft high cube", text: "The same, 30 cm higher", facts: [["Length inside", "12.0 m"], ["Room", "76 m³"], ["Euro pallets", "24"]] },
        { draw: "cold", name: "Refrigerated", text: "Food and medicine at a fixed temperature", facts: [["Length inside", "5.4 or 11.6 m"], ["Room", "28 or 67 m³"], ["Euro pallets", "9 or 23"]] },
        { draw: "flat", name: "Open top or flat rack", text: "Pieces that are too high or too wide", facts: [["Length inside", "5.9 or 12.0 m"], ["Room", "Depends on the load"]] },
      ] },
      { is: "load" },
      { is: "net", h: "Around Europe and through the Red Sea", p: "For the west of Saudi Arabia most containers go to Jeddah. For the east we also look at Dammam and Jubail. In Europe we choose the port that fits the place of your goods.", alt: "A map with the way by sea from Rotterdam to Jeddah, and a second one from Genoa.", stops: ["rotterdam", "genoa", "jeddah"], ways: [{ from: "rotterdam", to: "jeddah", done: true }, { from: "genoa", to: "jeddah" }] },
      { is: "steps", h: "What happens before and after the ship", img: "gate", list: [["The empty container comes to you", "You load it yourself and close it with a seal. Or a warehouse does it for you."], ["It goes to the port in time", "Each ship has a last moment for the container and for the papers. Both stand in your plan.", "P"], ["The ship sails", "The carrier reports the departure and the arrival. You see where the ship probably is.", "H"], ["Customs in the port of arrival", "The papers are sent ahead, so that customs can start before the container stands on the quay.", "Q"], ["Delivery, and the empty one back", "The truck brings the container to you. The empty container has to be back before the free days end, and the plan keeps count of them.", "M"]] },
      { is: "faq", list: [["What are free days?", "The days that you may use the container after arrival without paying extra. After that, the shipping line asks an amount for each day. We show the free days with the price."], ["Is my cargo insured?", "A carrier only pays a limited amount for damage. Ask us for cargo insurance with your quote when the goods are worth more."], ["Which ports do you use?", "For the west of Saudi Arabia mostly Jeddah, for the east Dammam and Jubail. In Europe it depends on where your goods are."]] },
    ], ...end("en"),
  },
  {
    nav: "الشحن البحري", short: "حاويات كاملة بتخطيط مسبق", title: "الشحن البحري بين أوروبا والسعودية",
    h1: "الطريق الهادئ لنقل الكثير", lead: "تنقل سفن الحاويات الحمولات الثقيلة والكبيرة بأقل سعر للكيلوغرام. تحجز سند كارجو السفينة وتخطط حولها للشاحنات والمستندات والجمارك.",
    blocks: [
      { is: "scale", long: 13, h: "أي حاوية تحتاجون إليها؟", p: "مرسومة بمقياس واحد وبالمقاسات المعتادة، وتختلف قليلًا من خط ملاحي إلى آخر.", rows: [
        { draw: "c20", name: "20 قدمًا", text: "البضائع الثقيلة مثل الآلات والبلاط والمعادن", facts: [["الطول الداخلي", "5.9 م"], ["السعة", "33 م³"], ["منصات أوروبية", "11"]] },
        { draw: "c40", name: "40 قدمًا", text: "البضائع الخفيفة والكبيرة", facts: [["الطول الداخلي", "12.0 م"], ["السعة", "67 م³"], ["منصات أوروبية", "24"]] },
        { draw: "high", name: "40 قدمًا مرتفعة", text: "الاستخدام نفسه بارتفاع أكبر بنحو 30 سم", facts: [["الطول الداخلي", "12.0 م"], ["السعة", "76 م³"], ["منصات أوروبية", "24"]] },
        { draw: "cold", name: "مبرّدة", text: "الأغذية والأدوية بدرجة حرارة ثابتة", facts: [["الطول الداخلي", "5.4 أو 11.6 م"], ["السعة", "28 أو 67 م³"], ["منصات أوروبية", "9 أو 23"]] },
        { draw: "flat", name: "مفتوحة السقف أو مسطحة", text: "القطع المرتفعة أو العريضة جدًا", facts: [["الطول الداخلي", "5.9 أو 12.0 م"], ["السعة", "حسب الحمولة"]] },
      ] },
      { is: "load" },
      { is: "net", h: "حول أوروبا وعبر البحر الأحمر", p: "تصل معظم الحاويات المتجهة إلى غرب السعودية إلى جدة، وننظر أيضًا في الدمام والجبيل لشرقها. وفي أوروبا نختار الميناء المناسب لمكان بضاعتكم.", alt: "خريطة للطريق البحري من روتردام إلى جدة، وطريق آخر من جنوة.", stops: ["rotterdam", "genoa", "jeddah"], ways: [{ from: "rotterdam", to: "jeddah", done: true }, { from: "genoa", to: "jeddah" }] },
      { is: "steps", h: "ما يحدث قبل السفينة وبعدها", img: "gate", list: [["تصل إليكم الحاوية الفارغة", "تحمّلونها بأنفسكم وتغلقونها بختم، أو يقوم مستودع بذلك نيابة عنكم."], ["تصل إلى الميناء في الوقت المناسب", "لكل سفينة موعد أخير لاستلام الحاوية وآخر للمستندات، وكلاهما في خطتكم.", "P"], ["تبحر السفينة", "يسجّل الناقل المغادرة والوصول، وترون الموقع المتوقع للسفينة.", "H"], ["الجمارك في ميناء الوصول", "تُرسل المستندات مسبقًا، ليبدأ التخليص قبل وصول الحاوية إلى الرصيف.", "Q"], ["التسليم وإعادة الحاوية الفارغة", "توصل الشاحنة الحاوية إليكم. ويجب إعادتها فارغة قبل انتهاء الأيام المجانية، والخطة تتابع عددها.", "M"]] },
      { is: "faq", list: [["ما هي الأيام المجانية؟", "هي الأيام التي يمكنكم استخدام الحاوية فيها بعد الوصول دون تكلفة إضافية. وبعدها يطلب الخط الملاحي مبلغًا عن كل يوم. ونعرض عدد الأيام المجانية مع السعر."], ["هل بضاعتي مؤمّنة؟", "لا يعوّض الناقل عن الضرر إلا بمبلغ محدود. اطلبوا منا تأمين البضائع مع عرض السعر إذا كانت قيمتها أعلى."], ["ما الموانئ التي تستخدمونها؟", "جدة غالبًا لغرب السعودية، والدمام والجبيل لشرقها. وفي أوروبا يتوقف ذلك على مكان بضاعتكم."]] },
    ], ...end("ar"),
  },
);

export const road: Both<Text> = both<Text>(
  {
    nav: "Road freight", short: "Full and part loads, on both sides", title: "Road freight in Europe and Saudi Arabia",
    h1: "Every journey starts and ends on a truck", lead: "Collection at the factory, the way to the port, the desert road to Riyadh and the last street to your door. SendCargo plans road transport on both sides, also when you need only that.",
    blocks: [
      { is: "scale", long: 17, h: "Choose how much truck you need", p: "What is yellow is your load. The trucks are drawn at one scale.", rows: [
        { draw: "full", name: "A full truck", text: "Your goods travel alone and without stops. A European trailer holds 33 Euro pallets or about 24 tonnes." },
        { draw: "part", name: "A part of a truck", text: "You pay for the metres of floor that you use. Your goods share the truck with others in the same direction." },
        { draw: "box", name: "A container on wheels", text: "To and from the port. The driver waits while you load, or leaves the container behind and comes back." },
        { draw: "low", name: "Something special", text: "Cooled, open, low or extra long. Tell us the size and the weight of the largest piece." },
      ] },
      { is: "load", first: "truck", count: 20 },
      { is: "net", h: "The truck does both ends", p: "Yellow is the road: to the port in Europe, and from the port into Saudi Arabia. The dotted line is the ship. An example.", alt: "A map with the road from Milan to Genoa, the ship to Jeddah, and the roads to Riyadh and Dammam.", stops: ["milan", "genoa", "jeddah", "riyadh", "dammam"], ways: [{ from: "milan", to: "genoa", done: true }, { from: "genoa", to: "jeddah" }, { from: "jeddah", to: "riyadh", done: true }, { from: "jeddah", to: "dammam", done: true }] },
      { is: "split", h: "From the ship to Riyadh, without a pause", p: "A ship that is late usually means a truck that has already left. In our plan the truck hangs on the arrival of the ship. When the ship moves, the date of the truck moves too, and the carrier sees it.", list: ["Jeddah to Riyadh, Dammam to Riyadh, and other cities", "Rest days and holidays on both sides are in the plan", "The driver reports with a phone and needs no account"], img: "jeddah", alt: "The port of Jeddah from space, with docks, container yards and the Red Sea." },
      { is: "faq", list: [["How do I know what a loading metre is?", "It is one metre of the length of a truck, over the full width. One Euro pallet that can’t be stacked takes 0.4 loading metre."], ["Do you only work on long routes?", "No. A transport within one country can be planned in the same way. Ask for a price with both addresses."], ["How do I get proof of the delivery?", "The receiver signs, and the carrier adds the paper or a photo of it to the page of your shipment."]] },
    ], ...end("en"),
  },
  {
    nav: "النقل البري", short: "حمولات كاملة وجزئية في الجانبين", title: "النقل البري في أوروبا والسعودية",
    h1: "كل رحلة تبدأ وتنتهي بشاحنة", lead: "الاستلام من المصنع، والطريق إلى الميناء، وطريق الصحراء إلى الرياض، والشارع الأخير إلى بابكم. تخطط سند كارجو للنقل البري في الجانبين، حتى لو احتجتم إليه وحده.",
    blocks: [
      { is: "scale", long: 17, h: "اختاروا المساحة التي تحتاجون إليها", p: "الأصفر هو حمولتكم. الشاحنات مرسومة بمقياس واحد.", rows: [
        { draw: "full", name: "شاحنة كاملة", text: "تسافر بضاعتكم وحدها دون توقف. تتسع المقطورة الأوروبية لـ 33 منصة أوروبية أو نحو 24 طنًا." },
        { draw: "part", name: "جزء من شاحنة", text: "تدفعون مقابل أمتار الأرضية المستخدمة، وتتقاسم بضاعتكم الشاحنة مع بضائع أخرى في الاتجاه نفسه." },
        { draw: "box", name: "حاوية على عجلات", text: "من الميناء وإليه. ينتظر السائق أثناء التحميل، أو يترك الحاوية ويعود إليها." },
        { draw: "low", name: "نقل خاص", text: "مبرّد أو مكشوف أو منخفض أو طويل جدًا. أخبرونا بمقاس أكبر قطعة ووزنها." },
      ] },
      { is: "load", first: "truck", count: 20 },
      { is: "net", h: "الشاحنة في طرفي الرحلة", p: "الأصفر هو الطريق البري: إلى الميناء في أوروبا، ومن الميناء إلى داخل السعودية. والخط المنقّط هو السفينة. هذا مثال.", alt: "خريطة للطريق من ميلانو إلى جنوة، والسفينة إلى جدة، والطرق إلى الرياض والدمام.", stops: ["milan", "genoa", "jeddah", "riyadh", "dammam"], ways: [{ from: "milan", to: "genoa", done: true }, { from: "genoa", to: "jeddah" }, { from: "jeddah", to: "riyadh", done: true }, { from: "jeddah", to: "dammam", done: true }] },
      { is: "split", h: "من السفينة إلى الرياض دون انقطاع", p: "تأخر السفينة يعني عادة أن الشاحنة غادرت من دونها. أما في خطتنا فترتبط الشاحنة بوصول السفينة: إذا تغير موعد السفينة تغير موعد الشاحنة، ويراه الناقل.", list: ["من جدة إلى الرياض ومن الدمام إلى الرياض ومدن أخرى", "أيام الراحة والعطلات في الجانبين ضمن الخطة", "يسجّل السائق التقدم من هاتفه دون حساب"], img: "jeddah", alt: "ميناء جدة من الفضاء: الأرصفة وساحات الحاويات والبحر الأحمر." },
      { is: "faq", list: [["ما هو متر التحميل؟", "هو متر واحد من طول الشاحنة بعرضها الكامل. وتشغل المنصة الأوروبية التي لا يمكن رص شيء فوقها 0.4 متر تحميل."], ["هل تعملون على المسارات الطويلة فقط؟", "لا. يمكن التخطيط لنقل داخل بلد واحد بالطريقة نفسها. اطلبوا السعر مع ذكر العنوانين."], ["كيف أحصل على إثبات التسليم؟", "يوقّع المستلم، ويضيف الناقل المستند أو صورته إلى صفحة شحنتكم."]] },
    ], ...end("ar"),
  },
);

export const air: Both<Text> = both<Text>(
  {
    nav: "Air freight", short: "For what can’t wait", title: "Air freight between Europe and Saudi Arabia",
    h1: "For the part that stops the whole factory", lead: "A machine stands still, a stand has to be finished, a medicine may not get warm. Air freight costs more per kilo than sea freight, and sometimes it is still the cheapest choice.",
    blocks: [
      { is: "split", h: "Weight or size: the higher one counts", p: "Airlines sell weight and room at the same time. One cubic metre counts as at least 167 kilos. A light and large box is therefore priced on its size, and a heavy small one on its weight. Pack tightly, and you pay less.", list: ["Example: a box of 1.2 × 0.8 × 1.0 m of 90 kg counts as 160 kg", "From 45, 100, 300, 500 and 1,000 kg the price per kilo usually goes down"], img: "parcels", scene: "air", alt: "A pile of cardboard boxes in different sizes." },
      { is: "weigh" },
      { is: "points", h: "When air makes sense", list: [["The delay costs more than the flight", "Compare the price of one day of standstill with the difference between sea and air."], ["The value is high and the weight is low", "Electronics, instruments, spare parts and samples."], ["The goods don’t keep", "Fresh food and medicine that must stay at a fixed temperature."], ["Only a part is late", "Send the bulk by sea and the missing pieces by air. You see both in one list."]] },
      { is: "net", h: "Straight across, not around", p: "Yellow is the way by air. The dotted line is the same kind of journey by sea and road. An example with Frankfurt and Riyadh.", alt: "A map with a direct flight from Frankfurt to Riyadh, and the longer way by sea from Rotterdam over Jeddah.", stops: ["frankfurt", "rotterdam", "jeddah", "riyadh"], ways: [{ from: "frankfurt", to: "riyadh", done: true }, { from: "rotterdam", to: "jeddah" }, { from: "jeddah", to: "riyadh" }] },
      { is: "steps", h: "The short version of the plan", img: "landing", list: [["Collect", "A truck brings the goods to the airport of departure."], ["Check", "Air freight is screened for security. The packing and the papers have to be right the first time.", "P"], ["Fly", "Direct or with one stop. The airline reports departure and arrival.", "H"], ["Clear", "The customs broker gets the papers before the plane lands.", "Q"], ["Deliver", "A truck brings the goods to your door.", "M"]] },
      { is: "faq", list: [["May everything go by air?", "No. Batteries, gas, paint and other dangerous goods have strict rules, and some may only fly on cargo aircraft. Tell us what it is, and we check it first."], ["Do you also carry one single box?", "For one small box a courier is often cheaper. From about 45 kg it makes sense to ask us."]] },
    ], ...end("en"),
  },
  {
    nav: "الشحن الجوي", short: "لما لا يحتمل الانتظار", title: "الشحن الجوي بين أوروبا والسعودية",
    h1: "للقطعة التي يتوقف عليها المصنع كله", lead: "آلة متوقفة، أو جناح يجب إنجازه، أو دواء يجب ألا ترتفع حرارته. الشحن الجوي أعلى تكلفة للكيلوغرام من البحري، ومع ذلك يكون أحيانًا الخيار الأوفر.",
    blocks: [
      { is: "split", h: "الوزن أو الحجم: يُحتسب الأعلى", p: "تبيع شركات الطيران الوزن والمساحة معًا. يُحتسب المتر المكعب بما لا يقل عن 167 كيلوغرامًا. ولذلك يُسعّر الصندوق الكبير الخفيف حسب حجمه، والصغير الثقيل حسب وزنه. كلما كانت التعبئة أضيق قلّت التكلفة.", list: ["مثال: صندوق 1.2 × 0.8 × 1.0 م يزن 90 كغ يُحتسب 160 كغ", "ينخفض سعر الكيلوغرام عادة ابتداءً من 45 و100 و300 و500 و1,000 كغ"], img: "parcels", scene: "air", alt: "كومة من صناديق الكرتون بأحجام مختلفة." },
      { is: "weigh" },
      { is: "points", h: "متى يكون الجو هو الخيار المناسب", list: [["التأخير أغلى من الرحلة", "قارنوا تكلفة يوم توقف واحد بالفرق بين الشحن البحري والجوي."], ["القيمة عالية والوزن قليل", "الإلكترونيات والأجهزة الدقيقة وقطع الغيار والعينات."], ["البضاعة سريعة التلف", "الأغذية الطازجة والأدوية التي تحتاج إلى حرارة ثابتة."], ["جزء واحد فقط متأخر", "أرسلوا الكمية الكبيرة بحرًا والقطع الناقصة جوًا، وترونهما في قائمة واحدة."]] },
      { is: "net", h: "مباشرة لا التفافًا", p: "الأصفر هو الطريق الجوي، والخط المنقّط رحلة مشابهة بالبحر والبر. مثال بين فرانكفورت والرياض.", alt: "خريطة لرحلة جوية مباشرة من فرانكفورت إلى الرياض، والطريق الأطول بحرًا من روتردام مرورًا بجدة.", stops: ["frankfurt", "rotterdam", "jeddah", "riyadh"], ways: [{ from: "frankfurt", to: "riyadh", done: true }, { from: "rotterdam", to: "jeddah" }, { from: "jeddah", to: "riyadh" }] },
      { is: "steps", h: "الخطة باختصار", img: "landing", list: [["الاستلام", "تنقل الشاحنة البضاعة إلى مطار المغادرة."], ["الفحص", "تخضع البضائع الجوية لفحص أمني، ويجب أن تكون التعبئة والمستندات صحيحة من المرة الأولى.", "P"], ["الرحلة", "مباشرة أو بمحطة واحدة، وتسجّل شركة الطيران المغادرة والوصول.", "H"], ["التخليص", "يستلم المخلّص الجمركي المستندات قبل هبوط الطائرة.", "Q"], ["التسليم", "توصل الشاحنة البضاعة إلى بابكم.", "M"]] },
      { is: "faq", list: [["هل يمكن شحن كل شيء جوًا؟", "لا. للبطاريات والغازات والدهانات وغيرها من المواد الخطرة قواعد صارمة، وبعضها لا يُنقل إلا على طائرات الشحن. أخبرونا بنوع البضاعة ونتحقق أولًا."], ["هل تشحنون صندوقًا واحدًا؟", "للصندوق الصغير تكون شركات البريد السريع أوفر غالبًا. وابتداءً من نحو 45 كغ يصبح من المجدي أن تسألونا."]] },
    ], ...end("ar"),
  },
);

export const customs: Both<Text> = both<Text>(
  {
    nav: "Customs clearance", short: "Papers first, then the goods", title: "Customs clearance for Europe and Saudi Arabia",
    h1: "Customs is a paper problem, so we solve it on paper", lead: "Goods seldom stop at the border because of the goods. They stop because two papers say something different. SendCargo compares them before the ship leaves, and a licensed customs broker does the declaration.",
    blocks: [
      { is: "compare", h: "One number is enough to stop a container", p: "Here is a file with one mistake. We look for it before the ship leaves, because in the port each day costs money.", example: "An example, not a real shipment", papers: ["Invoice", "Packing list", "Bill of lading"], rows: [{ name: "Goods", says: "Machine parts" }, { name: "Packages", says: "24" }, { name: "Gross weight", says: "11,520 kg", wrong: "11,250 kg" }], wrong: "The bill of lading says 270 kg less.", right: "All three papers say the same. The file can go to the customs broker.", fix: "Correct the paper" },
      { is: "steps", h: "How a file goes through customs", img: "sign", list: [["Describe", "What is it, what is it made of and what is it for? That leads to the customs code."], ["Collect", "The platform shows each paper that this route and these goods need, who has to send it and before when."], ["Compare", "Weight, value and number of packages have to be the same everywhere. The platform reads them from the papers, and a person checks them."], ["Declare", "A customs broker with a licence in that country makes the declaration.", "Q"], ["Release", "Customs releases the goods, or asks a question or an inspection. You see which of the two it is."]] },
      { is: "papers", h: "Try it: a file for Saudi Arabia", p: "Tick what is ready, as you would on the page of a shipment.", list: [["Commercial invoice", "Goods, value, seller, buyer and Incoterm", "The seller"], ["Packing list", "Packages, net and gross weight", "The seller"], ["Certificate of origin", "The country where the goods were made", "The seller"], ["Saber shipment certificate", "For products under technical rules", "The importer"], ["Bill of lading or air waybill", "The same weight and packages as on the invoice", "The carrier"], ["Approval by an authority", "Only for some goods, such as food or medicine", "The importer"]] },
      { is: "points", h: "What you pay to customs, and what to us", list: [["Duty", "A percentage of the value. It depends on the customs code and the country of origin. It goes to the government."], ["Import VAT", "In Saudi Arabia usually 15% over the value and the duty. Most companies can set it off in their VAT return."], ["The declaration", "The work of the customs broker. It is a part of our price."], ["Inspection and storage", "Only when customs wants to look. We tell you before we make costs, wherever we can."]] },
      { is: "faq", list: [["Is there customs between countries of the European Union?", "No. Goods that are already in free circulation travel without a declaration. That is why this step is missing in the plan of a transport within the Union."], ["Do you promise that my goods are released?", "Nobody can. Customs decides. We make sure that the file is complete and true before the goods travel."], ["Can you do only the clearance?", "Ask us. Send the papers that you have and the place where the goods arrive."]] },
    ], ...end("en"),
  },
  {
    nav: "التخليص الجمركي", short: "المستندات أولًا ثم البضاعة", title: "التخليص الجمركي في أوروبا والسعودية",
    h1: "الجمارك مسألة مستندات، ولذلك نحلها على الورق", lead: "نادرًا ما تتوقف البضاعة عند الحدود بسبب البضاعة نفسها، بل لأن مستندين لا يتطابقان. تقارن سند كارجو بينها قبل مغادرة السفينة، ويقدّم البيان مخلّص جمركي مرخّص.",
    blocks: [
      { is: "compare", h: "رقم واحد يكفي لإيقاف حاوية", p: "هذا ملف فيه خطأ واحد. نبحث عنه قبل مغادرة السفينة، لأن كل يوم في الميناء له تكلفة.", example: "مثال وليس شحنة حقيقية", papers: ["الفاتورة", "قائمة التعبئة", "بوليصة الشحن"], rows: [{ name: "البضاعة", says: "قطع آلات" }, { name: "الطرود", says: "24" }, { name: "الوزن الإجمالي", says: "11,520 كغ", wrong: "11,250 كغ" }], wrong: "الوزن في بوليصة الشحن أقل بمقدار 270 كغ.", right: "المستندات الثلاثة متطابقة، ويمكن إرسال الملف إلى المخلّص الجمركي.", fix: "تصحيح المستند" },
      { is: "steps", h: "كيف يمر الملف عبر الجمارك", img: "sign", list: [["الوصف", "ما هي البضاعة، ومم صُنعت، ولماذا تُستخدم؟ هذا يقود إلى الرمز الجمركي."], ["الجمع", "تعرض المنصة كل مستند مطلوب لهذا المسار وهذه البضاعة، ومن يرسله وآخر موعد له."], ["المقارنة", "يجب أن يتطابق الوزن والقيمة وعدد الطرود في كل مكان. تقرؤها المنصة من المستندات ويراجعها شخص."], ["التصريح", "يقدّم البيان مخلّص جمركي لديه ترخيص في ذلك البلد.", "Q"], ["الفسح", "تفسح الجمارك البضاعة، أو تطرح سؤالًا أو تطلب معاينة، وترون أيهما."]] },
      { is: "papers", h: "جرّبوا بأنفسكم: ملف للسعودية", p: "ضعوا علامة على الجاهز، كما تفعلون في صفحة الشحنة.", list: [["الفاتورة التجارية", "البضاعة والقيمة والبائع والمشتري وشرط التسليم", "البائع"], ["قائمة التعبئة", "الطرود والوزن الصافي والإجمالي", "البائع"], ["شهادة المنشأ", "البلد الذي صُنعت فيه البضاعة", "البائع"], ["شهادة شحنة سابر", "للمنتجات الخاضعة للوائح الفنية", "المستورد"], ["بوليصة الشحن البحري أو الجوي", "الوزن والطرود نفسها كما في الفاتورة", "الناقل"], ["موافقة جهة مختصة", "لبعض البضائع فقط، مثل الأغذية أو الأدوية", "المستورد"]] },
      { is: "points", h: "ما تدفعونه للجمارك وما تدفعونه لنا", list: [["الرسوم الجمركية", "نسبة من القيمة تتوقف على الرمز الجمركي وبلد المنشأ، وتذهب إلى الدولة."], ["ضريبة القيمة المضافة على الواردات", "في السعودية 15% عادة من القيمة مع الرسوم، ويمكن لمعظم الشركات خصمها في إقرارها الضريبي."], ["البيان الجمركي", "عمل المخلّص الجمركي، وهو جزء من سعرنا."], ["المعاينة والتخزين", "فقط عندما تطلب الجمارك المعاينة. ونخبركم قبل تحمّل أي تكلفة كلما أمكن."]] },
      { is: "faq", list: [["هل توجد جمارك بين بلدان الاتحاد الأوروبي؟", "لا. تنتقل البضائع المتداولة بحرية داخله دون بيان، ولذلك لا تظهر هذه الخطوة في خطة النقل داخل الاتحاد."], ["هل تضمنون فسح بضاعتي؟", "لا يمكن لأحد أن يضمن ذلك، فالقرار للجمارك. ما نفعله هو التأكد من اكتمال الملف وصحته قبل سفر البضاعة."], ["هل يمكنكم القيام بالتخليص فقط؟", "اسألونا، وأرسلوا المستندات المتوفرة لديكم ومكان وصول البضاعة."]] },
    ], ...end("ar"),
  },
);

export const storage: Both<Text> = both<Text>(
  {
    nav: "Storage", short: "A place to wait, on the way", title: "Storage on the way",
    h1: "A good place to wait", lead: "Goods don’t always arrive when you need them. Between two parts of the journey they can stay in a warehouse of the network, counted in, looked after, and handed over on the day that you choose.",
    blocks: [
      { is: "steps", h: "What the warehouse does with your goods", img: "floor", scene: "storage", list: [["Expect", "The warehouse knows what comes, how much and when, before the truck stands at the gate."], ["Count", "Packages, weight, condition and seal are written down, with a photo. A difference is reported at once."], ["Keep", "You read on the page of your shipment where the goods are, and since when."], ["Release", "Goods only leave when customs has released them and a carrier is booked."], ["Hand over", "The next carrier confirms what it received. So it is always clear who has the goods."]] },
      { is: "points", h: "Reasons to wait", list: [["Your site isn’t ready", "Building work moves. Your goods stay close to the site, not at the port, where each day costs more."], ["Several orders become one", "Suppliers deliver on different days. The warehouse collects everything for one container."], ["You sell from stock", "Keep a stock near your customers, and send it on in parts."], ["The papers are not complete", "Sometimes it is cheaper to wait in a warehouse than in a container."]] },
      { is: "days", h: "You approve the price before the clock runs", p: "Storage has an agreed price and a number of free days. When storage comes up during the journey and you have to pay for it, we ask you first. Your new delivery date stands next to it.", day: "Day", free: ["Free days", "Your goods wait, and you pay nothing for the space."], ask: ["We ask you", "Will it take longer? You see the price and the new delivery date, and decide."], paid: ["Agreed days", "Each day costs what you approved, and not more."], out: ["Delivery", "The next carrier takes over."], note: "An example. The number of free days and the price of a day stand with your quote." },
      { is: "faq", list: [["Can I store cooled goods?", "Tell us the temperature. We only ask warehouses that have the room and the papers for it."], ["For how long can goods stay?", "From one night to several months. The price depends on the space and the days."], ["Do you have your own warehouses?", "We work with independent warehouses in the network. Each one passed our check of company, licence and insurance."]] },
    ], ...end("en"),
  },
  {
    nav: "التخزين", short: "مكان للانتظار على الطريق", title: "التخزين أثناء الرحلة",
    h1: "مكان جيد للانتظار", lead: "لا تصل البضاعة دائمًا في الوقت الذي تحتاجون إليها فيه. ويمكنها بين جزأين من الرحلة أن تبقى في مستودع ضمن الشبكة، يعدّها ويعتني بها ويسلّمها في اليوم الذي تختارونه.",
    blocks: [
      { is: "steps", h: "ما يفعله المستودع ببضاعتكم", img: "floor", scene: "storage", list: [["التوقع", "يعرف المستودع ما سيصل وكميته وموعده قبل أن تقف الشاحنة عند البوابة."], ["العدّ", "تُسجّل الطرود والوزن والحالة والختم مع صورة، ويُبلّغ عن أي فرق فورًا."], ["الحفظ", "تقرؤون في صفحة شحنتكم مكان البضاعة ومنذ متى."], ["الإفراج", "لا تغادر البضاعة إلا بعد فسحها جمركيًا وحجز ناقل لها."], ["التسليم", "يؤكد الناقل التالي ما استلمه، فيبقى واضحًا دائمًا من لديه البضاعة."]] },
      { is: "points", h: "أسباب للانتظار", list: [["موقعكم غير جاهز", "تتغير مواعيد البناء. تبقى بضاعتكم قرب الموقع لا في الميناء حيث يكلّف كل يوم أكثر."], ["عدة طلبات تصبح واحدًا", "يسلّم المورّدون في أيام مختلفة، ويجمع المستودع كل شيء لحاوية واحدة."], ["تبيعون من المخزون", "احتفظوا بمخزون قرب عملائكم وأرسلوه على دفعات."], ["المستندات غير مكتملة", "أحيانًا يكون الانتظار في مستودع أوفر من الانتظار في حاوية."]] },
      { is: "days", h: "توافقون على السعر قبل بدء احتساب الأيام", p: "للتخزين سعر متفق عليه وعدد من الأيام المجانية. وإذا احتاجت البضاعة إلى التخزين أثناء الرحلة وكانت التكلفة عليكم، نسألكم أولًا، ويظهر تاريخ التسليم الجديد إلى جانب السعر.", day: "اليوم", free: ["أيام مجانية", "تنتظر بضاعتكم دون مقابل للمساحة."], ask: ["نسألكم", "هل ستطول المدة؟ ترون السعر وموعد التسليم الجديد، ثم تقررون."], paid: ["أيام متفق عليها", "يكلّف كل يوم ما وافقتم عليه، لا أكثر."], out: ["التسليم", "يستلم الناقل التالي البضاعة."], note: "هذا مثال. عدد الأيام المجانية وسعر اليوم مذكوران في عرض السعر." },
      { is: "faq", list: [["هل يمكن تخزين بضائع مبرّدة؟", "أخبرونا بدرجة الحرارة. ولا نسأل إلا المستودعات التي لديها المكان والتراخيص لذلك."], ["كم يمكن أن تبقى البضاعة؟", "من ليلة واحدة إلى عدة أشهر، ويتوقف السعر على المساحة وعدد الأيام."], ["هل لديكم مستودعات خاصة؟", "نعمل مع مستودعات مستقلة ضمن الشبكة، اجتاز كل منها التحقق من الشركة والترخيص والتأمين."]] },
    ], ...end("ar"),
  },
);

export const shared: Both<Text> = both<Text>(
  {
    nav: "Shared containers", short: "Pay for the space that you use", title: "Shared containers between Europe and Saudi Arabia",
    h1: "Share the container, not the price of an empty half", lead: "You have six pallets, and a container holds twenty-four. Then share it. SendCargo fills containers with goods of several customers, and you only pay for your part.",
    blocks: [
      { is: "load", first: "c40", count: 6 },
      { is: "share", count: 6, h: "Six places out of twenty-four", p: "The floor of a 40 ft container with Euro pallets, seen from above. You pay for your part, not for the places that stay empty.", yours: "Your six pallets", others: "Room for goods of others", doors: "The doors are at this end" },
      { is: "steps", h: "How six pallets find a container", img: "floor", list: [["You ask for a price", "On size and weight: one cubic metre or 1,000 kilos, whichever is more.", "K"], ["We look for company", "Goods for the same direction and the same week go into one container."], ["One warehouse packs", "Your goods come in, are counted and loaded with the rest. The container gets a seal.", "P"], ["One ship carries", "All goods in the container have the same ship and the same dates.", "H"], ["Another warehouse unpacks", "Your goods are counted again, and go on to you by truck."]] },
      { is: "sees", h: "Sharing a container, not your business", see: "What you see", hide: "What others don’t see", seeList: ["Your own goods, from the first count to the last", "The ship, the container and the dates", "Your price, which stays the same when the container isn’t full"], hideList: ["Who else is in the container", "What you send and what it is worth", "What you paid"] },
      { is: "faq", list: [["Is it slower than a full container?", "Usually some days. The goods have to be in the warehouse earlier, and are unpacked on arrival."], ["May all goods be shared?", "No. Dangerous goods, cooled goods and goods with a strong smell often need a container of their own. We tell you before you book."], ["What if one of the others has a problem with customs?", "That can happen, and it is the main risk of sharing. That is why we check the papers of all goods before the container is closed."]] },
    ], ...end("en"),
  },
  {
    nav: "الحاويات المشتركة", short: "ادفعوا مقابل المساحة المستخدمة", title: "الحاويات المشتركة بين أوروبا والسعودية",
    h1: "تقاسموا الحاوية بدل دفع ثمن نصفها الفارغ", lead: "لديكم ست منصات والحاوية تتسع لأربع وعشرين؟ إذن تقاسموها. تملأ سند كارجو الحاويات ببضائع عدة عملاء، وتدفعون مقابل جزئكم فقط.",
    blocks: [
      { is: "load", first: "c40", count: 6 },
      { is: "share", count: 6, h: "ستة أماكن من أربعة وعشرين", p: "أرضية حاوية 40 قدمًا بمنصات أوروبية كما تُرى من الأعلى. تدفعون مقابل حصتكم، لا مقابل الأماكن التي تبقى فارغة.", yours: "منصاتكم الست", others: "مساحة لبضائع الآخرين", doors: "الأبواب عند هذا الطرف" },
      { is: "steps", h: "كيف تجد ست منصات حاويتها", img: "floor", list: [["تطلبون السعر", "حسب الحجم والوزن: لكل متر مكعب أو 1,000 كغ، أيهما أعلى.", "K"], ["نبحث عن بضائع مرافقة", "البضائع المتجهة إلى المكان نفسه في الأسبوع نفسه توضع في حاوية واحدة."], ["مستودع واحد يعبّئ", "تصل بضاعتكم وتُعدّ وتُحمّل مع غيرها، ثم تُختم الحاوية.", "P"], ["سفينة واحدة تنقل", "لكل البضائع في الحاوية السفينة نفسها والتواريخ نفسها.", "H"], ["مستودع آخر يفرّغ", "تُعدّ بضاعتكم مرة أخرى وتكمل الطريق إليكم بالشاحنة."]] },
      { is: "sees", h: "تتقاسمون الحاوية لا أسرار عملكم", see: "ما ترونه", hide: "ما لا يراه الآخرون", seeList: ["بضاعتكم من أول عدّ إلى آخره", "السفينة والحاوية والتواريخ", "سعركم، وهو لا يتغير إن لم تمتلئ الحاوية"], hideList: ["من يشارك في الحاوية", "ما ترسلونه وقيمته", "ما دفعتموه"] },
      { is: "faq", list: [["هل هي أبطأ من الحاوية الكاملة؟", "عادة بضعة أيام، لأن البضاعة يجب أن تصل إلى المستودع أبكر ويتم تفريغها عند الوصول."], ["هل يمكن لكل البضائع أن تتقاسم الحاوية؟", "لا. تحتاج المواد الخطرة والبضائع المبرّدة وذات الرائحة القوية غالبًا إلى حاوية خاصة، ونخبركم بذلك قبل الحجز."], ["ماذا لو واجه أحد الآخرين مشكلة جمركية؟", "قد يحدث ذلك، وهو أهم مخاطر المشاركة. ولهذا نراجع مستندات كل البضائع قبل إغلاق الحاوية."]] },
    ], ...end("ar"),
  },
);
