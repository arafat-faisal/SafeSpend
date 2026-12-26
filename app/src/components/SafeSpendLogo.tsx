interface SafeSpendLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
}

const sizeClasses = {
  sm: { icon: "h-7 w-7", text: "text-base" },
  md: { icon: "h-8 w-8", text: "text-lg" },
  lg: { icon: "h-10 w-10", text: "text-xl" },
};

export function SafeSpendLogo({
  variant = "light",
  size = "md",
  showWordmark = true,
}: SafeSpendLogoProps) {
  const isDark = variant === "dark";
  const strokeColor = isDark ? "#4ADE80" : "#14532D";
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
          d="M3 3H29V19.5L16 29.5L3 19.5V3Z"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinejoin="miter"
        />
        <path
          d="M8 7H24V10.5H12V14H24V17.5H8V7Z"
          fill={upperFill}
        />
        <path
          d="M24 19.2V21L16 26L8 21V19.2H12.2L16 21.6L19.8 19.2H24Z"
          fill={lowerFill}
        />
      </svg>

      {showWordmark && (
        <span className={text}>
          <span
            className={
              isDark
                ? "font-extrabold tracking-tight text-white"
                : "font-extrabold tracking-tight text-emerald-950"
            }
          >
            Safe
          </span>
          <span
            className={
              isDark
                ? "font-semibold tracking-tight text-emerald-300"
                : "font-semibold tracking-tight text-emerald-700"
            }
          >
            Spend
          </span>
        </span>
      )}
    </span>
  );
}
