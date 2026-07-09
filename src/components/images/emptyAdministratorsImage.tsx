import Image from "next/image";
import ImageInterface from "./interfaces";

export default function EmptyAdministrators({
  width,
  height,
  className,
}: ImageInterface) {
  return (
    <Image
      className={className}
      priority
      src={"/emptyAdministrator.jpeg"}
      width={width}
      height={height}
      alt="Empty Patients Image"
    />
  );
}
