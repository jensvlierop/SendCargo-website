import { both } from "../lib/lang";
export const ship = both(
  {
    title: "Ship with us",
    h1: "Send goods between Europe and Saudi Arabia",
    lead: "You deal with one company. SendCargo finds the carriers, checks the papers and follows the goods until they are delivered.",
    modesH: "The way that fits your goods",
    modes: {
      sea: { h: "By sea", p: "For heavy or large loads that you plan ahead.", list: ["A full 20 ft or 40 ft container", "Space in a shared container, priced by size and weight"] },
      road: { h: "By road", p: "Within Europe, within Saudi Arabia, and to and from the port or airport.", list: ["A full truck", "Part of a truck"] },
      air: { h: "By air", p: "For goods that are urgent, light or valuable.", list: ["Priced by weight and size", "Road transport at both ends"] },
    },
    price: { h: "Compare price and time before you book", p: "The lowest price and the fastest way stand next to each other. Each price lists its parts: transport, customs clearance, certificates and our own fee. Duty and import VAT are shown apart, as an estimate.", alt: "Prices for a shipment from Eindhoven to Riyadh, with the lowest price and the fastest option marked and the costs listed." },
    papers: { h: "The papers for Saudi Arabia, checked before departure", p: "A missing paper can hold goods at the port. You see the papers for your goods and route together with the price, and we check each one before loading.", list: [["Commercial invoice", "What the goods are and what they are worth"], ["Packing list", "Packages, weight and size"], ["Certificate of origin", "Where the goods were made"], ["Bill of lading", "The contract with the shipping line"], ["Saber shipment certificate", "Shows that the goods meet Saudi rules. The importer applies for it"]] },
    sectors: { h: "What moves on this route", list: [["Machinery and industry", "Large pieces, spare parts and production lines. Machinery and appliances are the largest group that Europe sells to Saudi Arabia."], ["Chemicals", "Goods that need an extra check are looked at first, so you know what is possible before you book."], ["Food", "The papers differ for each product. You hear which ones you need before the goods are packed."], ["Construction and projects", "Specialist goods that must be on site on a fixed date, planned back from that date."]] },
    back: { h: "From Saudi Arabia to Europe too", p: "Saudi manufacturers get the same plan in the other direction: collection at the factory, the export papers, the sea or air transport, European customs and the delivery to the buyer." },
    formH: "Request a quote",
    formP: "Six short questions. We answer with a price, or with the one thing that we still need to know.",
  },
  {
    title: "الشحن معنا",
    h1: "شحن البضائع بين أوروبا والسعودية",
    lead: "تتعاملون مع شركة واحدة. تجد سند كارجو الناقلين، وتراجع المستندات، وتتابع البضاعة حتى تسليمها.",
    modesH: "الطريقة المناسبة لبضاعتكم",
    modes: {
      sea: { h: "شحن بحري", p: "للحمولات الثقيلة أو الكبيرة المخطط لها مسبقًا.", list: ["حاوية كاملة 20 أو 40 قدمًا", "مساحة في حاوية مشتركة، والسعر حسب الحجم والوزن"] },
      road: { h: "نقل بري", p: "داخل أوروبا وداخل السعودية، ومن الميناء أو المطار وإليهما.", list: ["شاحنة كاملة", "جزء من شاحنة"] },
      air: { h: "شحن جوي", p: "للبضائع العاجلة أو الخفيفة أو الثمينة.", list: ["السعر حسب الوزن والحجم", "نقل بري عند الطرفين"] },
    },
    price: { h: "مقارنة السعر والمدة قبل الحجز", p: "يظهر أقل سعر وأسرع خيار جنبًا إلى جنب. ويبيّن كل سعر أجزاءه: النقل والتخليص الجمركي والشهادات ورسوم خدمتنا. أما الرسوم الجمركية وضريبة الاستيراد فتظهر منفصلة كتقدير.", alt: "أسعار شحنة من أيندهوفن إلى الرياض مع بيان أقل سعر وأسرع خيار وتفاصيل التكلفة." },
    papers: { h: "مستندات السعودية، تُراجع قبل المغادرة", p: "قد يوقف مستند ناقص البضاعة في الميناء. ترون المستندات المطلوبة لبضاعتكم ومساركم مع السعر، ونراجع كل مستند قبل التحميل.", list: [["الفاتورة التجارية", "ما هي البضاعة وما قيمتها"], ["قائمة التعبئة", "الطرود والوزن والحجم"], ["شهادة المنشأ", "بلد صنع البضاعة"], ["بوليصة الشحن", "العقد مع الخط الملاحي"], ["شهادة شحنة سابر", "تثبت مطابقة البضاعة للأنظمة السعودية، ويطلبها المستورد"]] },
    sectors: { h: "ما الذي يُنقل على هذا المسار", list: [["الآلات والصناعة", "قطع كبيرة وقطع غيار وخطوط إنتاج. الآلات والأجهزة هي أكبر مجموعة تبيعها أوروبا للسعودية."], ["المواد الكيميائية", "نراجع أولًا البضائع التي تحتاج إلى فحص إضافي، لتعرفوا الممكن قبل الحجز."], ["الأغذية", "تختلف المستندات من منتج إلى آخر، ونخبركم بالمطلوب منها قبل تعبئة البضاعة."], ["البناء والمشاريع", "بضائع متخصصة يجب أن تصل إلى الموقع في تاريخ محدد، ونخطط لها انطلاقًا من ذلك التاريخ."]] },
    back: { h: "ومن السعودية إلى أوروبا أيضًا", p: "يحصل المصنّعون السعوديون على الخطة نفسها في الاتجاه الآخر: الاستلام من المصنع، ومستندات التصدير، والنقل البحري أو الجوي، والجمارك الأوروبية، والتسليم إلى المشتري." },
    formH: "طلب عرض سعر",
    formP: "ستة أسئلة قصيرة. نجيبكم بسعر، أو بالمعلومة الوحيدة التي ما زلنا نحتاج إليها.",
  },
);
