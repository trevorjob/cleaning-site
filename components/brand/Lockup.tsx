import Image from "next/image";

/** The logo at the head of each page: name, gold rule and tagline, without the monogram (the client's choice). */
export function PageLockup({ className = "" }: { readonly className?: string }) {
  return (
    <Image
      src="/brand/wordmark-light.svg"
      alt=""
      width={708}
      height={128}
      priority
      className={`h-auto w-[clamp(17rem,38vw,38rem)] ${className}`}
    />
  );
}
