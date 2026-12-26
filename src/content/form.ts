import { both } from "../lib/lang";
export const form = both(
  {
    from: "From", fromHint: "City or port", to: "To", goods: "What are you sending?", goodsHint: "The goods, and the weight or number of pallets if you know it", date: "Ready to leave on", optional: "optional",
    company: "Company", country: "Country", kind: "What does your company do?", kinds: { road: "Road transport", sea: "Sea transport", air: "Air transport", warehouse: "Warehouse", agent: "Agent", broker: "Customs broker" }, routes: "Where do you work?", routesHint: "Countries or routes, such as Jeddah to Riyadh",
    name: "Your name", reach: "Email or phone", reachHint: "A phone number with country code",
    subject: "What is it about?", subjects: { ship: "Sending goods", join: "Joining the network", partnership: "Partnerships", press: "Press" }, message: "Your message",
    send: { quote: "Request a quote", join: "Join the network", contact: "Send your message" },
    privacy: "We use your details only to answer you.", privacyLink: "Read the privacy notice",
    missing: "Fill in this field.", missingKind: "Choose at least one.", badReach: "Fill in an email address, or a phone number with country code.",
    sending: "Sending", sent: "Thank you. We received it.", sentText: "Someone from SendCargo will contact you.", failed: "It was not sent. Your answers are still here, so you can try again.",
    whatsapp: "Send by WhatsApp", email: "Send by email", compose: "Your message is ready. Choose how to send it.",
    preview: "Nothing was sent. This website is a preview and is not connected to an inbox yet.",
  },
  {
    from: "من", fromHint: "المدينة أو الميناء", to: "إلى", goods: "ما الذي تريدون شحنه؟", goodsHint: "البضاعة، والوزن أو عدد المنصات إن كان معروفًا", date: "تاريخ جاهزية البضاعة", optional: "اختياري",
    company: "الشركة", country: "البلد", kind: "ما نشاط شركتكم؟", kinds: { road: "نقل بري", sea: "نقل بحري", air: "نقل جوي", warehouse: "مستودع", agent: "وكيل", broker: "مخلّص جمركي" }, routes: "أين تعملون؟", routesHint: "البلدان أو المسارات، مثل جدة إلى الرياض",
    name: "الاسم", reach: "البريد الإلكتروني أو الهاتف", reachHint: "رقم الهاتف مع رمز الدولة",
    subject: "ما الموضوع؟", subjects: { ship: "شحن بضائع", join: "الانضمام إلى الشبكة", partnership: "الشراكات", press: "الإعلام" }, message: "الرسالة",
    send: { quote: "طلب عرض سعر", join: "الانضمام إلى الشبكة", contact: "إرسال الرسالة" },
    privacy: "نستخدم بياناتكم للرد عليكم فقط.", privacyLink: "قراءة إشعار الخصوصية",
    missing: "يرجى تعبئة هذا الحقل.", missingKind: "يرجى اختيار نشاط واحد على الأقل.", badReach: "يرجى كتابة بريد إلكتروني، أو رقم هاتف مع رمز الدولة.",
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
