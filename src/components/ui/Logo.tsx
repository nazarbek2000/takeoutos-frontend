import Image from "next/image";

interface LogoProps {
    className?: string;
    width?: number;
    height?: number;
}

export function AppLogo({ className = "", width = 40, height = 40 }: LogoProps) {
    return (
        <Image
            src="/app-logo.png"
            alt="ChefOS"
            width={width}
            height={height}
            className={className}
            priority
        />
    );
}

// SVG Logo components (kept for backwards compatibility)
export function LogoChefHat({ className = "" }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z" />
            <line x1="6" x2="18" y1="17" y2="17" />
        </svg>
    );
}

export function LogoPlate({ className = "" }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v12" />
            <path d="M6 12h12" />
        </svg>
    );
}

export function LogoMonogram({ className = "" }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className={className}
        >
            <rect x="4" y="4" width="7" height="16" rx="1" />
            <rect x="13" y="4" width="7" height="16" rx="1" />
        </svg>
    );
}

// Default export is the new AppLogo
export default AppLogo;
