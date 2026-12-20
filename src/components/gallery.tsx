"use client";
import { useState } from "react";
import Image from "next/image";
export function Gallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [selected, setSelected] = useState(0);
  return (
    <div>
      <div className="gallery-main">
        <Image
          src={images[selected]}
          alt={title}
          fill
          priority
          sizes="(max-width: 640px) 100vw, 50vw"
        />
      </div>
      <div className="thumbs">
        {images.map((src, i) => (
          <button
            key={src + i}
            className={selected === i ? "selected" : ""}
            onClick={() => setSelected(i)}
            aria-label={"Show image " + (i + 1)}
          >
            <Image
              src={src}
              alt=""
              width={68}
              height={68}
              style={{ objectFit: "contain" }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
