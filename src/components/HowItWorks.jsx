import { Lock, PenLine, Share2 } from "lucide-react";
import { brutalBorder, brutalShadow } from "@/lib/brutalStyles";

export default function HowItWorks() {
  const steps = [
    {
      icon: PenLine,
      title: "Write a wish",
      text: "Add a message and an optional wishlist for someone you love.",
      bg: "bg-[#E63946] text-white",
    },
    {
      icon: Lock,
      title: "Seal it or sign it",
      text: "Stay secret behind a codename, or sign your name loud and proud.",
      bg: "bg-[#FFC300]",
    },
    {
      icon: Share2,
      title: "Share the link",
      text: "Send it on Messenger or IG or let them find it on the wall.",
      bg: "bg-[#1D7874] text-white",
    },
  ];

  return (
    <section className="border-t-2 border-[#141414]">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
          How It Works
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className={`rounded-lg bg-white p-6 ${brutalBorder} ${brutalShadow}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`grid size-11 place-items-center rounded-lg ${step.bg} ${brutalBorder} ${brutalShadow}`}
                >
                  <step.icon className="size-5" />
                </span>
                <span className="text-4xl font-black text-[#141414]/30">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-black">{step.title}</h3>
              <p className="mt-2 leading-relaxed font-medium text-[#141414]/75">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
