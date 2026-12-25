import { Link } from "react-router-dom";
import styles from "./Button.module.css";

const variants = {
  primary: styles.primary,
  secondary: styles.secondary,
  outline: styles.outline,
  accent: styles.accent,
  ghost: styles.ghost,
};

const sizes = {
  sm: styles.small,
  md: styles.medium,
  lg: styles.large,
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  href,
  className = "",
  type = "button",
  onClick,
  ...props
}) {
  const classes = `${styles.button} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
}
