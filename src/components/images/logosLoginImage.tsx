import Image from "next/image";
import ImageInterface from "./interfaces";

export default function LogosLoginImage({
  width,
  height,
  className,
}: ImageInterface) {
  return (
    <Image
      className={className}
      priority
      src={"/LogosLogin.png"}
      width={width}
      height={height}
      alt="Logos institucionales"
      style={{width:"100%", height:"auto"}}
    />
  );
}
