import type { ButtonProps } from "../../../shared/interfaces/Button";
import styles from "./button.module.scss";

export const Button = ({ children, onClick, className, type = "button" }: ButtonProps) => {
  return (
    <div className={styles.button + (className ? ` ${className}` : "")}>
      <button onClick={onClick} type={type}>{children}</button>
    </div>
  );
};

