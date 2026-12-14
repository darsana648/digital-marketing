import Image from "next/image";
import Link from "next/link";

export const Logo = ({ className = "", preload = false }: { className?: string; preload?: boolean }) => (
  <Link href="/" className={`logo ${className}`.trim()}>
    <Image src="/images/brand/smec-logo.png" alt="SMEC Technologies" width={730} height={112} sizes="260px" preload={preload} />
  </Link>
);
