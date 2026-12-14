"use client";
import { Plus } from "lucide-react";
export function FAQ({ items }: { items: { q: string; a: string }[] }) { return <div className="faq-list">{items.map((item, i) => <details className="faq-item" key={item.q} name="faq"><summary><span>{item.q}</span><Plus size={20} aria-hidden="true" /></summary><div className="faq-answer" id={`faq-answer-${i}`}><p>{item.a}</p></div></details>)}</div>; }
