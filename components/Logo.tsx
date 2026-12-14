import Image from "next/image";
import Link from "next/link";

export const Logo = ({ className = "", preload = false }: { className?: string; preload?: boolean }) => (
  <Link href="/" className={`logo ${className}`.trim()}>
    <Image src="/images/brand/smec-digital-hub-white.png" alt="SMEC Digital Hub, Your Career Growth Partner" width={1442} height={650} sizes="200px" preload={preload} />
  </Link>
);
