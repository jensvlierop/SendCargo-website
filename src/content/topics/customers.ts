/** The pages for customers, one for each kind of customer. */
import { both, type Both } from "../../lib/lang";
import type { Text } from "./types";

export const exporters: Both<Text> = both<Text>(
  {
    nav: "European exporters", short: "You sell to Saudi Arabia from Europe", title: "Export from Europe to Saudi Arabia",
    h1: "Sold in Saudi Arabia. Now it has to get there.",
    lead: "You make the product and win the order. SendCargo collects it at your door in Europe, takes care of the export papers and brings it to your buyer in the Kingdom.",
    blocks: [
      { is: "points", h: "What you no longer have to arrange", p: "One request covers the whole way, or only the part that you are responsible for.", list: [["Collection in Europe", "A truck comes to your factory or warehouse on the day that the goods are ready."], ["The export declaration", "A customs broker in the country of departure declares the goods, on the basis of your invoice and packing list."], ["The main transport", "By sea, by air or by road and sea together. You see the prices and the times next to each other."], ["The last part in Saudi Arabia", "Import clearance with your buyer’s details, and a truck to the warehouse or the building site."]] },
      { is: "terms" },
      { is: "papers", h: "Is your file ready for Saudi customs?", p: "Tick what you already have. These are the papers that most shipments to Saudi Arabia need. We check them before loading, and tell you when your goods need more.", list: [["Commercial invoice", "What the goods are, what they are worth and who buys them", "You"], ["Packing list", "The number of packages, with weight and size", "You"], ["Certificate of origin", "Where the goods were made. Your chamber of commerce issues it", "You"], ["Saber certificates", "Show that the product and the shipment meet the Saudi rules", "Your buyer, in Saber"], ["Export declaration", "Tells customs that the goods leave the European Union", "The customs broker"], ["Bill of lading or air waybill", "The contract of transport", "The carrier"]] },
      { is: "load" },
      { is: "faq", list: [["My buyer arranges the transport. Do I need you?", "Not always. When you sell “ex works” or “FCA”, the buyer chooses the forwarder. Give our details to your buyer: the Saudi team of the buyer can ask for a price in Arabic."], ["I send only a few pallets. Is that enough?", "Yes. Goods for one container can come from several senders. You pay for the space and the weight that you use."], ["What is a customs code, and do I need one?", "It is a number that says what the goods are, and it decides the duty and the papers. If you don’t know it, describe the goods well and we look it up with the customs broker."], ["When do I know the total price?", "Before you book. The price shows its parts. Duty and import VAT stand apart, as an estimate, because Saudi customs decides the final amount."]] },
    ],
    formH: "Ask a price for your export", formP: "Three short steps. We answer with a price, or with the one thing that we still need to know.",
  },
  {
    nav: "المصدّرون الأوروبيون", short: "تبيعون من أوروبا إلى السعودية", title: "التصدير من أوروبا إلى السعودية",
    h1: "تم البيع في السعودية، وبقي إيصال البضاعة",
    lead: "أنتم تصنعون المنتج وتفوزون بالطلب، وسند كارجو تستلمه من مقركم في أوروبا وتتولى مستندات التصدير وتوصله إلى المشتري في المملكة.",
    blocks: [
      { is: "points", h: "ما لم تعودوا بحاجة إلى ترتيبه", p: "طلب واحد يغطي الطريق كله، أو الجزء الذي يقع على عاتقكم فقط.", list: [["الاستلام في أوروبا", "تصل الشاحنة إلى المصنع أو المستودع في يوم جاهزية البضاعة."], ["بيان التصدير", "يقدّم مخلّص جمركي في بلد المغادرة البيان بناءً على الفاتورة وقائمة التعبئة."], ["النقل الرئيسي", "بحرًا أو جوًا، أو برًا وبحرًا معًا. وتظهر الأسعار والمدد جنبًا إلى جنب."], ["الجزء الأخير في السعودية", "التخليص على الواردات ببيانات المشتري، ثم شاحنة إلى المستودع أو موقع البناء."]] },
      { is: "terms" },
      { is: "papers", h: "هل ملفكم جاهز للجمارك السعودية؟", p: "ضعوا علامة على ما لديكم. هذه هي المستندات التي تحتاج إليها معظم الشحنات إلى السعودية. نراجعها قبل التحميل ونخبركم إن احتاجت بضاعتكم إلى المزيد.", list: [["الفاتورة التجارية", "ما هي البضاعة وما قيمتها ومن المشتري", "أنتم"], ["قائمة التعبئة", "عدد الطرود مع الوزن والحجم", "أنتم"], ["شهادة المنشأ", "بلد صنع البضاعة، وتصدرها الغرفة التجارية", "أنتم"], ["شهادات سابر", "تثبت مطابقة المنتج والشحنة للأنظمة السعودية", "المشتري عبر منصة سابر"], ["بيان التصدير", "يبلّغ الجمارك بأن البضاعة تغادر الاتحاد الأوروبي", "المخلّص الجمركي"], ["بوليصة الشحن البحري أو الجوي", "عقد النقل", "الناقل"]] },
      { is: "load" },
      { is: "faq", list: [["المشتري هو من يرتب النقل، فهل نحتاج إليكم؟", "ليس دائمًا. عند البيع بشرط EXW أو FCA يختار المشتري شركة الشحن. أعطوه بيانات التواصل معنا، ويمكن لفريقه في السعودية طلب السعر بالعربية."], ["نرسل بضع منصات فقط، فهل يكفي ذلك؟", "نعم. يمكن أن تجمع الحاوية الواحدة بضائع عدة مرسلين، وتدفعون مقابل المساحة والوزن المستخدمين."], ["ما هو الرمز الجمركي، وهل نحتاج إليه؟", "هو رقم يحدد نوع البضاعة، وعليه تتوقف الرسوم والمستندات. إن لم يكن معروفًا لديكم فصفوا البضاعة جيدًا ونبحث عنه مع المخلّص الجمركي."], ["متى نعرف السعر الإجمالي؟", "قبل الحجز. يبيّن السعر أجزاءه، وتظهر الرسوم الجمركية وضريبة القيمة المضافة على الواردات منفصلة كتقدير، لأن الجمارك السعودية تحدد المبلغ النهائي."]] },
    ],
    formH: "اطلبوا سعرًا للتصدير", formP: "ثلاث خطوات قصيرة. نجيبكم بسعر، أو بالمعلومة الوحيدة التي ما زلنا نحتاج إليها.",
  },
);

export const importers: Both<Text> = both<Text>(
  {
    nav: "Saudi importers", short: "You buy in Europe for the Saudi market", title: "Import from Europe to Saudi Arabia",
    h1: "Buy in Europe. Receive at your door in the Kingdom.",
    lead: "Give us the address of your supplier. We collect the goods, follow the papers with you and the supplier, and bring everything to your warehouse, shop or site.",
    blocks: [
      { is: "steps", h: "From the supplier to your warehouse", img: "polder", list: [["You send us the order", "Who the supplier is, what you bought and when it is ready."], ["You compare", "The lowest price and the fastest way, with transport, clearance and certificates listed apart."], ["We collect in Europe", "We agree the day with your supplier. You don’t have to call another time zone."], ["The papers are checked", "The invoice, the packing list and the Saber certificate have to say the same thing. We compare them before loading."], ["Customs and delivery", "The customs broker declares the goods. After the release, a truck brings them to you."]] },
      { is: "part", who: "customer", h: "What is left for you to do", p: "Every shipment has the same six steps. The solid blocks are yours. We take care of the others." },
      { is: "papers", h: "What you need for an import into Saudi Arabia", p: "Tick what you already have. The list differs for each product, and we tell you before you book which papers count for yours.", list: [["Commercial registration", "With an activity that allows the import", "You"], ["Commercial invoice and packing list", "The same goods, amounts and weights on both", "Your supplier"], ["Certificate of origin", "Where the goods were made", "Your supplier"], ["Saber product certificate", "For products under Saudi technical rules", "You, in Saber"], ["Saber shipment certificate", "For each shipment with those products", "You, in Saber"], ["Extra permission", "For example for food, medicine, cosmetics or radio equipment", "You, at the authority"]] },
      { is: "split", h: "Several suppliers, one arrival", p: "You buy from three factories in two countries. Their goods can meet in a warehouse in Europe and travel on together, so that you clear and receive them once.", list: ["The warehouse counts the packages of each supplier", "You see what has come in and what is still missing", "Small orders share a container with other goods"], img: "floor", alt: "People at work in a large warehouse with high racks." },
      { is: "split", h: "In Arabic, in riyals, on Riyadh time", p: "The platform shows your prices and costs in SAR. The dates follow the Saudi weekend and public holidays, and you read everything from right to left, also on your phone.", shot: "price", alt: "Prices for a shipment to Riyadh, with the lowest price and the fastest option marked and the costs listed." },
      { is: "faq", list: [["Who pays duty and VAT?", "The importer pays duty and import VAT to Saudi customs, unless you agreed something else with your supplier. We show both as an estimate next to the price."], ["Can you talk to my supplier?", "Yes. We agree the collection and ask for the missing papers. The platform and our messages also work in Dutch, German, French and Spanish."], ["What happens when a paper is missing?", "You see it on the page of your shipment, with the day before which it is needed. We don’t load goods of which we know that they will be held."], ["My warehouse is full. Can the goods wait?", "Yes. We can store them on the way, for a price that you approve first."]] },
    ],
    formH: "Ask a price for your import", formP: "Three short steps. The address of your supplier can follow later.",
  },
  {
    nav: "المستوردون السعوديون", short: "تشترون من أوروبا للسوق السعودي", title: "الاستيراد من أوروبا إلى السعودية",
    h1: "اشتروا من أوروبا واستلموا عند بابكم في المملكة",
    lead: "أعطونا عنوان المورّد. نستلم البضاعة ونتابع المستندات معكم ومعه، ونوصل كل شيء إلى مستودعكم أو متجركم أو موقعكم.",
    blocks: [
      { is: "steps", h: "من المورّد إلى مستودعكم", img: "polder", list: [["ترسلون إلينا الطلب", "من المورّد، وماذا اشتريتم، ومتى تكون البضاعة جاهزة."], ["تقارنون", "أقل سعر وأسرع طريق، مع بيان النقل والتخليص والشهادات كل على حدة."], ["نستلم في أوروبا", "نتفق مع المورّد على اليوم، فلا تحتاجون إلى الاتصال ببلد بتوقيت آخر."], ["تُراجع المستندات", "يجب أن تتطابق الفاتورة وقائمة التعبئة وشهادة سابر. نقارن بينها قبل التحميل."], ["الجمارك والتسليم", "يقدّم المخلّص الجمركي البيان، وبعد الفسح تصلكم البضاعة بالشاحنة."]] },
      { is: "part", who: "customer", h: "ما يبقى عليكم", p: "لكل شحنة الخطوات الست نفسها. المربعات الملوّنة لكم، ونتولى نحن الباقي." },
      { is: "papers", h: "ما تحتاجون إليه للاستيراد إلى السعودية", p: "ضعوا علامة على ما لديكم. تختلف القائمة من منتج إلى آخر، ونخبركم قبل الحجز بما ينطبق على بضاعتكم.", list: [["السجل التجاري", "بنشاط يسمح بالاستيراد", "أنتم"], ["الفاتورة التجارية وقائمة التعبئة", "البضاعة والكميات والأوزان نفسها في كلتيهما", "المورّد"], ["شهادة المنشأ", "بلد صنع البضاعة", "المورّد"], ["شهادة مطابقة المنتج من سابر", "للمنتجات الخاضعة للوائح الفنية السعودية", "أنتم عبر سابر"], ["شهادة شحنة سابر", "لكل شحنة تضم هذه المنتجات", "أنتم عبر سابر"], ["تصريح إضافي", "مثل الأغذية أو الأدوية أو مستحضرات التجميل أو الأجهزة اللاسلكية", "أنتم لدى الجهة المختصة"]] },
      { is: "split", h: "عدة مورّدين ووصول واحد", p: "تشترون من ثلاثة مصانع في بلدين. يمكن أن تلتقي بضائعهم في مستودع في أوروبا ثم تكمل الطريق معًا، فتخلّصونها وتستلمونها مرة واحدة.", list: ["يعدّ المستودع طرود كل مورّد", "ترون ما وصل وما لم يصل بعد", "الطلبات الصغيرة تتقاسم الحاوية مع بضائع أخرى"], img: "floor", alt: "عاملون في مستودع كبير فيه رفوف عالية." },
      { is: "split", h: "بالعربية وبالريال وبتوقيت الرياض", p: "تعرض المنصة الأسعار والتكاليف بالريال السعودي. وتتبع التواريخ عطلة نهاية الأسبوع والعطلات الرسمية في السعودية، وتقرؤون كل شيء من اليمين إلى اليسار، وعلى الهاتف أيضًا.", shot: "price", alt: "أسعار شحنة إلى الرياض مع بيان أقل سعر وأسرع خيار وتفاصيل التكلفة." },
      { is: "faq", list: [["من يدفع الرسوم الجمركية وضريبة القيمة المضافة؟", "يدفعهما المستورد للجمارك السعودية، ما لم تتفقوا مع المورّد على غير ذلك. ونعرضهما كتقدير إلى جانب السعر."], ["هل يمكنكم التحدث مع المورّد؟", "نعم. نتفق معه على الاستلام ونطلب المستندات الناقصة. والمنصة متاحة أيضًا بالهولندية والألمانية والفرنسية والإسبانية."], ["ماذا يحدث إذا نقص مستند؟", "يظهر في صفحة شحنتكم مع آخر موعد لتقديمه. ولا نحمّل بضاعة نعرف أنها ستُوقف."], ["مستودعنا ممتلئ، فهل يمكن للبضاعة أن تنتظر؟", "نعم، يمكننا تخزينها في الطريق بسعر توافقون عليه أولًا."]] },
    ],
    formH: "اطلبوا سعرًا للاستيراد", formP: "ثلاث خطوات قصيرة. ويمكن إرسال عنوان المورّد لاحقًا.",
  },
);

export const saudiExporters: Both<Text> = both<Text>(
  {
    nav: "Saudi exporters", short: "You make it in Saudi Arabia for Europe", title: "Export from Saudi Arabia to Europe",
    h1: "Made in the Kingdom, delivered in Europe",
    lead: "European buyers want one delivered price and a date. SendCargo gives you both: from your factory, through the port and European customs, to the door of your customer.",
    blocks: [
      { is: "split", h: "The road back is worth using", p: "Many containers bring goods to Saudi Arabia and look for a load on the way back. Goods worth €28.3 billion moved from Saudi Arabia to the European Union in 2025. We want more manufacturers to be part of that, not only the largest.", list: ["A full container, or space in a shared one", "Collection from your factory or industrial city", "Delivery in any country of the European Union"], img: "jeddah", alt: "The port of Jeddah from space, with docks, container yards and the Red Sea." },
      { is: "steps", h: "Your first shipment to Europe", img: "gate", list: [["Tell us who your buyer is", "The country and the product decide the papers and the duty."], ["Quote your buyer one price", "Use our price for the delivery, so that your offer is complete."], ["We collect at the factory", "In Riyadh, Jeddah, Dammam, Jubail or elsewhere in the Kingdom."], ["Export and sea or air transport", "The customs broker makes the Saudi export declaration. You see each step."], ["European customs", "A customs broker in the country of arrival clears the goods. After that they travel through the European Union without another customs check."], ["Delivery to your buyer", "You get the signed proof of delivery on the page of your shipment."]] },
      { is: "papers", h: "What a European buyer and customs ask for", p: "Tick what you already have. The rules depend on the product, so we go through them with you before the first shipment.", list: [["Commercial invoice and packing list", "In English, with the customs code of each product", "You"], ["Certificate of origin", "Shows that the goods were made in Saudi Arabia", "You"], ["EORI number of the buyer", "The number of the importer at European customs", "Your buyer"], ["Product papers", "Such as a CE declaration, a safety data sheet or a food certificate", "You"], ["Export declaration", "Tells Saudi customs that the goods leave", "The customs broker"]] },
      { is: "load" },
      { is: "faq", list: [["We have never exported. Can we start small?", "Yes. Start with a few pallets in a shared container. You learn the papers and the times with little risk."], ["Who pays the duty in Europe?", "That depends on what you agree with your buyer. When you sell “DDP”, you pay it and we include it in the plan. With “DAP”, your buyer pays it."], ["Can you help us find buyers?", "No, that is not our work. We make sure that you can promise a price and a date once you found them."]] },
    ],
    formH: "Ask a price to Europe", formP: "Three short steps. If you don’t have a buyer yet, fill in the country where you want to start.",
  },
  {
    nav: "المصدّرون السعوديون", short: "تصنعون في السعودية لأسواق أوروبا", title: "التصدير من السعودية إلى أوروبا",
    h1: "صُنع في المملكة، وسُلّم في أوروبا",
    lead: "يريد المشتري الأوروبي سعرًا واحدًا شاملًا التوصيل وتاريخًا واضحًا. تمنحكم سند كارجو الاثنين: من مصنعكم عبر الميناء والجمارك الأوروبية إلى باب عميلكم.",
    blocks: [
      { is: "split", h: "طريق العودة يستحق الاستفادة منه", p: "تصل حاويات كثيرة إلى السعودية محمّلة ثم تبحث عن حمولة للعودة. وقد بلغت قيمة السلع المنقولة من السعودية إلى الاتحاد الأوروبي 28.3 مليار يورو في 2025. ونريد أن يشارك في ذلك مصنّعون أكثر، لا الكبار فقط.", list: ["حاوية كاملة، أو مساحة في حاوية مشتركة", "الاستلام من المصنع أو المدينة الصناعية", "التسليم في أي بلد في الاتحاد الأوروبي"], img: "jeddah", alt: "ميناء جدة من الفضاء: الأرصفة وساحات الحاويات والبحر الأحمر." },
      { is: "steps", h: "شحنتكم الأولى إلى أوروبا", img: "gate", list: [["أخبرونا من هو المشتري", "يحدد البلد والمنتج المستندات والرسوم الجمركية."], ["قدّموا للمشتري سعرًا واحدًا", "استخدموا سعر التوصيل منا ليكون عرضكم كاملًا."], ["نستلم من المصنع", "في الرياض أو جدة أو الدمام أو الجبيل أو أي مكان آخر في المملكة."], ["التصدير والنقل بحرًا أو جوًا", "يقدّم المخلّص الجمركي بيان التصدير السعودي، وترون كل خطوة."], ["الجمارك الأوروبية", "يخلّص مخلّص جمركي البضاعة في بلد الوصول، ثم تتنقل داخل الاتحاد الأوروبي دون فحص جمركي آخر."], ["التسليم إلى المشتري", "يظهر إثبات التسليم الموقّع في صفحة شحنتكم."]] },
      { is: "papers", h: "ما يطلبه المشتري الأوروبي والجمارك", p: "ضعوا علامة على ما لديكم. تتوقف القواعد على المنتج، ولذلك نراجعها معكم قبل الشحنة الأولى.", list: [["الفاتورة التجارية وقائمة التعبئة", "بالإنجليزية ومعها الرمز الجمركي لكل منتج", "أنتم"], ["شهادة المنشأ", "تثبت أن البضاعة صُنعت في السعودية", "أنتم"], ["رقم EORI للمشتري", "رقم المستورد لدى الجمارك الأوروبية", "المشتري"], ["مستندات المنتج", "مثل إعلان المطابقة CE أو صحيفة بيانات السلامة أو شهادة غذائية", "أنتم"], ["بيان التصدير", "يبلّغ الجمارك السعودية بمغادرة البضاعة", "المخلّص الجمركي"]] },
      { is: "load" },
      { is: "faq", list: [["لم نصدّر من قبل، فهل يمكن أن نبدأ بكمية صغيرة؟", "نعم. ابدؤوا ببضع منصات في حاوية مشتركة، لتتعرفوا إلى المستندات والمدد بأقل مخاطرة."], ["من يدفع الرسوم الجمركية في أوروبا؟", "يتوقف ذلك على اتفاقكم مع المشتري. عند البيع بشرط DDP تدفعونها أنتم ونضمّنها في الخطة، وبشرط DAP يدفعها المشتري."], ["هل تساعدوننا في إيجاد مشترين؟", "لا، فهذا ليس عملنا. ما نقدمه هو أن تتمكنوا من الوعد بسعر وتاريخ عندما تجدونهم."]] },
    ],
    formH: "اطلبوا سعرًا إلى أوروبا", formP: "ثلاث خطوات قصيرة. إن لم يكن لديكم مشترٍ بعد، فاكتبوا البلد الذي تريدون البدء به.",
  },
);

export const projects: Both<Text> = both<Text>(
  {
    nav: "Projects and events", short: "You build or exhibit, with a fixed date", title: "Freight for projects and events",
    h1: "The opening day doesn’t move. So we plan back from it.",
    lead: "For contractors, stand builders and suppliers of large projects in Saudi Arabia. Give us the date on site. We work out when each part has to be made, packed, loaded and cleared.",
    blocks: [
      { is: "steps", h: "Planned from the last day to the first", img: "steel", scene: "building", list: [["The day on site", "Everything starts with the day that the crane, the crew or the stand is ready."], ["Delivery slots", "Trucks come in the order in which you build. What has to wait, waits in a warehouse nearby."], ["Customs", "Large projects have many invoices. We put the papers together for each shipment, not at the end."], ["The main transport", "Heavy parts go by sea. What is late or forgotten can follow by air."], ["The factory in Europe", "Your suppliers get one date each: the last day on which the goods can leave."]] },
      { is: "points", h: "What makes project freight different", list: [["Pieces that don’t fit", "Tell us the length, width, height and weight of the largest piece first. It decides the truck, the ship and the permits."], ["Many suppliers", "Each supplier has its own page with its own dates. You see all of them in one list."], ["Changes", "Drawings change. When a date moves, everybody who works on that part sees the new one."], ["What goes home again", "Exhibition goods often travel back. Say so before they leave, because temporary import has its own papers."]] },
      { is: "split", h: "You see a delay while you can still act", p: "The platform works out from the reported times where a shipment probably is. When it will probably arrive a day or more too late, it is marked, with the reason. That gives you time to change the order on site or to send a part by air.", shot: "map", alt: "A map of Europe, the Red Sea and the Gulf with shipments on their way." },
      { is: "faq", list: [["Can you deliver at night or in the weekend?", "Often, when the site and the city allow it. Put the times that trucks may come in your request."], ["Do you unload on site?", "We arrange the transport to the site. Tell us whether there is a crane or a forklift, and we plan the right truck or ask what unloading costs."], ["We only have a drawing and a date. Is that enough?", "Yes, for a first plan and an estimate. The price becomes final when the sizes and weights are known."]] },
    ],
    formH: "Give us the date on site", formP: "We make a first plan back from that day.",
  },
  {
    nav: "المشاريع والفعاليات", short: "تبنون أو تعرضون في تاريخ ثابت", title: "شحن المشاريع والفعاليات",
    h1: "يوم الافتتاح لا يتغير، ولذلك نخطط انطلاقًا منه",
    lead: "للمقاولين ومنفذي الأجنحة ومورّدي المشاريع الكبرى في السعودية. أعطونا تاريخ الوصول إلى الموقع، ونحسب متى يجب تصنيع كل جزء وتعبئته وتحميله وتخليصه.",
    blocks: [
      { is: "steps", h: "تخطيط من اليوم الأخير إلى الأول", img: "steel", scene: "building", list: [["يوم الوصول إلى الموقع", "يبدأ كل شيء من اليوم الذي تكون فيه الرافعة أو الفريق أو الجناح جاهزًا."], ["مواعيد التسليم", "تصل الشاحنات بترتيب البناء، وما يجب أن ينتظر ينتظر في مستودع قريب."], ["الجمارك", "للمشاريع الكبيرة فواتير كثيرة. نجهّز مستندات كل شحنة على حدة، لا في النهاية."], ["النقل الرئيسي", "القطع الثقيلة بحرًا، وما تأخر أو نُسي يمكن أن يلحق بها جوًا."], ["المصنع في أوروبا", "يحصل كل مورّد على تاريخ واحد: آخر يوم يمكن أن تغادر فيه البضاعة."]] },
      { is: "points", h: "ما يميز شحن المشاريع", list: [["قطع تتجاوز المقاسات", "أخبرونا أولًا بطول أكبر قطعة وعرضها وارتفاعها ووزنها، فهي تحدد الشاحنة والسفينة والتصاريح."], ["مورّدون كثيرون", "لكل مورّد صفحة بتواريخه، وترونهم جميعًا في قائمة واحدة."], ["التغييرات", "تتغير المخططات. وعندما يتغير تاريخ يراه كل من يعمل على ذلك الجزء."], ["ما يعود إلى بلده", "تعود بضائع المعارض غالبًا. أخبرونا قبل مغادرتها، لأن للإدخال المؤقت مستندات خاصة."]] },
      { is: "split", h: "ترون التأخير وما زال بإمكانكم التصرف", p: "تحسب المنصة من الأوقات المسجّلة الموقع المتوقع للشحنة. وعندما يُتوقع أن تتأخر يومًا أو أكثر تُميَّز مع بيان السبب، فيبقى لديكم وقت لتغيير ترتيب العمل في الموقع أو إرسال جزء جوًا.", shot: "map", alt: "خريطة لأوروبا والبحر الأحمر والخليج عليها شحنات في الطريق." },
      { is: "faq", list: [["هل يمكن التسليم ليلًا أو في عطلة نهاية الأسبوع؟", "غالبًا نعم، إذا سمح الموقع والمدينة بذلك. اكتبوا في الطلب الأوقات المسموح بها للشاحنات."], ["هل تفرّغون البضاعة في الموقع؟", "نرتب النقل إلى الموقع. أخبرونا إن كانت هناك رافعة أو رافعة شوكية، لنخطط للشاحنة المناسبة أو نسأل عن تكلفة التفريغ."], ["لدينا مخطط وتاريخ فقط، فهل يكفي ذلك؟", "نعم، لخطة أولى وتقدير. ويصبح السعر نهائيًا عند معرفة المقاسات والأوزان."]] },
    ],
    formH: "أعطونا تاريخ الوصول إلى الموقع", formP: "نضع خطة أولى انطلاقًا من ذلك اليوم.",
  },
);
