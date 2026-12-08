
import type { ChatLeadData } from "@/types/chat";

export function getQuickReply(
  message: string,
  leadData: ChatLeadData,
  isNewConversation: boolean,
): string | null {
  const normalized = message
    .toLowerCase()
    .trim()
    .replace(/[’‘]/g, "'")
    .replace(/[.!?]+$/g, "")
    .replace(/\s+/g, " ");

  const greetings = [
    "hi",
    "hello",
    "hey",
    "good morning",
    "good afternoon",
    "good evening",
  ];

  if (greetings.includes(normalized)) {
    return isNewConversation
      ? "Hello! 💍 Congratulations on your upcoming wedding. I'm Chathu Concierge. How can I help you?"
      : "Hello again! 🤍 How can I help you?";
  }

  const packageQuestions = [
    "packages",
    "wedding packages",
    "what are your packages",
    "what packages do you offer",
    "what services do you offer",
    "i'd like to know about your wedding planning packages",
  ];

  if (packageQuestions.includes(normalized)) {
    return `We offer four wedding planning services. 🤍

- **Full Wedding Planning** — Complete planning from beginning to end.
- **Partial Wedding Planning** — Professional support for your remaining planning requirements.
- **Wedding Day Coordination** — Managing your wedding day so you can relax and enjoy it.
- **Wedding Agenda Making** — Preparing a detailed wedding day timeline.

${
  leadData.service
    ? "Would you like to know more about any of these services?"
    : "Which service are you interested in?"
}`;
  }

  const pricingQuestions = [
    "price",
    "prices",
    "pricing",
    "price details",
    "package prices",
    "i need price details",
    "hi i need price details",
    "how much",
    "how much are your packages",
    "can i know your prices",
    "can i get your price list",
    "can you send me your price guide",
    "price guide",
    "price list",
    "can you explain your pricing and how quotations work",
  ];

  if (pricingQuestions.includes(normalized)) {
    const nextQuestion = !leadData.weddingDate
      ? "May I know your wedding date?"
      : !leadData.service
        ? "Which wedding planning service are you interested in?"
        : "Would you like to arrange a personal consultation with Chathu?";

    return `${
      isNewConversation
        ? "Congratulations on your upcoming wedding! 💍\n\n"
        : ""
    }We offer a range of wedding planning packages designed to make your special day seamless, memorable and stress-free.

Chathu would be delighted to discuss your requirements personally and guide you through our packages and pricing.

${nextQuestion}`;
  }

  const consultationQuestions = [
    "consultation",
    "book a consultation",
    "i would like to book a consultation",
    "i want to book a consultation",
    "can i book a consultation",
  ];

  if (consultationQuestions.includes(normalized)) {
    const nextQuestion = !leadData.coupleName
      ? "May I know your names?"
      : !leadData.weddingDate
        ? "May I know your wedding date?"
        : !leadData.contactNumber
          ? "May I have your contact number so Chathu can personally get in touch?"
          : "You can review your wedding details and use the confirmation button to send them to Chathu.";

    return `Of course! 🤍 All our wedding consultations are personally conducted by Chathu.

${nextQuestion}`;
  }

  const weddingIdeaQuestions = [
    "wedding ideas",
    "wedding planning ideas",
    "can you give me wedding planning ideas and suggestions",
  ];

  if (weddingIdeaQuestions.includes(normalized)) {
    return `I'd love to help you plan your dream wedding! 🤍

Here are a few things to consider when getting started:

- Choose your wedding theme and colour palette.
- Prepare your wedding budget and guest list.
- Select your venue and trusted vendors.
- Create a well-organized wedding day agenda.
- Plan special moments such as your first look and entrance.

Which area would you like help with?`;
  }

  return null;
}
