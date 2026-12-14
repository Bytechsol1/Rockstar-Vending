"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Search, ArrowRight, ChevronDown } from "lucide-react";
import { businessConfig, navigation } from "@/config/business";
import { machines } from "@/data/machines";

export function Wordmark() {
  return <span className="wordmark"><Image src={businessConfig.logo} width={92} height={92} alt="" /><span><strong>ROCKSTAR</strong><span>VENDING</span></span></span>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const desktopNav = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const referenceHeader = pathname === "/" || pathname === "/machines";

  useEffect(() => {
    const node = dialog.current;
    if (open) {
      node?.showModal();
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = previous; };
    }
    node?.close();
  }, [open]);

  useEffect(() => {
    function dismissDropdowns(event: PointerEvent) {
      if (!desktopNav.current?.contains(event.target as Node)) {
        desktopNav.current?.querySelectorAll("details[open]").forEach(node => node.removeAttribute("open"));
      }
    }
    document.addEventListener("pointerdown", dismissDropdowns);
    return () => document.removeEventListener("pointerdown", dismissDropdowns);
  }, []);

  function closeMenu() { dialog.current?.close(); setOpen(false); trigger.current?.focus(); }
  function closeDropdowns() { desktopNav.current?.querySelectorAll("details[open]").forEach(node => node.removeAttribute("open")); }

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className={`site-header${referenceHeader ? " reference-header" : ""}`}>
      <div className="header-inner">
        <Link href="/" aria-label="Rockstar Vending home"><Wordmark /></Link>
        <nav ref={desktopNav} className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item, index) => index < 2 ? (
            <details className="nav-dropdown" key={item.href} onKeyDown={event => {
              if (event.key === "Escape") {
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary")?.focus();
              }
            }}>
              <summary>{item.label}<ChevronDown size={20} aria-hidden="true" /></summary>
              <div className="nav-dropdown-panel">
                <Link href={item.href} onClick={closeDropdowns}>View all {index === 0 ? "machines" : "accessories"}<ArrowRight size={16} aria-hidden="true" /></Link>
                {machines.filter(machine => index === 0 ? machine.category !== "Accessories" : machine.category === "Accessories").map(machine => (
                  <Link href={`/machines/${machine.slug}`} key={machine.slug} onClick={closeDropdowns}>{machine.name}</Link>
                ))}
              </div>
            </details>
          ) : <Link key={item.href} href={item.href} onClick={closeDropdowns} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>)}
        </nav>
        <div className="header-actions">
          <Link href="/machines#search" className="icon-button header-search" aria-label="Search machines"><Search size={27} aria-hidden="true" /></Link>
          <Link href="/contact" className="button button-gold header-cta">Get a Quote <ArrowRight size={24} aria-hidden="true" /></Link>
          <button ref={trigger} className="menu-toggle icon-button" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}><Menu /></button>
        </div>
      </div>
    </header>
    <dialog ref={dialog} id="mobile-menu" className="mobile-menu" aria-label="Navigation" onCancel={event => { event.preventDefault(); closeMenu(); }}>
      <div className="mobile-menu-top">
        <Link href="/" aria-label="Rockstar Vending home" onClick={closeMenu}><Wordmark /></Link>
        <button className="icon-button" onClick={closeMenu} aria-label="Close menu"><X /></button>
      </div>
      <nav aria-label="Mobile navigation">{[...navigation, { label: "Customer support", href: "/support" }].map(item => <Link key={item.href} href={item.href} onClick={closeMenu}>{item.label}</Link>)}</nav>
      <Link className="button button-gold" href="/contact" onClick={closeMenu}>Get a Quote <ArrowRight size={20} aria-hidden="true" /></Link>
      <p>Touchscreen vending machines &amp; equipment.</p>
    </dialog>
  </>;
}
