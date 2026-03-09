import Image from "next/image";

export function BackgroundDecor() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none"
    >
      <Image
        src="/decor/blob-top.svg"
        alt=""
        width={520}
        height={520}
        className="absolute -left-24 -top-20 opacity-45"
      />
      <Image
        src="/decor/ribbon-right.svg"
        alt=""
        width={420}
        height={420}
        className="absolute -right-20 top-32 opacity-40"
      />
      <Image
        src="/decor/spark-bottom.svg"
        alt=""
        width={500}
        height={500}
        className="absolute -bottom-28 left-1/3 opacity-40"
      />
    </div>
  );
}
