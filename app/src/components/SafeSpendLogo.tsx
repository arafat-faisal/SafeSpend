interface SafeSpendLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
}

const sizeClasses = {
  sm: { icon: "h-6 w-6", text: "text-base" },
  md: { icon: "h-7 w-7", text: "text-[19px]" },
  lg: { icon: "h-9 w-9", text: "text-[22px]" },
};

export function SafeSpendLogo({
  variant = "light",
  size = "md",
  showWordmark = true,
}: SafeSpendLogoProps) {
  const isDark = variant === "dark";
  const upperFill = isDark ? "#FFFFFF" : "#14532D";
  const lowerFill = isDark ? "#4ADE80" : "#16A34A";
  const { icon, text } = sizeClasses[size];

  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${icon} shrink-0`}
        aria-hidden="true"
      >
        <path
          d="M13.5 4H21C24.3137 4 27 6.68629 27 10V11.5H16.2L19.4 17H11C7.68629 17 5 14.3137 5 11V10C5 6.68629 7.68629 4 11 4H13.5Z"
          fill={upperFill}
        />
        <path
          d="M18.5 28H11C7.68629 28 5 25.3137 5 22V20.5H15.8L12.6 15H21C24.3137 15 27 17.6863 27 21V22C27 25.3137 24.3137 28 21 28H18.5Z"
          fill={lowerFill}
        />
      </svg>

      {showWordmark && (
        <span className={text}>
          <span
            className={
              isDark
                ? "font-extrabold tracking-[-0.03em] text-white"
                : "font-extrabold tracking-[-0.03em] text-emerald-950"
            }
          >
            Safe
          </span>
          <span
            className={
              isDark
                ? "font-bold tracking-[-0.03em] text-emerald-300"
                : "font-bold tracking-[-0.03em] text-emerald-700"
            }
          >
            Spend
          </span>
        </span>
      )}
    </span>
  );
}
