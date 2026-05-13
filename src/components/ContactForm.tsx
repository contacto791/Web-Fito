import { useState, type FormEvent } from "react";

type Props = { compact?: boolean };

export function ContactForm({ compact = false }: Props) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  if (submitted) {
    return (
      <div className="rounded-xl bg-primary-light/10 border-2 border-primary-light p-6 text-center">
        <div className="text-4xl mb-2">✓</div>
        <p className="font-bold text-primary-dark">¡Mensaje enviado!</p>
        <p className="text-sm text-muted-foreground mt-1">Pronto nos pondremos en contacto.</p>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-lg border border-border bg-white px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input
        required
        placeholder="Nombre*"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className={inputCls}
      />
      <div className={`grid gap-3 ${compact ? "grid-cols-1" : "md:grid-cols-2"}`}>
        <input
          required
          type="email"
          placeholder="Email*"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className={inputCls}
        />
        <input
          required
          type="tel"
          placeholder="Teléfono*"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className={inputCls}
        />
      </div>
      <textarea
        required
        rows={4}
        placeholder="Déjenos saber sobre su problema escribiendo aquí..."
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className={inputCls}
      />
      <button
        type="submit"
        className="w-full bg-accent hover:bg-accent-hover text-accent-foreground font-bold py-3 rounded-full transition-colors shadow-md"
      >
        ✈ Enviar mensaje
      </button>
    </form>
  );
}
