import { both } from "../lib/lang";

export const common = both(
  {
    name: "SendCargo",
    skip: "Go to the content",
    menu: "Menu",
    nav: { ship: "Ship with us", network: "Join the network", platform: "The platform", "saudi-arabia": "Saudi Arabia", about: "About" },
    groups: { customers: "For customers", services: "Services", members: "For companies in logistics" },
    industries: "Industries", allCustomers: "How shipping works", allMembers: "How the network works", next: "Read on", faq: "Questions and answers", close: "Close",
    picture: "The photos show the work in general, not our own ships, trucks or buildings.",
    photos: "Who made the photos",
    quote: "Request a quote",
    join: "Join as a carrier",
    contact: "Contact",
    privacy: "Privacy notice",
    otherLang: "العربية",
    otherLangLabel: "عرض هذه الصفحة بالعربية",
    footLine: "Freight between Europe and Saudi Arabia, in one open network.",
    rights: "All rights reserved.",
    sample: "This picture shows sample data. The companies, prices and dates are invented.",
    sources: "Sources",
    notFound: { title: "This page does not exist", text: "The address may be old or have a typing mistake.", home: "Go to the home page" },
    description: "SendCargo is a freight forwarder with its own platform. It joins sea, road, air, storage and customs between Europe and Saudi Arabia in one plan.",
  },
  {
    name: "سند كارجو",
    skip: "الانتقال إلى المحتوى",
    menu: "القائمة",
    nav: { ship: "الشحن معنا", network: "الانضمام إلى الشبكة", platform: "المنصة", "saudi-arabia": "السعودية", about: "من نحن" },
    groups: { customers: "للعملاء", services: "الخدمات", members: "لشركات القطاع اللوجستي" },
    industries: "القطاعات", allCustomers: "كيف يتم الشحن", allMembers: "كيف تعمل الشبكة", next: "تابعوا القراءة", faq: "أسئلة وأجوبة", close: "إغلاق",
    picture: "تُظهر الصور هذا العمل بوجه عام، لا سفننا أو شاحناتنا أو مبانينا.",
    photos: "مصدر الصور",
    quote: "طلب عرض سعر",
    join: "الانضمام كناقل",
    contact: "التواصل",
    privacy: "إشعار الخصوصية",
    otherLang: "English",
    otherLangLabel: "Show this page in English",
    footLine: "الشحن بين أوروبا والسعودية في شبكة واحدة مفتوحة.",
    rights: "جميع الحقوق محفوظة.",
    sample: "تعرض هذه الصورة بيانات تجريبية. الشركات والأسعار والتواريخ غير حقيقية.",
    sources: "المصادر",
    notFound: { title: "هذه الصفحة غير موجودة", text: "قد يكون العنوان قديمًا أو فيه خطأ في الكتابة.", home: "الانتقال إلى الصفحة الرئيسية" },
    description: "سند كارجو شركة شحن دولي لها منصتها الخاصة، تجمع النقل البحري والبري والجوي والتخزين والتخليص الجمركي بين أوروبا والسعودية في خطة واحدة.",
  },
);

export const places = both(
  { rotterdam: "Rotterdam", jeddah: "Jeddah", riyadh: "Riyadh", milan: "Milan", genoa: "Genoa", dammam: "Dammam", frankfurt: "Frankfurt", antwerp: "Antwerp", jubail: "Jubail", munich: "Munich" },
  { rotterdam: "روتردام", jeddah: "جدة", riyadh: "الرياض", milan: "ميلانو", genoa: "جنوة", dammam: "الدمام", frankfurt: "فرانكفورت", antwerp: "أنتويرب", jubail: "الجبيل", munich: "ميونخ" },
);
/** The code of each place: the last three letters of its UN/LOCODE, the list that ports and customs use. Always show the name with it. */
export const codes = { rotterdam: "RTM", jeddah: "JED", riyadh: "RUH", milan: "MIL", genoa: "GOA", dammam: "DMM", frankfurt: "FRA", antwerp: "ANR", jubail: "JUB", munich: "MUC" } as const;
export type Place = keyof typeof codes;
export const modes = both({ sea: "Sea", road: "Road", air: "Air" }, { sea: "بحري", road: "بري", air: "جوي" });
/** The country of each place, for the list under a field. */
export const place = { rotterdam: "nl", jeddah: "sa", riyadh: "sa", milan: "it", genoa: "it", dammam: "sa", frankfurt: "de", antwerp: "be", jubail: "sa", munich: "de" } as const;
export const countries = both({ nl: "Netherlands", sa: "Saudi Arabia", it: "Italy", de: "Germany", be: "Belgium" }, { nl: "هولندا", sa: "السعودية", it: "إيطاليا", de: "ألمانيا", be: "بلجيكا" });
