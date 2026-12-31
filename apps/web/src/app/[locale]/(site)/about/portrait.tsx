import Image from "next/image";

import portrait from "../../../../../assets/resume/portrait.jpg";

/** My portrait: the one in the PDF (assets/resume), so the page and the file match. */
export function Portrait() {
  return (
    <Image
      src={portrait}
      // My name is next to it.
      alt=""
      width={144}
      height={144}
      preload
      className="size-24 rounded-full bg-muted outline -outline-offset-1 outline-black/10 md:size-36 dark:outline-white/10 print:size-24"
    />
  );
}
