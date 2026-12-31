export function BrandLogo({ size = "md" }: { size?: "sm" | "md" }) {
  const dim = size === "sm" ? "h-8 w-8" : "h-8 w-8 sm:h-9 sm:w-9";
  return (
    <img
      src="/images/logo.png"
      alt="PrepareForWBCS logo"
      className={`${dim} shrink-0 rounded-xl object-cover shadow-sm`}
    />
  );
}
