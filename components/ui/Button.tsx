import Link from "next/link";

type Props = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "outlineLight";
  size?: "xs" | "sm" | "md";
  type?: "button" | "submit";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
};

const styles = {
  primary: "bg-[#FD741E] text-white hover:bg-[#E85E0C]",
  secondary: "bg-brand text-white hover:bg-brand-dark",
  outline: "border border-brand text-brand hover:bg-brand hover:text-white",
  outlineLight: "border border-white/70 text-white hover:bg-white hover:text-navy",
};

const sizes = {
  xs: "h-7 px-3 text-[12px] sm:h-8 sm:px-4 sm:text-[13px]",
  sm: "h-8 px-4 text-[13px]",
  md: "h-11 px-5 text-[15px]",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  type = "button",
  className = "",
  onClick,
  disabled,
}: Props) {
  const cls = `inline-flex items-center justify-center rounded-full font-semibold no-underline transition-colors ${sizes[size]} ${styles[variant]} ${className} ${
    disabled ? "pointer-events-none opacity-60" : ""
  }`;

  if (href) {
    return (
      <Link href={href} className={cls} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
