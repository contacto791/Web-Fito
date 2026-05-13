import { Logo } from "./Logo";

type Props = { title: string };

export function PageBanner({ title }: Props) {
  return (
    <section className="bg-brand-gradient text-white py-16 md:py-20 relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/5" />
      <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-white/5" />
      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center gap-4">
        <div className="bg-white/10 rounded-full p-3">
          <Logo variant="light" compact />
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">{title}</h1>
        <div className="h-1 w-24 bg-accent rounded-full" />
      </div>
    </section>
  );
}
