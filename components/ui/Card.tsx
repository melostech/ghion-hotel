import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type CardProps = {
  href?: string;
  image: string;
  imageAlt: string;
  eyebrow?: string;
  title: string;
  description?: string;
  vintage?: boolean;
  accent?: string;
  children?: ReactNode;
};

export default function Card({
  href,
  image,
  imageAlt,
  eyebrow,
  title,
  description,
  vintage = true,
  accent,
  children,
}: CardProps) {
  const content = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden mb-4">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className={`object-cover transition-transform duration-700 group-hover:scale-105 ${
            vintage ? "vintage-photo" : ""
          }`}
          sizes="(max-width: 768px) 90vw, 400px"
        />
        {accent && (
          <span
            className="absolute top-0 left-6 w-1 h-8"
            style={{ backgroundColor: accent }}
            aria-hidden
          />
        )}
      </div>
      {eyebrow && <p className="plaque mb-2">{eyebrow}</p>}
      <h3 className="font-display text-xl mb-2">{title}</h3>
      {description && (
        <p className="text-sm opacity-70 leading-relaxed">{description}</p>
      )}
      {children}
    </>
  );

  if (href) {
    return (
      <Link href={href} className="group block">
        {content}
      </Link>
    );
  }

  return <div className="group">{content}</div>;
}
