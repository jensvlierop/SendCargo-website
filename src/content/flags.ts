/** The signal flags. Ships use them all over the world, and each one has a fixed meaning in the International Code of Signals. We keep to it.
    One rule: a flag that stands alone always means the message of its step, the same on every page. The nine letters together only spell our name (components/Sign.astro).
    Never use a flag as decoration, and never give one a second meaning. */
import { both } from "../lib/lang";
/** In the order of the six steps in plan.ts: booking, preparation, main transport, customs, delivery, completion. */
export const STEP_FLAGS = ["K", "P", "H", "Q", "M", "C"] as const;
export type StepFlag = (typeof STEP_FLAGS)[number];
export const flags = both<{ h: string; p: string; says: string; list: Record<StepFlag, { says: string; so: string }>; sign: string }>(
  {
    h: "Six flags, one for each step",
    p: "Ships all over the world talk with the same flags, and each flag has one fixed meaning. Six of them stand for the six steps of a shipment. You will see them again on the other pages, always with the same meaning.",
    says: "The flag says",
    list: {
      K: { says: "I wish to communicate with you", so: "You tell us what has to go where, and choose a price." },
      P: { says: "Everybody on board, we are about to leave", so: "The goods are packed and the papers are checked." },
      H: { says: "I have a pilot on board", so: "Carriers do the journey, and we watch the way." },
      Q: { says: "I ask permission to enter", so: "The customs broker declares the goods." },
      M: { says: "My ship has stopped", so: "The goods stand at the door." },
      C: { says: "Yes", so: "Everything has arrived, and you get one invoice." },
    },
    sign: "The nine signal flags that spell SENDCARGO",
  },
  {
    h: "ستة أعلام، علم لكل خطوة",
    p: "تتخاطب السفن في أنحاء العالم بالأعلام نفسها، ولكل علم معنى واحد ثابت. تمثل ستة منها الخطوات الست للشحنة، وسترونها في الصفحات الأخرى بالمعنى نفسه دائمًا.",
    says: "يقول العلم",
    list: {
      K: { says: "أرغب في التواصل معكم", so: "تخبروننا بما يجب نقله وإلى أين، وتختارون السعر." },
      P: { says: "الجميع على متن السفينة، سنغادر قريبًا", so: "البضاعة مغلفة والمستندات مراجعة." },
      H: { says: "المرشد على متن سفينتي", so: "ينفذ الناقلون الرحلة، ونتابع نحن الطريق." },
      Q: { says: "أطلب الإذن بالدخول", so: "يقدّم المخلّص الجمركي البيان عن البضاعة." },
      M: { says: "توقفت سفينتي", so: "البضاعة عند الباب." },
      C: { says: "نعم", so: "وصل كل شيء، وتتلقون فاتورة واحدة." },
    },
    sign: "أعلام الإشارة التسعة التي تكوّن كلمة SENDCARGO",
  },
);
