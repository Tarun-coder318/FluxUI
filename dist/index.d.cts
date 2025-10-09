import React, { CSSProperties, SVGProps } from 'react';

interface ButtonProps {
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "danger" | "success" | null;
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
    showLabel?: boolean;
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

type Palette$1 = {
    background: string;
    text: string;
    border: string;
    primary: string;
    primaryContrast: string;
    inputBg: string;
    inputText: string;
    inputBorder: string;
    shadow: string;
    insetShadow?: string;
    glass?: {
        bg: string;
        border: string;
        backdropFilter?: string;
    } | null;
};
declare const defaultPalettes$1: Record<string, Palette$1>;

interface NavBarProps {
    logo?: React.ReactNode;
    variant?: keyof typeof defaultPalettes$1;
    links?: {
        label: string;
        href: string;
    }[];
    sticky?: boolean;
    search?: boolean;
    searchPlaceholder?: string;
    searchButton?: boolean;
    onSearch?: (value: string) => void;
    style?: CSSProperties;
    logoStyle?: CSSProperties;
    linksContainerStyle?: CSSProperties;
    IndividuallinksStyle?: CSSProperties;
    searchstyle?: CSSProperties;
    searchInputStyle?: CSSProperties;
    serachButtonStyle?: CSSProperties;
    className?: string;
    logoClassname?: string;
    linksContainerClassname?: string;
    IndividuallinksClassname?: string;
    searchClassname?: string;
    trigger?: "live" | "manual";
    profileIcon?: React.ReactNode;
    profileStyle?: CSSProperties;
    profileOnClick?: () => void;
    children?: React.ReactNode;
}
declare const Navbar: React.FC<NavBarProps>;

type Palette = {
    cardBg?: string;
    cardHoverBg?: string;
    titleColor?: string;
    descriptionColor?: string;
    buttonBg?: string;
    buttonHoverBg?: string;
    buttonTextColor?: string;
    gradientBg?: string;
    cardTransform?: string;
    cardTransition?: string;
    shadowHover?: string;
    imageTransform?: string;
    imageTransition?: string;
    buttonTransform?: string;
    buttonTransition?: string;
};
declare const defaultPalettes: Record<string, Palette>;

interface CardProps {
    image?: string | React.ReactNode;
    variant?: keyof typeof defaultPalettes;
    title?: string;
    description?: string;
    buttonText?: string;
    onClick?: () => void;
    style?: CSSProperties;
    imageStyle?: CSSProperties;
    titleStyle?: CSSProperties;
    descriptionStyle?: CSSProperties;
    buttonStyle?: CSSProperties;
}
declare const Card: React.FC<CardProps>;

interface ImageCardProps {
    image: string;
    variant?: keyof typeof defaultPalettes;
    title?: string;
    description?: string;
    buttonText?: string;
    onButtonClick?: () => void;
    style?: CSSProperties;
    imageStyle?: CSSProperties;
    titleStyle?: CSSProperties;
    descriptionStyle?: CSSProperties;
    buttonStyle?: CSSProperties;
}
declare const ImageCard: React.FC<ImageCardProps>;

interface CtaCardProps {
    variant?: keyof typeof defaultPalettes;
    title?: string;
    description?: string;
    buttonText?: string;
    onClick?: () => void;
    style?: CSSProperties;
    titleStyle?: CSSProperties;
    descriptionStyle?: CSSProperties;
    buttonStyle?: CSSProperties;
}
declare const CtaCard: React.FC<CtaCardProps>;

interface ProfileCardProps {
    variant?: keyof typeof defaultPalettes;
    name: string;
    role?: string;
    bio?: string;
    image: string;
    onFollow?: () => void;
    onMessage?: () => void;
    style?: CSSProperties;
    imageStyle?: CSSProperties;
    nameStyle?: CSSProperties;
    roleStyle?: CSSProperties;
    bioStyle?: CSSProperties;
    buttonStyle?: CSSProperties;
}
declare const ProfileCard: React.FC<ProfileCardProps>;

interface ProductCardProps {
    variant?: keyof typeof defaultPalettes;
    title: string;
    description?: string;
    price: number | string;
    rating?: number;
    image: string;
    onAddToCart?: () => void;
    onBuyNow?: () => void;
    style?: CSSProperties;
    imageStyle?: CSSProperties;
    titleStyle?: CSSProperties;
    descriptionStyle?: CSSProperties;
    priceStyle?: CSSProperties;
    ratingStyle?: CSSProperties;
    buttonStyle?: CSSProperties;
}
declare const ProductCard: React.FC<ProductCardProps>;

interface TestimonialCardProps {
    variant?: keyof typeof defaultPalettes;
    name: string;
    role?: string;
    testimonial: string;
    rating?: number;
    image: string;
    style?: CSSProperties;
    imageStyle?: CSSProperties;
    nameStyle?: CSSProperties;
    roleStyle?: CSSProperties;
    testimonialStyle?: CSSProperties;
    ratingStyle?: CSSProperties;
}
declare const TestimonialCard: React.FC<TestimonialCardProps>;

declare const HomeIcon: React.FC<SVGProps<SVGSVGElement>>;

export { Button, type ButtonProps, Card, type CardProps, CtaCard, type CtaCardProps, HomeIcon, ImageCard, type ImageCardProps, type NavBarProps, Navbar, ProductCard, type ProductCardProps, ProfileCard, type ProfileCardProps, TestimonialCard, type TestimonialCardProps, ToggleButton, type ToggleButtonProps };
