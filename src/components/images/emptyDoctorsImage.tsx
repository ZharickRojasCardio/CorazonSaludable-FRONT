import Image from "next/image";
import ImageInterface from "./interfaces";

export default function EmptyDoctors({
  width,
  height,
  className,
}: ImageInterface) {
  return (
    <Image
      className={className}
      priority
      src={"/emptyDoctorWoman.png"}
      width={width}
      height={height}
      alt="Empty Patients Image"
    />
  );
}
