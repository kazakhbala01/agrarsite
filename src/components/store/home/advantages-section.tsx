import { ADVANTAGES } from "@/lib/constants";
import { iconMap } from "@/lib/icon-map";

type AdvantagesSectionProps = {
  dictionary: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
};

export function AdvantagesSection({ dictionary }: AdvantagesSectionProps) {
  return (
    <section id="advantages" className="section-padding pt-0">
      <div className="container-shell space-y-10">
        <div className="max-w-3xl space-y-4">
          <span className="section-kicker">{dictionary.eyebrow}</span>
          <h2 className="section-title text-slate-950">{dictionary.title}</h2>
          <p className="section-lead">{dictionary.description}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {dictionary.items.map((item, index) => {
            const Icon = iconMap[ADVANTAGES[index]?.icon];

            return (
              <article key={item.title} className="card-surface px-6 py-6">
                <div className="flex h-full flex-col gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-100 text-accent-600">
                    {Icon ? <Icon className="h-5 w-5" /> : null}
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-heading text-2xl font-bold tracking-tight text-slate-950">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
