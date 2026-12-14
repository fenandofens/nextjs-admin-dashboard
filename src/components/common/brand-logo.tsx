import Image from "next/image";

interface BrandLogoProps {
  className?: string;
  withText?: boolean;
}

export function BrandLogo({ className = "", withText = false }: BrandLogoProps) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <Image
        src="/images/fyne-digital-logo.png"
        alt={withText ? "" : "Fyne Digital"}
        width={32}
        height={32}
        priority
        className="size-8 shrink-0 rounded-sm bg-white object-contain"
      />
      {withText && (
        <span className="text-lg font-semibold tracking-tight text-text-primary">
          Fyne Digital
        </span>
      )}
    </span>
  );
}
