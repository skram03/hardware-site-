"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { Wrench } from "lucide-react";

interface SafeImageProps extends Omit<ImageProps, "onError"> {
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, fallbackLabel, className, ...props }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="w-full h-full bg-obsidian-light flex flex-col items-center justify-center gap-2 text-steel-400 p-4 border border-obsidian-border"
        role="img"
        aria-label={alt}
      >
        <Wrench className="w-8 h-8 text-ambervolt" />
        <span className="font-mono text-xs uppercase tracking-wider text-center">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      {...props}
    />
  );
}
