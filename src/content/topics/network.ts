/** The pages for the members of the network, one for each kind of company, and the page for partners. */
import { both, type Both } from "../../lib/lang";
import type { Text } from "./types";

export const carriers: Both<Text> = both<Text>(
  {
    nav: "Carriers", short: "You move goods by road, sea or air", title: "For carriers",
    h1: "Your truck knows the way back. We find the load.",
    lead: "SendCargo brings the customers. You choose the routes, set your own price and do the transport. For truckers, shipping lines, airlines and companies that combine loads, in Europe and in Saudi Arabia.",
    blocks: [
      { is: "steps", h: "From route to booking", imgs: ["wide", "sign", "horizon", "polder", "truck"], list: [["Choose a route", "Routes that fit your company come first. You see how often customers asked for each one in the last 90 days."], ["Give your rate", "For the whole way, or for one part, such as Jeddah to Riyadh. You can also fill in one Excel sheet for all your routes."], ["SendCargo answers", "We agree, or propose another rate that you accept or change. You always see where your rate stands."], ["You get bookings", "When a customer books and your rate fits best, the job comes to you. You accept it or decline it."], ["You report and send your bill", "Each departure and arrival with one tap. When the job is done, you send the bill in the same place."]] },
      { is: "points", h: "Made for ten trucks, and for a thousand", img: "road", list: [["Your driver needs no account", "You send a link. The driver reports a departure, an arrival and a signed paper from the phone."], ["Your own language", "English, Arabic, French, Dutch, German or Spanish, and each colleague chooses."], ["Your own system", "A fleet planner can read jobs and record departures by itself, with a key that you control."], ["Everyone is checked", "You work next to companies that passed the same check: registration, licence, insurance and bank account."]] },
      { is: "routes" },
      { is: "faq", list: [["What does it cost to join?", "Joining binds you to nothing. We talk about how we work together when we call you."], ["Do I have to accept each job?", "No. You accept or decline, or ask for another price. An answer in time helps, because the customer is waiting."], ["I have only a few trucks. Does that work?", "Yes. You see the same requests as a large company, and you can take one part of a route."], ["Who sees that I work for SendCargo?", "Customers see one price from SendCargo. They don’t see your name or your price when they choose."], ["Who can see my rates?", "Only your company and SendCargo. Other carriers don’t see your rates, your bank account, your papers or the offers that you made."]] },
    ],
    formH: "Tell us where you drive, sail or fly", formP: "We call you to talk about your routes. After that you send your papers, and you can give your first rate.",
  },
  {
    nav: "الناقلون", short: "تنقلون البضائع برًا أو بحرًا أو جوًا", title: "للناقلين",
    h1: "شاحنتكم تعرف طريق العودة، ونحن نجد الحمولة",
    lead: "تأتي سند كارجو بالعملاء، وأنتم تختارون المسارات وتحددون أسعاركم وتنفذون النقل. لشركات النقل البري والخطوط الملاحية وشركات الطيران وشركات تجميع الحمولات، في أوروبا وفي السعودية.",
    blocks: [
      { is: "steps", h: "من المسار إلى الحجز", imgs: ["wide", "sign", "horizon", "polder", "truck"], list: [["اختيار المسار", "تظهر أولًا المسارات المناسبة لشركتكم، مع عدد مرات طلب العملاء لكل مسار خلال آخر 90 يومًا."], ["تقديم السعر", "للطريق كاملًا أو لجزء منه، مثل جدة إلى الرياض. ويمكن أيضًا تعبئة ملف Excel واحد لجميع مساراتكم."], ["رد سند كارجو", "نوافق، أو نقترح سعرًا آخر يمكنكم قبوله أو تعديله. وترون دائمًا حالة سعركم."], ["وصول الحجوزات", "عندما يحجز العميل ويكون سعركم الأنسب، تصلكم المهمة لقبولها أو رفضها."], ["التسجيل وإرسال الفاتورة", "كل مغادرة ووصول بلمسة واحدة. وعند انتهاء المهمة ترسلون الفاتورة في المكان نفسه."]] },
      { is: "points", h: "لعشر شاحنات ولألف شاحنة", img: "road", list: [["السائق لا يحتاج إلى حساب", "ترسلون إليه رابطًا، فيسجّل المغادرة والوصول والمستند الموقّع من هاتفه."], ["لغتكم", "العربية أو الإنجليزية أو الفرنسية أو الهولندية أو الألمانية أو الإسبانية، ويختار كل زميل لغته."], ["نظامكم", "يمكن لبرنامج إدارة الأسطول أن يقرأ المهام ويسجّل المغادرات بنفسه، بمفتاح تتحكمون به."], ["نتحقق من الجميع", "تعملون إلى جانب شركات اجتازت التحقق نفسه: السجل والترخيص والتأمين والحساب البنكي."]] },
      { is: "routes" },
      { is: "faq", list: [["كم يكلّف الانضمام؟", "لا يلزمكم الانضمام بأي شيء. ونتحدث عن طريقة العمل معًا عندما نتصل بكم."], ["هل يجب قبول كل مهمة؟", "لا. يمكنكم القبول أو الرفض أو طلب سعر آخر. والرد في الوقت المحدد مفيد لأن العميل ينتظر."], ["لدينا بضع شاحنات فقط، فهل يناسبنا ذلك؟", "نعم. ترون الطلبات نفسها التي تراها الشركات الكبيرة، ويمكنكم تنفيذ جزء واحد من المسار."], ["من يعرف أننا نعمل مع سند كارجو؟", "يرى العملاء سعرًا واحدًا من سند كارجو، ولا يرون اسمكم أو سعركم عند الاختيار."], ["من يرى أسعارنا؟", "شركتكم وسند كارجو فقط. ولا يرى الناقلون الآخرون أسعاركم أو حسابكم البنكي أو مستنداتكم أو العروض التي قدمتموها."]] },
    ],
    formH: "أخبرونا أين تعملون", formP: "نتصل بكم للحديث عن مساراتكم، ثم ترسلون مستنداتكم ويمكنكم تقديم أول سعر.",
  },
);

export const warehouses: Both<Text> = both<Text>(
  {
    nav: "Warehouses", short: "You have space, near a port or a city", title: "For warehouses",
    h1: "Empty racks don’t earn. Fill them with freight on its way.",
    lead: "Goods between Europe and Saudi Arabia often have to wait: for a ship, for customs, for a building site. SendCargo asks warehouses in the network to store them, to pack containers and to unpack them.",
    blocks: [
      { is: "points", h: "Three kinds of work", img: "forklift", list: [["Storage on the way", "For days or months, with a price, free days and an end date that you know beforehand."], ["Packing shared containers", "Goods of several customers come to you. You load them together, and record the container number and the seal."], ["Unpacking", "The container arrives, you count the goods of each shipment, and the next carrier collects them."]] },
      { is: "steps", h: "Your day with SendCargo", imgs: ["empty", "hall", "forklift", "racks", "reach", "sign"], list: [["A request comes in", "What it is, how much, from when to when and for what price. You accept it with your own booking number, or decline."], ["You see what comes", "The goods of the next days stand in one list, with the truck that brings them."], ["You count", "Packages, weight, condition, seal and a photo. It works on a phone, on the floor."], ["You keep", "Write down the place in your warehouse, and correct a count when you have to."], ["You hand over", "Only when customs released the goods and a carrier is booked. The page tells you, so your team doesn’t have to call."], ["You send your bill", "The agreed price and the extra days are already calculated."]] },
      { is: "faq", list: [["Do you ask for a fixed number of places?", "No. You accept each request on its own. If you want to agree on fixed space, we talk about it."], ["What do you check before we start?", "Your company registration, licence, insurance and bank account. We also call you on a number from a public register."], ["Do we need new software?", "No. A browser or a phone is enough. A warehouse system can be connected with a key."], ["What do we get to see of a shipment?", "What you need for your work: the goods, the packages, the weight, and who brings and collects them. You don’t see who the customer is or what the goods are worth."]] },
    ],
    formH: "Tell us about your space", formP: "Where it is and what you can do there. We call you when we know which goods fit.",
  },
  {
    nav: "المستودعات", short: "لديكم مساحة قرب ميناء أو مدينة", title: "للمستودعات",
    h1: "الرفوف الفارغة لا تدرّ دخلًا، فاملؤوها ببضائع على الطريق",
    lead: "كثيرًا ما تضطر البضائع بين أوروبا والسعودية إلى الانتظار: لسفينة أو للجمارك أو لموقع بناء. وتطلب سند كارجو من مستودعات الشبكة تخزينها وتعبئة الحاويات وتفريغها.",
    blocks: [
      { is: "points", h: "ثلاثة أنواع من العمل", img: "forklift", list: [["التخزين أثناء الرحلة", "لأيام أو أشهر، بسعر وأيام مجانية وتاريخ انتهاء تعرفونها مسبقًا."], ["تعبئة الحاويات المشتركة", "تصلكم بضائع عدة عملاء، فتحمّلونها معًا وتسجّلون رقم الحاوية والختم."], ["التفريغ", "تصل الحاوية، فتعدّون بضاعة كل شحنة ويستلمها الناقل التالي."]] },
      { is: "steps", h: "يومكم مع سند كارجو", imgs: ["empty", "hall", "forklift", "racks", "reach", "sign"], list: [["يصل طلب", "ما هي البضاعة وكميتها ومدتها وسعرها. تقبلونه برقم الحجز لديكم أو ترفضونه."], ["ترون القادم", "بضائع الأيام القادمة في قائمة واحدة مع الشاحنة التي تحملها."], ["تعدّون", "الطرود والوزن والحالة والختم وصورة، ومن الهاتف داخل المستودع."], ["تحفظون", "سجّلوا المكان في المستودع، وصحّحوا العدد عند الحاجة."], ["تسلّمون", "فقط بعد فسح البضاعة جمركيًا وحجز ناقل لها. تخبركم الصفحة بذلك دون حاجة إلى الاتصال."], ["ترسلون الفاتورة", "السعر المتفق عليه والأيام الإضافية محسوبان مسبقًا."]] },
      { is: "faq", list: [["هل تطلبون عددًا ثابتًا من الأماكن؟", "لا. تقبلون كل طلب على حدة. وإن رغبتم في الاتفاق على مساحة ثابتة فنتحدث عن ذلك."], ["ما الذي تتحققون منه قبل البدء؟", "السجل التجاري والترخيص والتأمين والحساب البنكي، ونتصل بكم أيضًا على رقم من سجل عام."], ["هل نحتاج إلى برنامج جديد؟", "لا. يكفي متصفح أو هاتف، ويمكن ربط نظام المستودع بمفتاح."], ["ما الذي نراه من الشحنة؟", "ما تحتاجون إليه لعملكم: البضاعة والطرود والوزن ومن يحضرها ومن يستلمها. ولا ترون من هو العميل أو قيمة البضاعة."]] },
    ],
    formH: "أخبرونا عن مساحتكم", formP: "أين تقع وما يمكنكم القيام به فيها. ونتصل بكم عندما نعرف البضائع المناسبة.",
  },
);

export const agents: Both<Text> = both<Text>(
  {
    nav: "Agents", short: "You know one country better than anyone", title: "For agents",
    h1: "Be our eyes and hands in your country",
    lead: "Some things can’t be solved from another country: a paper at a counter, a truck at the wrong gate, a driver who speaks one language. An agent acts for SendCargo on the spot, for one shipment at a time.",
    blocks: [
      { is: "points", h: "What an agent does", img: "riyadh", list: [["Follow the movements", "You record departures, arrivals, delays and border crossings in your country."], ["Be there at a handover", "You confirm that the goods went from one company to the next, in good condition."], ["Collect local papers", "You add the papers that only somebody on the spot can get."], ["Solve what goes wrong", "You report a problem and what it costs to solve it, and we decide together."]] },
      { is: "steps", h: "One shipment, one fee", scene: "lift", list: [["You get a request", "The country, the shipment, the work and the fee. You accept or decline it."], ["You see your part of the plan", "Which steps are yours, who else is involved, and when each one is due."], ["You record what happens", "From the port, the border or your desk. Everyone who has to know sees it at once."], ["You send your bill", "As soon as everything has left your country, or has reached it."]] },
      { is: "faq", list: [["Is this a job or a franchise?", "Neither. You stay an independent company and work for a fee for each shipment."], ["In which countries do you look for agents?", "Along the routes between Europe and Saudi Arabia, and in the countries where ships and trucks stop on the way. Tell us about yours."], ["Can I bring in customers too?", "Talk to us about it. It is a separate agreement."], ["What may an agent decide?", "You act in your own country, for the shipments that you accepted. Choosing carriers, prices and contact with the customer stay with SendCargo."]] },
    ],
    formH: "Tell us about your country", formP: "Which ports, borders and authorities do you know well?",
  },
  {
    nav: "الوكلاء", short: "تعرفون بلدًا أفضل من أي أحد", title: "للوكلاء",
    h1: "كونوا أعيننا وأيدينا في بلدكم",
    lead: "بعض الأمور لا يمكن حلها من بلد آخر: مستند عند أحد المكاتب، أو شاحنة عند بوابة خاطئة، أو سائق يتحدث لغة واحدة. يمثل الوكيل سند كارجو في الموقع، لكل شحنة على حدة.",
    blocks: [
      { is: "points", h: "ما يقوم به الوكيل", img: "riyadh", list: [["متابعة الحركة", "تسجّلون المغادرات والوصول والتأخير وعبور الحدود في بلدكم."], ["الحضور عند التسليم", "تؤكدون انتقال البضاعة من شركة إلى أخرى بحالة جيدة."], ["جمع المستندات المحلية", "تضيفون المستندات التي لا يحصل عليها إلا من هو في الموقع."], ["حل المشكلات", "تبلّغون عن المشكلة وتكلفة حلها، ونقرر معًا."]] },
      { is: "steps", h: "شحنة واحدة وأتعاب واحدة", scene: "lift", list: [["يصلكم طلب", "البلد والشحنة والعمل والأتعاب، فتقبلونه أو ترفضونه."], ["ترون جزءكم من الخطة", "ما هي خطواتكم، ومن يشارك فيها، وموعد كل منها."], ["تسجّلون ما يحدث", "من الميناء أو الحدود أو المكتب، ويراه فورًا كل من يحتاج إليه."], ["ترسلون فاتورتكم", "بمجرد مغادرة كل شيء بلدكم أو وصوله إليه."]] },
      { is: "faq", list: [["هل هذه وظيفة أم امتياز تجاري؟", "لا هذا ولا ذاك. تبقون شركة مستقلة وتعملون مقابل أتعاب عن كل شحنة."], ["في أي بلدان تبحثون عن وكلاء؟", "على المسارات بين أوروبا والسعودية، وفي البلدان التي تتوقف فيها السفن والشاحنات. أخبرونا عن بلدكم."], ["هل يمكننا جلب عملاء أيضًا؟", "تحدثوا معنا في ذلك، فهو اتفاق منفصل."], ["ما الذي يقرره الوكيل؟", "تعملون في بلدكم للشحنات التي قبلتموها. أما اختيار الناقلين والأسعار والتواصل مع العميل فتبقى لدى سند كارجو."]] },
    ],
    formH: "أخبرونا عن بلدكم", formP: "ما الموانئ والمعابر والجهات التي تعرفونها جيدًا؟",
  },
);

export const brokers: Both<Text> = both<Text>(
  {
    nav: "Customs brokers", short: "You are licensed to declare goods", title: "For customs brokers",
    h1: "A complete file, before the goods arrive",
    lead: "You know the law. What you often don’t get is a file that is complete, readable and in time. SendCargo checks the papers first, and only then asks you to declare.",
    blocks: [
      { is: "steps", h: "From file to release", scene: "file", list: [["You see what comes", "All shipments in the countries where you are licensed, with the day of arrival."], ["You check the file", "If something is missing, you ask for it on the same page. The question goes to whoever has the paper."], ["You declare", "In your own system, as you always do. You write the number and the date in the plan."], ["You report the release", "Or a question or an inspection. The truck, the warehouse and the customer see at once what that means for them."]] },
      { is: "points", h: "Why brokers like to work this way", img: "quay", list: [["Fewer calls", "The state of the declaration is on the page. Nobody has to call you to ask for it."], ["Questions stay with the file", "Each message about a shipment stands next to its papers, also a year later."], ["A record of everything", "Who sent which paper, and when, is kept and can’t be changed."], ["Only your countries", "You see what you are licensed for, and nothing else."]] },
      { is: "faq", list: [["Do I have to use another customs system?", "No. You declare in the system of your country, with your own software."], ["Who is responsible for the customs code?", "The details are agreed in the contract. In the platform you always have the last word before the declaration."], ["What do you check before we start?", "Your company, your licence for each country, your insurance and your bank account."]] },
    ],
    formH: "Tell us where you are licensed", formP: "We call you about the countries and the goods that you know best.",
  },
  {
    nav: "المخلّصون الجمركيون", short: "لديكم ترخيص لتقديم البيانات الجمركية", title: "للمخلّصين الجمركيين",
    h1: "ملف مكتمل قبل وصول البضاعة",
    lead: "أنتم تعرفون الأنظمة. وما لا يصلكم غالبًا هو ملف مكتمل وواضح وفي موعده. تراجع سند كارجو المستندات أولًا، ثم تطلب منكم تقديم البيان.",
    blocks: [
      { is: "steps", h: "من الملف إلى الفسح", scene: "file", list: [["ترون القادم", "جميع الشحنات في البلدان المرخّصين فيها مع يوم الوصول."], ["تراجعون الملف", "إن نقص شيء تطلبونه في الصفحة نفسها، ويصل السؤال إلى من لديه المستند."], ["تقدّمون البيان", "في نظامكم كالمعتاد، وتكتبون الرقم والتاريخ في الخطة."], ["تسجّلون الفسح", "أو سؤالًا أو معاينة. ويرى الناقل والمستودع والعميل فورًا أثر ذلك عليهم."]] },
      { is: "points", h: "لماذا يناسب ذلك المخلّصين", img: "quay", list: [["اتصالات أقل", "حالة البيان ظاهرة في الصفحة، فلا يحتاج أحد إلى الاتصال بكم للسؤال عنها."], ["الأسئلة مع الملف", "كل رسالة عن الشحنة إلى جانب مستنداتها، حتى بعد عام."], ["سجل لكل شيء", "من أرسل أي مستند ومتى، محفوظ ولا يمكن تغييره."], ["بلدانكم فقط", "ترون ما لديكم ترخيص له ولا شيء غيره."]] },
      { is: "faq", list: [["هل يجب استخدام نظام جمركي آخر؟", "لا. تقدّمون البيان في نظام بلدكم وببرنامجكم."], ["من المسؤول عن الرمز الجمركي؟", "تُحدد التفاصيل في العقد. وفي المنصة تبقى لكم الكلمة الأخيرة قبل تقديم البيان."], ["ما الذي تتحققون منه قبل البدء؟", "الشركة والترخيص في كل بلد والتأمين والحساب البنكي."]] },
    ],
    formH: "أخبرونا أين لديكم ترخيص", formP: "نتصل بكم بشأن البلدان والبضائع التي تعرفونها أكثر من غيرها.",
  },
);

export const partners: Both<Text> = both<Text>(
  {
    nav: "Partners", short: "You want to build the network with us", title: "Partnerships",
    h1: "A network is built by more than one company",
    lead: "SendCargo is building an open freight network between Europe and Saudi Arabia. We like to talk with organisations that want more trade on this route and can add something that we can’t do alone.",
    blocks: [
      { is: "points", h: "With whom we like to work", img: "harbor", list: [["Ports, airports and logistics zones", "You have the space and the connections. We bring goods and the companies that move them."], ["Chambers and trade organisations", "Your members want to export or import. We explain the route in plain words, in English and Arabic."], ["Industrial cities and manufacturers", "We plan the road from the factory to the buyer in Europe, for one company or for a whole area."], ["Banks and insurers", "Trade needs finance and cover. Good records of each shipment make both easier."], ["Technology companies", "The platform has an open connection. Let’s see what your system and ours can do for the same customer."], ["Organisations with a long view", "You believe in trade between Europe and the Kingdom, and want to help an open network grow."]] },
      { is: "steps", h: "How a partnership starts", scene: "grow", list: [["A first conversation", "Half an hour, online or in person. In English or Arabic."], ["One concrete question", "One route, one group of companies or one problem that we can solve together."], ["A small start", "We try it with real shipments and agree beforehand what makes it a success."], ["Make it larger", "When it works for the companies that use it, we make it part of the network."]] },
    ],
    formH: "Start a conversation", formP: "Tell us who you are and what you have in mind. A few lines are enough.",
  },
  {
    nav: "الشركاء", short: "تريدون بناء الشبكة معنا", title: "الشراكات",
    h1: "الشبكة تبنيها أكثر من شركة واحدة",
    lead: "تبني سند كارجو شبكة شحن مفتوحة بين أوروبا والسعودية. ويسعدنا الحديث مع الجهات التي تريد تجارة أكبر على هذا المسار ويمكنها أن تضيف ما لا نستطيع القيام به وحدنا.",
    blocks: [
      { is: "points", h: "مع من نود العمل", img: "harbor", list: [["الموانئ والمطارات والمناطق اللوجستية", "لديكم المساحة والربط، ونحن نأتي بالبضائع والشركات التي تنقلها."], ["الغرف التجارية ومنظمات التجارة", "يريد أعضاؤكم التصدير أو الاستيراد، ونحن نشرح المسار بكلمات بسيطة بالعربية والإنجليزية."], ["المدن الصناعية والمصنّعون", "نخطط للطريق من المصنع إلى المشتري في أوروبا، لشركة واحدة أو لمنطقة كاملة."], ["البنوك وشركات التأمين", "تحتاج التجارة إلى التمويل والتغطية، والسجلات الجيدة لكل شحنة تسهّل كليهما."], ["شركات التقنية", "للمنصة واجهة ربط مفتوحة. لنرَ ما يمكن لنظامكم ونظامنا تقديمه للعميل نفسه."], ["جهات ذات نظرة بعيدة", "تؤمنون بالتجارة بين أوروبا والمملكة وتريدون المساعدة في نمو شبكة مفتوحة."]] },
      { is: "steps", h: "كيف تبدأ الشراكة", scene: "grow", list: [["محادثة أولى", "نصف ساعة، عبر الإنترنت أو وجهًا لوجه، بالعربية أو الإنجليزية."], ["سؤال واحد محدد", "مسار واحد أو مجموعة شركات أو مشكلة يمكننا حلها معًا."], ["بداية صغيرة", "نجرّب بشحنات حقيقية ونتفق مسبقًا على معنى النجاح."], ["التوسع", "عندما ينجح ذلك للشركات التي تستخدمه، يصبح جزءًا من الشبكة."]] },
    ],
    formH: "لنبدأ الحديث", formP: "أخبرونا من أنتم وما تفكرون فيه. تكفي بضعة أسطر.",
  },
);
