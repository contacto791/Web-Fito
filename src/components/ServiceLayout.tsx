import { PageBanner } from "@/components/PageBanner";
import { ServicesSidebar } from "@/components/ServicesSidebar";
import { ContactForm } from "@/components/ContactForm";

type Section = { heading: string; paragraphs: string[]; image?: string };

type Props = {
  path: string;
  title: string;
  sections: [Section, Section];
};

export function ServiceLayout({ path, title, sections }: Props) {
  return (
    <>
      <PageBanner title={title} />
      <section className="container mx-auto px-4 py-12 md:py-16 grid lg:grid-cols-[1.5fr_1fr] gap-10">
        <div className="space-y-10">
          {sections.map((s, i) => (
            <div key={i}>
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary-dark">
                {s.heading}
              </h2>
              <div className="h-1 w-20 bg-accent rounded-full mt-2 mb-5" />
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                {s.paragraphs.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>
              {i === 0 && s.image && (
                <img
                  src={s.image}
                  alt={s.heading}
                  className="mt-6 w-full rounded-2xl shadow-lg aspect-[16/9] object-cover"
                />
              )}
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <ServicesSidebar activePath={path} />
          <div className="bg-secondary rounded-2xl p-6 shadow-md">
            <h3 className="text-xl font-extrabold text-primary-dark mb-1">Contáctanos</h3>
            <div className="h-1 w-16 bg-accent rounded-full mb-5" />
            <ContactForm compact />
          </div>
        </div>
      </section>
    </>
  );
}
