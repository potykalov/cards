import type { ReactNode } from "react";
import type { CardData } from "../types";

interface CardProps extends CardData {
  children: ReactNode;
}

export function Card({ title, text, button, children }: CardProps) {
  return (
    <div className="card">
      {children}
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{text}</p>
        <a href="#" className="btn btn-outline-primary">
          {button.text}
        </a>
      </div>
    </div>
  );
}
