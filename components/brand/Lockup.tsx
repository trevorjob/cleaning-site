import Image from "next/image";
import { site } from "@/content/site";

type LockupProps = {
  /** Leave out of the accessibility tree where the page already names the company. */
  readonly decorative?: boolean;
  readonly className?: string;
};

/** The client's full logo (LCC monogram, rule, name and tagline), drawn for the ink background. */
export function Lockup({ decorative = false, className = "" }: LockupProps) {
  return (
    <Image
      src="/brand/lockup-dark.svg"
      alt={decorative ? "" : `${site.legalName}: ${site.tagline}`}
      width={930}
      height={258}
      className={`h-auto ${className}`}
    />
  );
}

/** The monogram and its rule on their own, in brass, for use at large sizes. */
export function Mark({ className = "" }: { readonly className?: string }) {
  return <Image src="/brand/mark.svg" alt="" width={184} height={248} className={className} />;
}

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
