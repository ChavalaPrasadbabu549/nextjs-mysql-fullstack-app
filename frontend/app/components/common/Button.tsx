import { ButtonProps } from "@/types";

export default function Button({ label, onClick, disabled, type, startIcon, endIcon, buttonClass }: ButtonProps) {
    return (
        <>
            <button
                type={type}
                onClick={onClick}
                disabled={disabled}
                className={buttonClass}
            >
                {startIcon}
                {label}
                {endIcon}
            </button>
        </>
    )
}