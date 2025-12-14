"use client";
import { useMemo, useState } from "react";

type Props = {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
};

const fallbackSrc = "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1600";

export default function SafeImage({ src, alt, className, width, height, sizes, priority }: Props) {
  const proxiedSrc = useMemo(() => {
    try {
      const u = new URL(src);
      if (["images.unsplash.com", "images.pexels.com", "www.pexels.com"].includes(u.hostname)) {
        return `/api/image-proxy?src=${encodeURIComponent(src)}`;
      }
      return src;
    } catch {
      return src;
    }
  }, [src]);
  const proxiedFallback = `/api/image-proxy?src=${encodeURIComponent(fallbackSrc)}`;
  const [currentSrc, setCurrentSrc] = useState(proxiedSrc);

  return (
    <img
      src={currentSrc}
      alt={alt}
      width={width}
      height={height}
      className={className}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      suppressHydrationWarning
      referrerPolicy="no-referrer"
      crossOrigin="anonymous"
      onError={() => {
        if (currentSrc !== proxiedFallback) setCurrentSrc(proxiedFallback);
      }}
    />
  );
}

