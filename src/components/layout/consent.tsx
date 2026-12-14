"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
export function Consent() {
  const [visible,setVisible] = useState(false);
  useEffect(() => { const show = () => setVisible(true); window.addEventListener("rv-open-consent",show); return () => window.removeEventListener("rv-open-consent",show); },[]);
  return visible ? <aside className="consent-panel" aria-label="Cookie preferences"><h2>Your privacy, your choice.</h2><p>This information and support website does not load advertising pixels or optional analytics. Essential browser storage remembers this preference. <Link href="/privacy-policy">Privacy details</Link></p><button className="button button-dark" onClick={() => { try { localStorage.setItem("rv-consent","essential"); } catch { /* Storage is optional. */ } setVisible(false); }}>Essential only</button></aside> : null;
}