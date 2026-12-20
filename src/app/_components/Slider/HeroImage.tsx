import Image from "next/image";

export default function HeroImage() {
  return (
    <Image
      src="/market.jpg"
      alt=""
      fill
      priority
      sizes="100vw"
      className="hero-image"
    />
  );
}
