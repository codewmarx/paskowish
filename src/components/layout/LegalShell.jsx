import SubpageShell from "@/components/layout/SubpageShell";
import HomeLink from "@/components/layout/HomeLink";

// Shared dark-olive shell for the plain-language legal pages.
export default function LegalShell({ title, updated, intro, sections }) {
  return (
    <SubpageShell width="max-w-2xl" className="pt-4 pb-14 sm:pt-6 sm:pb-16">
      <HomeLink className="w-fit" />

      <h1 className="font-display mt-8 text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] text-[#E9EBDB]">
        {title}
      </h1>
      <p className="mt-3 text-sm font-medium text-[#A6AA94]">
        Last updated: {updated}
      </p>
      <p className="mt-5 leading-relaxed font-medium text-[#D8DCC4]">{intro}</p>

      <div className="mt-10 space-y-9">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-xl font-extrabold tracking-[-0.02em] text-[#E9EBDB]">
              {section.heading}
            </h2>
            {section.paragraphs?.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="mt-3 leading-relaxed font-medium text-[#A6AA94]"
              >
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed font-medium text-[#A6AA94]">
                {section.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 32)}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <p className="mt-12 border-t border-[#E9EBDB]/10 pt-6 text-sm leading-relaxed font-medium text-[#A6AA94]">
        Questions? Email us at{" "}
        <a
          href="mailto:garado602@gmail.com"
          className="font-semibold text-[#E9EBDB] underline-offset-4 hover:underline"
        >
          garado602@gmail.com
        </a>
        .
      </p>
    </SubpageShell>
  );
}
