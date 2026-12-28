import styles from "./Button.module.css"

interface ButtonProps {
    children: React.ReactNode;
    onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
    type?: "primary" | "back" | "position";
}

export const Button = ({children, onClick, type}: ButtonProps) => {
    return (
        <button className={`${styles.btn} ${styles[type || "primary"]}`} onClick={onClick}>
            {children}
        </button>
    );
}