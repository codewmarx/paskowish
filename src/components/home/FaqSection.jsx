import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    value: "account",
    question: "Do I need an account to create a wish?",
    answer:
      "No. PaskoWish works without login. You can directly create a wish, pin it on the wall, and share the link.",
  },
  {
    value: "secret-open",
    question: "Difference between Secret and Open wishes?",
    answer:
      "Secret hides your real name behind a codename. Your name is never asked for or stored. Open puts your name on the wish. Either way it goes on the public wall, and the expanded wish card has a copy-link share icon. One caution: don't put your real name inside the message if you want to stay secret.",
  },
  {
    value: "visibility",
    question: "Is my wish public? Who can see it?",
    answer:
      "Yes. Every wish appears on the public wall and at its link. Secret hides who sent it, not the wish itself, so anyone who opens the link or finds the name on the wall can read it.",
  },
  {
    value: "wishlist",
    question: "Can I add a wishlist to my wish?",
    answer:
      'Yes, you can add one gift idea with an optional price in pesos (digits only, e.g. "500").',
  },
  {
    value: "edit-delete",
    question: "Can I edit or delete my wish after posting?",
    answer:
      "Since there are no accounts, wishes can't be edited or deleted after posting, so double-check the recipient name, message, and wishlist before you pin it.",
  },
  {
    value: "opening",
    question: "How does my recipient open my wish?",
    answer:
      "Send them the wish link, or they can find it on the wall by searching their name. The wall card shows a short preview; click or tap it to open the full message, wishlist, and song.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="w-full bg-[#141414] text-[#E9EBDB]">
      <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl text-center lg:text-left">
          <h2 className="font-display mt-3 text-center text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] lg:text-left">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-center leading-relaxed font-medium text-[#A6AA94] lg:text-left">
            Quick answers before you pin your first wish.
          </p>
        </div>

        <Accordion defaultValue={["account"]} className="mt-10 w-full">
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.value}
              value={faq.value}
              className="border-[#E9EBDB]/15"
            >
              <AccordionTrigger className="py-5 text-base font-bold text-[#E9EBDB] hover:no-underline **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-[#E9EBDB]">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[15px] leading-relaxed text-[#A6AA94]">
                <p className="max-w-3xl">{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
