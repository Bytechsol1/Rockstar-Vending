"use client";
import { useState } from "react";
import { Copy, ArrowUpRight } from "lucide-react";
import { machines } from "@/data/machines";
import { businessConfig } from "@/config/business";
export function MachineInquiry({ selectedSlug }: { selectedSlug?: string }) {
  const [slug, setSlug] = useState(selectedSlug || "");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const model = machines.find(machine => machine.slug === slug);
  const draft = `Hi Rockstar Vending, I’m interested in ${model ? `the ${model.name} (${model.subtitle})` : "your vending machines"}.\n\n${note.trim() || "Please share the available configurations and ordering details."}`;
  async function copy() { try { await navigator.clipboard.writeText(draft); setCopied(true); setFailed(false); } catch { setFailed(true); setCopied(false); } }
  return <section className="inquiry-panel" aria-labelledby="inquiry-title"><h2 id="inquiry-title">Start your machine enquiry</h2><p>Prepare your message, then send it to @rockstarvending on Instagram.</p><div className="field"><label htmlFor="inquiry-model">Machine or accessory</label><select id="inquiry-model" value={slug} onChange={event => { setSlug(event.target.value); setCopied(false); }}><option value="">Help me choose a machine</option>{machines.map(machine => <option value={machine.slug} key={machine.slug}>{machine.name}</option>)}</select></div><div className="field"><label htmlFor="inquiry-message">What do you have in mind?</label><textarea id="inquiry-message" placeholder="Tell us your quantity, delivery location, and equipment questions." value={note} onChange={event => { setNote(event.target.value); setCopied(false); }} /></div><div className="button-row"><button className="button button-gold" onClick={copy}><Copy size={16} aria-hidden="true" />{copied ? "Message copied" : "Copy enquiry"}</button><a className="button button-outline" href={businessConfig.instagram} target="_blank" rel="noopener noreferrer">Open Instagram <ArrowUpRight size={16} aria-hidden="true" /></a></div><p className="inquiry-feedback" role="status">{copied ? "Copied. Open Instagram and paste your message to Rockstar Vending." : "Your message is only sent when you send it on Instagram."}</p>{failed && <div className="field"><label htmlFor="inquiry-draft">Copy your message below</label><textarea id="inquiry-draft" readOnly value={draft} onFocus={event => event.currentTarget.select()} /></div>}</section>;
}
