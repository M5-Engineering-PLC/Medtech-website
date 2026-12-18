import Image from "next/image";

export function BrandMark({ className, sizes }: { className?: string; sizes: string }) {
  return <Image className={className} src="/brand/medtech-mark.svg" alt="" width={320} height={320} sizes={sizes} />;
}
