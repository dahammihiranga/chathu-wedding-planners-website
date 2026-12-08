
import type { ChatLeadData } from "@/types/chat";

export function getOfflineReply(
  leadData: ChatLeadData,
): string {
  if (leadData.coupleName && leadData.contactNumber) {
    return `I'm temporarily unable to answer your latest question in detail. 🤍

However, you can review your wedding details and use the **Confirm & Send to Chathu** button.

Chathu can personally contact you to discuss your wedding plans.`;
  }

  return `I'm temporarily unable to answer your latest question in detail. 🤍

I'd still love to help you with your wedding plans.

You can explore our wedding planning packages using the buttons above, or contact Chathu directly using the WhatsApp button on our website for personalized assistance.`;
}
