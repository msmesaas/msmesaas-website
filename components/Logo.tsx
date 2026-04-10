import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "white";
  className?: string;
}

export default function Logo({
  size = "md",
  variant = "default",
  className = "",
}: LogoProps) {
  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
  };

  const markSize = {
    sm: { width: 22, height: 22 },
    md: { width: 28, height: 28 },
    lg: { width: 36, height: 36 },
  };

  const textColor = variant === "white" ? "text-white" : "text-gray-900";

  return (
    <Link href="/" className={`flex items-center gap-2 group ${className}`}>
      {/* Geometric mark */}
      <svg
        width={markSize[size].width}
        height={markSize[size].height}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        {/* Main square base */}
        <rect width="36" height="36" rx="8" fill="#1aa894" />
        {/* Grid of dots representing apps */}
        <rect x="8" y="8" width="7" height="7" rx="2" fill="white" fillOpacity="0.9" />
        <rect x="17" y="8" width="7" height="7" rx="2" fill="white" fillOpacity="0.6" />
        <rect x="8" y="17" width="7" height="7" rx="2" fill="white" fillOpacity="0.6" />
        <rect x="17" y="17" width="11" height="11" rx="2" fill="white" fillOpacity="0.9" />
      </svg>

      {/* Wordmark */}
      <span className={`font-bold tracking-tight ${sizeClasses[size]} ${textColor} leading-none`}>
        <span className={`font-medium ${variant === "white" ? "text-white/90" : "text-gray-800"}`}>
          msme
        </span>
        <span className="font-extrabold text-primary-500" style={{ color: variant === "white" ? "white" : "#1aa894" }}>
          saas
        </span>
      </span>
    </Link>
  );
}
