import Image from "next/image";

interface CardProps {
  header: string;
  footer: string;
  imageSrc: string;
  imageAlt: string;
}

const Card = ({ header, footer, imageSrc, imageAlt }: CardProps) => {
  return (
    <div className="w-64 rounded-xl shadow-md bg-white p-4">
      <div className="text-lg font-bold mb-2">{header}</div>
      <Image src={imageSrc} alt={imageAlt} width={256} height={256} className="rounded-lg mb-2" />
      <div className="text-sm text-gray-600">{footer}</div>
    </div>
  );
};

export default Card;