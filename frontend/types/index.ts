/* === variant types === */
export type Variant = 'primary' | 'secondary' | 'tertiary' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'button'

/* === navlink props === */
export interface NavLinkProps {
    href: string
    label: string
    icon?: React.ReactNode
}

/* === button props === */
export interface ButtonProps {
    label: string
    onClick: () => void
    disabled?: boolean
    type?: 'button' | 'submit' | 'reset'
    startIcon?: React.ReactNode
    endIcon?: React.ReactNode
    variant?: Variant
    buttonClass?: string
}

/* === auth context === */
export interface AuthContextType {
    isAuthenticated: boolean;
    login: () => void;
    logout: () => void;
    loading: boolean;
}



