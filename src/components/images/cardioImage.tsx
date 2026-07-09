import Image from "next/image";
import ImageInterface from "./interfaces";

export default function CardioImage({
  width,
  height,
  className,
}: ImageInterface) {
  return (
    <Image
      className={className}
      priority
      src={"/cardio2.jpg"}
      width={width}
      height={height}
      alt="Corazón Saludable Logo"
    />
  );
}
