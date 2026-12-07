import React from "react";
import "./Card.css";

const Card = ({ children, className = "", style = {}, ...props }) => {
  return (
    <div className={`ds-card ${className}`.trim()} style={style} {...props}>
      {children}
    </div>
  );
};

export default Card;
