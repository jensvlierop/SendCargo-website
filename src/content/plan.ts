/** The six steps of a shipment, and who does what in each. The names of the steps and parties are the ones that the platform uses. */
import { both } from "../lib/lang";
export const PARTIES = ["customer", "carrier", "warehouse", "agent", "broker", "sendcargo"] as const;
export type Party = (typeof PARTIES)[number];
type Step = { name: string; does: Partial<Record<Party, string>> };

export const plan = both<{ label: string; parties: Record<Party, string>; steps: Step[] }>(
  {
    label: "Who does what in the six steps of a shipment",
    parties: { customer: "Customer", carrier: "Carrier", warehouse: "Warehouse", agent: "Agent", broker: "Customs broker", sendcargo: "SendCargo" },
    steps: [
      { name: "Booking", does: { customer: "Chooses a price", carrier: "Accepts the job", sendcargo: "Approves the booking" } },
      { name: "Preparation", does: { customer: "Sends the papers", carrier: "Collects the goods", warehouse: "Counts and stores", sendcargo: "Checks the papers" } },
      { name: "Main transport", does: { carrier: "Reports each departure and arrival", agent: "Follows up on the spot", sendcargo: "Watches for delays" } },
      { name: "Customs", does: { agent: "Adds local papers", broker: "Declares the goods", sendcargo: "Follows the release" } },
      { name: "Delivery", does: { customer: "Receives the goods", carrier: "Brings the goods", warehouse: "Hands over" } },
      { name: "Completion", does: { customer: "Gets one invoice", carrier: "Sends the bill", sendcargo: "Closes the shipment" } },
    ],
  },
  {
    label: "مهام كل طرف في الخطوات الست للشحنة",
    parties: { customer: "العميل", carrier: "الناقل", warehouse: "المستودع", agent: "الوكيل", broker: "المخلّص الجمركي", sendcargo: "سند كارجو" },
    steps: [
      { name: "الحجز", does: { customer: "يختار السعر", carrier: "يقبل المهمة", sendcargo: "تعتمد الحجز" } },
      { name: "التجهيز", does: { customer: "يرسل المستندات", carrier: "يستلم البضاعة", warehouse: "يعدّ ويخزّن", sendcargo: "تراجع المستندات" } },
      { name: "النقل الرئيسي", does: { carrier: "يسجّل كل مغادرة ووصول", agent: "يتابع في الموقع", sendcargo: "تراقب التأخير" } },
      { name: "الجمارك", does: { agent: "يضيف المستندات المحلية", broker: "يقدّم البيان الجمركي", sendcargo: "تتابع الفسح" } },
      { name: "التسليم", does: { customer: "يستلم البضاعة", carrier: "يوصل البضاعة", warehouse: "يسلّم البضاعة" } },
      { name: "الإنهاء", does: { customer: "يتلقى فاتورة واحدة", carrier: "يرسل فاتورته", sendcargo: "تغلق الشحنة" } },
    ],
  },
);
