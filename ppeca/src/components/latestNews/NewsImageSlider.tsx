
"use client";

import { useState } from "react";
import Image from "next/image";

interface NewsImage {
  id: number;
  url: string;
  alternativeText?: string | null;
}

interface Props {
  images: NewsImage[];
  title: string;
}

export default function NewsImageSlider({ images, title }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const currentImage = images[currentIndex];

  const imageUrl = currentImage.url.startsWith("http")
    ? currentImage.url
    : `https://media.ppepca.com.pk${currentImage.url}`;

  const previousImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="relative w-full aspect-video mb-10 overflow-hidden rounded-sm bg-gray-100">

      <Image
        key={currentImage.id}
        src={imageUrl}
        alt={currentImage.alternativeText || title}
        fill
        priority
        unoptimized
        className="object-contain"
      />

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={previousImage}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10
              bg-black/60 text-white w-10 h-10 rounded-full
              flex items-center justify-center hover:bg-black/80 transition"
          >
            &#10094;
          </button>

          <button
            type="button"
            onClick={nextImage}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10
              bg-black/60 text-white w-10 h-10 rounded-full
              flex items-center justify-center hover:bg-black/80 transition"
          >
            &#10095;
          </button>

          <div className="absolute top-3 right-3 z-10 bg-black/60
            text-white text-xs px-3 py-1.5 rounded-full">
            {currentIndex + 1} / {images.length}
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2
            flex items-center gap-2 z-10">
            {images.map((image, index) => (
              <button
                key={image.id ?? index}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={`Show image ${index + 1}`}
                className={`h-2 rounded-full transition-all ${
                  currentIndex === index
                    ? "w-6 bg-white"
                    : "w-2 bg-white/60 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
