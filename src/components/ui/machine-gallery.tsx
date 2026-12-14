"use client";
import Image from "next/image";
import { useState } from "react";

export function MachineGallery({ slug, name }: { slug: string; name: string }) {
  const [view, setView] = useState(0);
  return <div className="machine-gallery"><div className="machine-gallery-main"><Image src={`/images/machines/gold/${slug}${view ? "-detail" : ""}.webp`} width={1000} height={1000} alt={`${name}, ${view ? "detail view" : "front view"}`} sizes="(max-width: 850px) 90vw, 570px" priority /></div><div className="gallery-thumbnails" aria-label="Product image views">{[0, 1].map(index => <button key={index} onClick={() => setView(index)} aria-label={`Show ${index ? "detail" : "front"} view`} aria-pressed={view === index}><Image src={`/images/machines/gold/${slug}${index ? "-detail" : ""}.webp`} width={90} height={90} alt="" /></button>)}</div></div>;
}
