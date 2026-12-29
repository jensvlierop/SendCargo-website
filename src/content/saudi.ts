/** Facts about Saudi Arabia. Each figure has a source below, and was read on 26 December 2026. Change the text and the source together. */
import { both } from "../lib/lang";
export const EXPORTS = [["machinery", 11.7], ["chemicals", 7.4], ["food", 2.5]] as const;
/** Billions of euros between the European Union and Saudi Arabia in 2025, as written in the texts below. */
export const FLOWS = { out: 38, back: 28.3 };
export const SOURCES = {
  eu: "https://webgate.ec.europa.eu/isdb_results/factsheets/country/details_saudi-arabia_en.pdf",
  gdp: "https://www.arabnews.com/node/2652247/business-economy",
  centres: "https://english.aawsat.com/business/5266571-vision-2030-transforms-saudi-arabia-global-logistics-platform",
  vision: "https://www.vision2030.gov.sa/media/jgvb3mrb/executive-summary-vision2030.pdf",
  expo: "https://www.agbi.com/construction/2026/09/expo-riyadh-2030-sources-locally-as-war-tests-supply-lines/",
  cup: "https://olympics.com/en/news/saudi-arabia-2034-mens-world-cup",
};
export const saudi = both(
  {
    title: "Saudi Arabia",
    h1: "European freight for a Saudi logistics hub",
    lead: "Saudi Arabia has built ports, roads and logistics zones to connect Asia, Europe and Africa. The next years are about filling them with trade. SendCargo connects them to customers and carriers in Europe.",
    net: "A plan of the network: from Rotterdam by sea to Jeddah and on to Riyadh, with other ways to Genoa and Dammam.",
    trade: { eu: "European Union", sa: "Saudi Arabia", h: "A route with trade in both directions", total: "€66.3 billion", totalText: "of goods between the European Union and Saudi Arabia in 2025", out: "€38.0 billion", outText: "from the European Union to Saudi Arabia", back: "€28.3 billion", backText: "from Saudi Arabia to the European Union", chart: "What the European Union sells to Saudi Arabia, in billions of euros, 2025", names: { machinery: "Machinery and appliances", chemicals: "Chemicals and related products", food: "Food, drinks and tobacco" } },
    goals: {
      h: "The goals of Vision 2030, and the part that SendCargo plays",
      goal: "The goal", now: "Where it stands", part: "What SendCargo adds",
      list: [
        ["Transport and logistics make up 10% of the economy by 2030", "59 logistics centres are planned. 24 were active at the end of 2025.", "Ports, roads, warehouses and customs in one plan, so that goods use what has been built."],
        ["Small and medium companies produce 35% of the economy", "21.9% in 2023.", "A carrier with ten trucks sees the same requests as a large one, and sets its own price."],
        ["Exports outside oil reach 50% of the non-oil economy", "25.2% in 2024.", "Saudi manufacturers get a door-to-door route to buyers in Europe."],
      ],
      note: "SendCargo works independently. It is not part of the Vision 2030 programme and is not endorsed by it.",
    },
    dates: { h: "Large events with a fixed date", p: "Exhibition technology, equipment and special building parts have to arrive on time. We plan back from the day that they are needed.", list: [["1 October 2030", "Expo 2030 Riyadh opens"], ["2034", "The FIFA World Cup in Saudi Arabia"]] },
    local: { h: "Made for the way Saudi companies work", list: [["In Arabic", "The website and the platform are written in Arabic, from right to left."], ["In riyals", "Prices, customs costs and invoices in SAR."], ["On Saudi time", "Deadlines follow Riyadh time, the weekend on Friday and Saturday, and the public holidays."], ["With Saudi papers", "The Saber shipment certificate and customs clearance are steps in the plan."]] },
    partner: { h: "Let’s build this network together", p: "We like to talk with Saudi carriers, warehouses, manufacturers and organisations that want more trade between Europe and the Kingdom.", button: "Talk about a partnership" },
  },
  {
    title: "السعودية",
    h1: "شحن أوروبي لمركز لوجستي سعودي",
    lead: "بنت السعودية موانئ وطرقًا ومناطق لوجستية تربط آسيا وأوروبا وأفريقيا. والسنوات القادمة هي سنوات تشغيلها بحركة التجارة. تربطها سند كارجو بالعملاء والناقلين في أوروبا.",
    net: "مخطط للشبكة: من روتردام بحرًا إلى جدة ثم إلى الرياض، مع طرق أخرى إلى جنوة والدمام.",
    trade: { eu: "الاتحاد الأوروبي", sa: "السعودية", h: "مسار تجاري في الاتجاهين", total: "66.3 مليار يورو", totalText: "قيمة تجارة السلع بين الاتحاد الأوروبي والسعودية في 2025", out: "38.0 مليار يورو", outText: "من الاتحاد الأوروبي إلى السعودية", back: "28.3 مليار يورو", backText: "من السعودية إلى الاتحاد الأوروبي", chart: "ما يبيعه الاتحاد الأوروبي للسعودية، بمليارات اليورو، 2025", names: { machinery: "الآلات والأجهزة", chemicals: "المواد الكيميائية ومنتجاتها", food: "الأغذية والمشروبات والتبغ" } },
    goals: {
      h: "أهداف رؤية 2030 ودور سند كارجو فيها",
      goal: "الهدف", now: "الوضع الحالي", part: "ما تضيفه سند كارجو",
      list: [
        ["أن يشكّل النقل والخدمات اللوجستية 10% من الاقتصاد بحلول 2030", "59 مركزًا لوجستيًا مخططًا، منها 24 مركزًا نشطًا في نهاية 2025.", "الموانئ والطرق والمستودعات والجمارك في خطة واحدة، لتستفيد البضائع مما تم بناؤه."],
        ["أن تسهم المنشآت الصغيرة والمتوسطة بنسبة 35% من الاقتصاد", "21.9% في 2023.", "يرى الناقل الذي يملك عشر شاحنات الطلبات نفسها التي يراها الناقل الكبير، ويحدد سعره بنفسه."],
        ["أن تصل الصادرات غير النفطية إلى 50% من الاقتصاد غير النفطي", "25.2% في 2024.", "يحصل المصنّعون السعوديون على مسار من الباب إلى الباب نحو المشترين في أوروبا."],
      ],
      note: "تعمل سند كارجو بشكل مستقل، وليست جزءًا من برنامج رؤية 2030 ولا معتمدة منه.",
    },
    dates: { h: "فعاليات كبرى بتواريخ ثابتة", p: "يجب أن تصل تقنيات المعارض والمعدات وأجزاء البناء الخاصة في موعدها، ولذلك نخطط انطلاقًا من اليوم المطلوب.", list: [["1 أكتوبر 2030", "افتتاح إكسبو 2030 الرياض"], ["2034", "كأس العالم FIFA في السعودية"]] },
    local: { h: "بما يناسب عمل الشركات السعودية", list: [["بالعربية", "الموقع والمنصة مكتوبان بالعربية ومن اليمين إلى اليسار."], ["بالريال", "الأسعار وتكاليف الجمارك والفواتير بالريال السعودي."], ["بتوقيت السعودية", "تتبع المواعيد توقيت الرياض وعطلة الجمعة والسبت والعطلات الرسمية."], ["بالمستندات السعودية", "شهادة شحنة سابر والتخليص الجمركي خطوتان ضمن الخطة."]] },
    partner: { h: "لنبنِ هذه الشبكة معًا", p: "يسعدنا الحديث مع الناقلين والمستودعات والمصنّعين والجهات السعودية الراغبة في زيادة التجارة بين أوروبا والمملكة.", button: "الحديث عن شراكة" },
  },
);
