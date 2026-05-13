type Props = { variant?: "light" | "dark" };

export function CertificationBadges({ variant = "light" }: Props) {
  const text = variant === "light" ? "text-white" : "text-primary-dark";
  return (
    <div className={`flex flex-wrap items-center justify-center gap-6 ${text}`}>
      <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border-2 border-white/30">
        <div className="bg-accent text-white font-black text-xl px-2 py-1 rounded">N</div>
        <div className="text-xs leading-tight font-bold">
          NATE
          <br />
          CERTIFIED
        </div>
      </div>
      <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border-2 border-white/30">
        <div className="bg-primary-light text-white font-black text-xl px-2 py-1 rounded">EPA</div>
        <div className="text-xs leading-tight font-bold">
          ENVIRONMENTAL
          <br />
          PROTECTION
        </div>
      </div>
      <div className="flex items-center gap-2 bg-accent rounded-full px-4 py-2 text-white">
        <div className="text-2xl">✓</div>
        <div className="text-xs leading-tight font-bold">
          100%
          <br />
          GUARANTEE
        </div>
      </div>
    </div>
  );
}
