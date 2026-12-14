"use client";
import Image from "next/image";
import Link from "next/link";
import { Search, ArrowRight, X } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { machines } from "@/data/machines";

export function MachineCatalog({ initialCategory = "All equipment", children }: { initialCategory?: string; children?: ReactNode }) {
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState("");
  const products = useMemo(() => {
    const list = machines.filter(machine => (category === "All equipment" || machine.category === category) && `${machine.name} ${machine.subtitle} ${machine.category} ${machine.features.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase()));
    return sort === "az" ? [...list].sort((a, b) => a.name.localeCompare(b.name)) : sort === "za" ? [...list].sort((a, b) => b.name.localeCompare(a.name)) : list;
  }, [category, sort, query]);
  const ProductHeading = children ? "h3" : "h2";
  return <section className={`machine-catalog container${children ? " editorial-catalog" : ""}`} id="catalog" aria-label="Vending machines and accessories">
    {children}
    <div className="catalog-toolbar">
      <div className="catalog-filters"><span className="filter-title">Filter</span><label className="sr-only" htmlFor="equipment-type">Equipment type</label><select id="equipment-type" value={category} onChange={e => setCategory(e.target.value)}>{["All equipment", "Wall-mounted", "Freestanding", "Outdoor", "Accessories"].map(value => <option key={value}>{value}</option>)}</select><div className="catalog-search"><Search size={17} aria-hidden="true" /><input id="search" type="search" aria-label="Search equipment" placeholder={children ? "Search equipment or features" : "Search machines"} value={query} onChange={e => setQuery(e.target.value)} /></div></div>
      <div className="catalog-sorting"><label htmlFor="catalog-sort">Sort by</label><select id="catalog-sort" value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="az">Name, A–Z</option><option value="za">Name, Z–A</option></select><span className="product-count" role="status">{products.length} products</span></div>
    </div>
    {(category !== "All equipment" || query) && <div className="active-filters"><button onClick={() => { setCategory("All equipment"); setQuery(""); }}>Clear filters <X size={14} aria-hidden="true" /></button><span>{category !== "All equipment" ? category : "All equipment"}{query ? ` / “${query}”` : ""}</span></div>}
    <div className="machine-grid" id="equipment-grid" tabIndex={-1}>
      {products.map((machine, i) => <article className="machine-card" key={machine.slug}>
        <Link href={`/machines/${machine.slug}`} className="machine-card-image" tabIndex={-1} aria-hidden="true"><Image src={`/images/machines/gold/${machine.slug}.webp`} alt="" width={800} height={800} sizes="(max-width: 600px) 46vw, (max-width: 1000px) 43vw, 300px" loading={i < 4 ? "eager" : "lazy"} /><Image className="machine-card-alternate" src={`/images/machines/gold/${machine.slug}-detail.webp`} alt="" width={800} height={800} sizes="(max-width: 600px) 46vw, (max-width: 1000px) 43vw, 300px" /></Link>
        <ProductHeading className="machine-card-title"><Link href={`/machines/${machine.slug}`}>{machine.name}: {machine.subtitle}</Link></ProductHeading>
        <p className="machine-card-category">{machine.features[0]}</p>
        <div className="machine-card-actions"><Link className="machine-card-cta" href={`/contact?model=${machine.slug}`} aria-label={`Enquire about ${machine.name}`}>Enquire now <ArrowRight size={14} aria-hidden="true" /></Link><Link className="machine-card-details" href={`/machines/${machine.slug}`} aria-label={`View ${machine.name} details`}>View details</Link></div>
      </article>)}
    </div>
    {products.length === 0 && <div className="empty-catalog"><ProductHeading>No matching equipment</ProductHeading><p>Try another machine name or reset the filters.</p><button className="button button-gold" onClick={() => { setQuery(""); setCategory("All equipment"); }}>Show all equipment</button></div>}
  </section>;
}
