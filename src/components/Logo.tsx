import logoImage from "@/assets/logo.png";

type Props = { variant?: "dark" | "light"; compact?: boolean };

export function Logo({ variant = "dark" }: Props) {
  return (
    <div className="flex items-center" data-variant={variant}>
      <img
        src={logoImage}
        alt="Ross Service"
        className="h-32 md:h-44 w-auto shrink-0 object-contain"
      />
    </div>
  );
}
