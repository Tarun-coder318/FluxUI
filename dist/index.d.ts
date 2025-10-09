import React, { CSSProperties, FC, SVGProps } from 'react';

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
    addToCartIcon?: React.ReactNode;
    buyNowIcon?: React.ReactNode;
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

declare const createIcon: (path: string[], viewBox?: string) => FC<SVGProps<SVGSVGElement>>;
declare const AddIcon: FC<SVGProps<SVGSVGElement>>;
declare const RemoveIcon: FC<SVGProps<SVGSVGElement>>;
declare const EditIcon: FC<SVGProps<SVGSVGElement>>;
declare const DeleteIcon: FC<SVGProps<SVGSVGElement>>;
declare const SaveIcon: FC<SVGProps<SVGSVGElement>>;
declare const UploadIcon: FC<SVGProps<SVGSVGElement>>;
declare const DownloadIcon: FC<SVGProps<SVGSVGElement>>;
declare const RefreshIcon: FC<SVGProps<SVGSVGElement>>;
declare const HomeIcon: FC<SVGProps<SVGSVGElement>>;
declare const MenuIcon: FC<SVGProps<SVGSVGElement>>;
declare const CloseIcon: FC<SVGProps<SVGSVGElement>>;
declare const BackIcon: FC<SVGProps<SVGSVGElement>>;
declare const ForwardIcon: FC<SVGProps<SVGSVGElement>>;
declare const UpwardIcon: FC<SVGProps<SVGSVGElement>>;
declare const DownwardIcon: FC<SVGProps<SVGSVGElement>>;
declare const MoreIcon: FC<SVGProps<SVGSVGElement>>;
declare const SettingsIcon: FC<SVGProps<SVGSVGElement>>;
declare const UserIcon: FC<SVGProps<SVGSVGElement>>;
declare const UsersIcon: FC<SVGProps<SVGSVGElement>>;
declare const ProfileIcon: FC<SVGProps<SVGSVGElement>>;
declare const LogoutIcon: FC<SVGProps<SVGSVGElement>>;
declare const LoginIcon: FC<SVGProps<SVGSVGElement>>;
declare const SearchIcon: FC<SVGProps<SVGSVGElement>>;
declare const ImageIcon: FC<SVGProps<SVGSVGElement>>;
declare const VideoIcon: FC<SVGProps<SVGSVGElement>>;
declare const PlayIcon: FC<SVGProps<SVGSVGElement>>;
declare const PauseIcon: FC<SVGProps<SVGSVGElement>>;
declare const StopIcon: FC<SVGProps<SVGSVGElement>>;
declare const MusicIcon: FC<SVGProps<SVGSVGElement>>;
declare const FileIcon: FC<SVGProps<SVGSVGElement>>;
declare const FolderIcon: FC<SVGProps<SVGSVGElement>>;
declare const FilterIcon: FC<SVGProps<SVGSVGElement>>;
declare const ZoomInIcon: FC<SVGProps<SVGSVGElement>>;
declare const ZoomOutIcon: FC<SVGProps<SVGSVGElement>>;
declare const MapIcon: FC<SVGProps<SVGSVGElement>>;
declare const LocationIcon: FC<SVGProps<SVGSVGElement>>;
declare const PinIcon: FC<SVGProps<SVGSVGElement>>;
declare const MessageIcon: FC<SVGProps<SVGSVGElement>>;
declare const ChatIcon: FC<SVGProps<SVGSVGElement>>;
declare const MailIcon: FC<SVGProps<SVGSVGElement>>;
declare const EmailIcon: FC<SVGProps<SVGSVGElement>>;
declare const BellIcon: FC<SVGProps<SVGSVGElement>>;
declare const AlertBellIcon: FC<SVGProps<SVGSVGElement>>;
declare const MuteBellIcon: FC<SVGProps<SVGSVGElement>>;
declare const NotificationIcon: FC<SVGProps<SVGSVGElement>>;
declare const HeartIcon: FC<SVGProps<SVGSVGElement>>;
declare const LikeIcon: FC<SVGProps<SVGSVGElement>>;
declare const UnlikeIcon: FC<SVGProps<SVGSVGElement>>;
declare const ShareIcon: FC<SVGProps<SVGSVGElement>>;
declare const CommentIcon: FC<SVGProps<SVGSVGElement>>;
declare const PhoneIcon: FC<SVGProps<SVGSVGElement>>;
declare const CallIcon: FC<SVGProps<SVGSVGElement>>;
declare const LinkIcon: FC<SVGProps<SVGSVGElement>>;
declare const UnlinkIcon: FC<SVGProps<SVGSVGElement>>;
declare const TickIcon: FC<SVGProps<SVGSVGElement>>;
declare const CheckIcon: FC<SVGProps<SVGSVGElement>>;
declare const CrossIcon: FC<SVGProps<SVGSVGElement>>;
declare const ErrorIcon: FC<SVGProps<SVGSVGElement>>;
declare const InfoIcon: FC<SVGProps<SVGSVGElement>>;
declare const WarningIcon: FC<SVGProps<SVGSVGElement>>;
declare const LockIcon: FC<SVGProps<SVGSVGElement>>;
declare const UnlockIcon: FC<SVGProps<SVGSVGElement>>;
declare const StarIcon: FC<SVGProps<SVGSVGElement>>;
declare const RatingStarIcon: FC<SVGProps<SVGSVGElement>>;
declare const Shopping: FC<SVGProps<SVGSVGElement>>;
declare const CartIcon: FC<SVGProps<SVGSVGElement>>;
declare const WishlistIcon: FC<SVGProps<SVGSVGElement>>;
declare const ShoppingBagIcon: FC<SVGProps<SVGSVGElement>>;
declare const CreditCardIcon: FC<SVGProps<SVGSVGElement>>;
declare const PriceTagIcon: FC<SVGProps<SVGSVGElement>>;
declare const GiftIcon: FC<SVGProps<SVGSVGElement>>;
declare const CalendarIcon: FC<SVGProps<SVGSVGElement>>;
declare const ClockIcon: FC<SVGProps<SVGSVGElement>>;
declare const GlobeIcon: FC<SVGProps<SVGSVGElement>>;
declare const WorldIcon: FC<SVGProps<SVGSVGElement>>;
declare const FlagIcon: FC<SVGProps<SVGSVGElement>>;
declare const BookmarkIcon: FC<SVGProps<SVGSVGElement>>;
declare const MenuDotsIcon: FC<SVGProps<SVGSVGElement>>;
declare const OptionsIcon: FC<SVGProps<SVGSVGElement>>;
declare const PrintIcon: FC<SVGProps<SVGSVGElement>>;

interface LoaderProps {
    type?: "spinner" | "dots" | "bars" | "pulse" | "ring";
    size?: number;
    color?: string;
    fullscreen?: boolean;
}
declare const Loader: React.FC<LoaderProps>;

export { AddIcon, AlertBellIcon, BackIcon, BellIcon, BookmarkIcon, Button, type ButtonProps, CalendarIcon, CallIcon, Card, type CardProps, CartIcon, ChatIcon, CheckIcon, ClockIcon, CloseIcon, CommentIcon, CreditCardIcon, CrossIcon, CtaCard, type CtaCardProps, DeleteIcon, DownloadIcon, DownwardIcon, EditIcon, EmailIcon, ErrorIcon, FileIcon, FilterIcon, FlagIcon, FolderIcon, ForwardIcon, GiftIcon, GlobeIcon, HeartIcon, HomeIcon, ImageCard, type ImageCardProps, ImageIcon, InfoIcon, LikeIcon, LinkIcon, Loader, type LoaderProps, LocationIcon, LockIcon, LoginIcon, LogoutIcon, MailIcon, MapIcon, MenuDotsIcon, MenuIcon, MessageIcon, MoreIcon, MusicIcon, MuteBellIcon, type NavBarProps, Navbar, NotificationIcon, OptionsIcon, PauseIcon, PhoneIcon, PinIcon, PlayIcon, PriceTagIcon, PrintIcon, ProductCard, type ProductCardProps, ProfileCard, type ProfileCardProps, ProfileIcon, RatingStarIcon, RefreshIcon, RemoveIcon, SaveIcon, SearchIcon, SettingsIcon, ShareIcon, Shopping, ShoppingBagIcon, StarIcon, StopIcon, TestimonialCard, type TestimonialCardProps, TickIcon, ToggleButton, type ToggleButtonProps, UnlikeIcon, UnlinkIcon, UnlockIcon, UploadIcon, UpwardIcon, UserIcon, UsersIcon, VideoIcon, WarningIcon, WishlistIcon, WorldIcon, ZoomInIcon, ZoomOutIcon, createIcon };
