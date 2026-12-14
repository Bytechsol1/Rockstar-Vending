import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./reveal";

export function CollectionHeader() {
  return (
    <header className="collection-header">
      <Reveal className="collection-header-row">
        <div>
          <p className="collection-eyebrow">THE COLLECTION</p>
          <h2>Explore Our Equipment.</h2>
          <p className="collection-description">Discover our wall-mounted and freestanding vending machines, payment hardware, and available accessories.</p>
        </div>
        <Link href="#equipment-grid" className="button collection-link">View Equipment <ArrowRight size={18} aria-hidden="true" /></Link>
      </Reveal>
    </header>
  );
}
