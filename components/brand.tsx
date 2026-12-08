import Image from "next/image";
import type { MouseEventHandler } from "react";

export function Brand({ onClick }: { onClick?: MouseEventHandler<HTMLAnchorElement> }) {
  return (
    <a className="brand" href="#top" aria-label="ExamMate home" onClick={onClick}>
      <Image src="/assets/logo.png" width={166} height={36} alt="ExamMate" unoptimized />
    </a>
  );
}
