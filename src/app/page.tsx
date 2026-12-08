import React from "react";
import { getImageProps } from "next/image";
import { Casa10Landing } from "@/components/Casa10Landing";

export default function HomePage() {
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    src: "/images/hero/hero-desktop.webp",
    alt: "Residência de luxo com piscina privativa — Casa10 Mediação Imobiliária",
    width: 1600,
    height: 1000,
    sizes: "100vw",
    quality: 75,
  });

  const { props: mobileProps } = getImageProps({
    src: "/images/hero/hero-mobile.webp",
    alt: "Residência de luxo com piscina privativa — Casa10 Mediação Imobiliária",
    width: 720,
    height: 960,
    sizes: "100vw",
    quality: 74,
    priority: true,
  });

  return (
    <Casa10Landing
      heroPicture={{
        desktopSrcSet,
        mobileProps,
      }}
    />
  );
}
