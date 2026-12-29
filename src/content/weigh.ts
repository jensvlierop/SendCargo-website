/** The texts of the part on the page about air freight that counts what a box weighs for the airline. */
import { both } from "../lib/lang";
export const weigh = both(
  {
    title: "What do your boxes count as?", p: "Set the size and the weight. The longer line is what you pay for.",
    count: "Number of boxes", l: "Length", w: "Width", h: "Height", kilos: "Weight of one box", cm: "cm", kg: "kg", less: "Less", more: "More",
    scale: "On the scale", size: "By size", steps: "The price per kilo usually goes down at these weights", below: "Under 45 kg", from: "From {n} kg",
    bySize: "The size decides: {n} kg. Pack more tightly, and you pay less.", byWeight: "The weight decides: {n} kg. A smaller box makes no difference.",
    ask: "Ask a price for these boxes", text: "{count} × box of {l} × {w} × {h} cm, {kilos} kg each. By air.",
  },
  {
    title: "كم يُحتسب وزن صناديقكم؟", p: "حددوا المقاس والوزن. الخط الأطول هو ما تدفعون مقابله.",
    count: "عدد الصناديق", l: "الطول", w: "العرض", h: "الارتفاع", kilos: "وزن الصندوق الواحد", cm: "سم", kg: "كغ", less: "أقل", more: "أكثر",
    scale: "على الميزان", size: "حسب الحجم", steps: "ينخفض سعر الكيلوغرام عادة عند هذه الأوزان", below: "أقل من 45 كغ", from: "من {n} كغ",
    bySize: "الحجم هو الذي يحدد: {n} كغ. كلما كانت التعبئة أضيق قلّت التكلفة.", byWeight: "الوزن هو الذي يحدد: {n} كغ. تصغير الصندوق لا يغيّر شيئًا.",
    ask: "طلب سعر لهذه الصناديق", text: "{count} × صندوق {l} × {w} × {h} سم، وزن كل منها {kilos} كغ. شحن جوي.",
  },
);
