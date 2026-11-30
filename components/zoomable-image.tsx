"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

type ZoomableImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  style?: CSSProperties;
};

export function ZoomableImage({ src, alt, width, height, className, style }: ZoomableImageProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        className={`zoomable-image ${className ?? ""}`}
        style={style}
        onClick={() => setIsOpen(true)}
        aria-label={`View larger image: ${alt}`}
      >
        <Image src={src} alt={alt} width={width} height={height} />
      </button>
      {isOpen && createPortal(
        <div
          className="image-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Larger image of ${alt}`}
          onClick={() => setIsOpen(false)}
        >
          <button
            type="button"
            className="image-lightbox-close"
            onClick={() => setIsOpen(false)}
            aria-label="Close larger image"
            autoFocus
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none">
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <Image
            className="image-lightbox-image"
            src={src}
            alt={alt}
            width={width}
            height={height}
            onClick={(event) => event.stopPropagation()}
          />
        </div>,
        document.body,
      )}
    </>
  );
}
