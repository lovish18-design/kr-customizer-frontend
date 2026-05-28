import Link from "next/link";

export default function Button({ href, children, variant = "primary", className = "", type }) {
  const styles = {
    primary: "bg-butter text-ink hover:-translate-y-0.5 hover:bg-[#ffe046]",
    dark: "bg-ink text-white hover:-translate-y-0.5 hover:bg-black",
    outline: "border border-ink/15 bg-white text-ink hover:-translate-y-0.5 hover:border-ink/40"
  };

  const classes = `inline-flex min-h-11 items-center justify-center rounded-md px-5 text-sm font-semibold transition duration-200 ${styles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type || "button"} className={classes}>
      {children}
    </button>
  );
}
