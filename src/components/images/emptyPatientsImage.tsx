import Image from "next/image";
import ImageInterface from "./interfaces";

export default function EmptyPatients({
  width,
  height,
  className,
}: ImageInterface) {
  return (
    <Image
      className={className}
      priority
      src={"/emptyPatients.png"}
      width={width}
      height={height}
      alt="Empty Patients Image"
    />
  );
}
