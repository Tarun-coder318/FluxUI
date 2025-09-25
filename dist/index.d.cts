import React, { CSSProperties } from 'react';

interface ButtonProps {
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "danger" | "success";
    size?: "sm" | "md" | "lg";
    className?: string;
    style?: CSSProperties;
    onClick?: () => void;
    disabled?: boolean;
    loading?: boolean;
}
declare const Button: React.FC<ButtonProps>;

interface ToggleButtonProps {
    variant?: "switch" | "favorite" | "like" | "checkbox" | "icon";
    size?: "sm" | "md" | "lg";
    className?: string;
    style?: CSSProperties;
    disabled?: boolean;
    active?: boolean;
    defaultActive?: boolean;
    onChange?: (active: boolean) => void;
    activeLabel?: string;
    inactiveLabel?: string;
    activeIcon?: React.ReactNode;
    inactiveIcon?: React.ReactNode;
    animation?: "flip" | "scale" | "bounce" | "fade" | "slide" | "none";
}
declare const ToggleButton: React.FC<ToggleButtonProps>;

export { Button, type ButtonProps, ToggleButton, type ToggleButtonProps };
