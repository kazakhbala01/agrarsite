type FAQSectionProps = {
  dictionary: {
    eyebrow: string;
    title: string;
    description: string;
    footer: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
};

export function FAQSection({ dictionary }: FAQSectionProps) {
  return (
    <section id="faq" className="section-padding pt-0">
      <div className="container-shell grid gap-8 lg:grid-cols-[0.85fr,1.15fr]">
        <div className="space-y-4">
          <span className="section-kicker">{dictionary.eyebrow}</span>
          <h2 className="section-title text-slate-950">{dictionary.title}</h2>
          <p className="section-lead">{dictionary.description}</p>
          <p className="text-sm leading-7 text-slate-500">{dictionary.footer}</p>
        </div>

        <div className="space-y-4">
          {dictionary.items.map((item) => (
            <details
              key={item.question}
              className="card-surface group px-6 py-5 open:bg-slate-950 open:text-white"
            >
              <summary className="cursor-pointer list-none font-heading text-xl font-bold tracking-tight">
                {item.question}
              </summary>
              <p className="mt-4 text-sm leading-7 text-slate-500 group-open:text-white/80">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
