import Image from "next/image";
import ImageInterface from "./interfaces";

export default function LogoImage({
  width,
  height,
  className,
}: ImageInterface) {
  return (
    <Image
      className={className}
      priority
      src={"/logo.png"}
      width={width}
      height={height}
      alt="Corazón Saludable Logo"
    />
  );
}
