import React from "react";
import { Link } from "react-router-dom";
import "./Button.css";

const Button = ({
  children,
  to,
  href,
  onClick,
  variant = "primary", // primary, secondary, on-green
  className = "",
  type = "button",
  style = {},
  ...props
}) => {
  const baseClass = `ds-btn ds-btn--${variant} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={baseClass} style={style} {...props}>
        <span>{children}</span>
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={baseClass} style={style} {...props}>
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={baseClass}
      style={style}
      {...props}
    >
      <span>{children}</span>
    </button>
  );
};

export default Button;
