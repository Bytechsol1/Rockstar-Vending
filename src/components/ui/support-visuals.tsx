"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { Eyebrow } from "./shared";
import styles from "./support-visuals.module.css";

const filters = ["All topics", "Machine issues", "Payments", "Machine ID"] as const;
const examples = [
  {
    image: "support-machine-overview", category: "Machine issues",
    title: "A machine issue",
    alt: "Generated example of an unbranded machine with a screen, payment terminal, and collection tray",
    description: "An unresponsive screen, a collection tray issue, or an item that did not dispense. Describe the fault and machine location.",
    action: "Report an issue", href: "/support?issue=Machine%20not%20working",
  },
  {
    image: "support-payment-terminal", category: "Payments",
    title: "Payment or refund",
    alt: "Generated close-up example of a contactless payment terminal on a machine",
    description: "Tell us about a payment or request a transaction review. Keep the time and amount handy, and your card details private.",
    action: "Request a review", href: "/support?issue=Refund%20request",
  },
  {
    image: "support-machine-id", category: "Machine ID",
    title: "Find the machine ID",
    alt: "Generated example label reading EXAMPLE, MACHINE ID, DEMO-001",
    description: "Check your machine for its operator details and identifier. Include the actual label in your request, not this example number.",
    action: "Read the guide", href: "/support-guide#machine-identifier",
  },
];

export function SupportVisuals() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All topics");
  const [sort, setSort] = useState("recommended");
  const visible = examples.filter(item => filter === "All topics" || item.category === filter);
  if (sort === "title") visible.sort((first, second) => first.title.localeCompare(second.title));

  return <section className={styles.section} aria-labelledby="machine-details-title" id="machine-details">
    <div className="container">
      <div className={styles.heading}><div><Eyebrow>THE SUPPORT HUB</Eyebrow><h2 id="machine-details-title">Find the right help.</h2></div><p>Choose a topic to get started.</p></div>
      <div className={styles.toolbar}>
        <span className={styles.filterLabel}><SlidersHorizontal size={18} /> Browse by topic</span>
        <div className={styles.sort}><label htmlFor="support-sort">Sort by</label><select id="support-sort" value={sort} onChange={event => setSort(event.target.value)}><option value="recommended">Recommended</option><option value="title">Title: A to Z</option></select></div>
      </div>
      <div className={styles.layout}>
        <aside className={styles.filters} aria-label="Support topic filters">
          {filters.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}<span aria-hidden="true">{item === "All topics" ? examples.length : examples.filter(example => example.category === item).length}</span></button>)}
          <p>Need another kind of help?<Link href="/contact">Contact information</Link></p>
        </aside>
        <div>
          <p className={styles.count} role="status">{visible.length} support {visible.length === 1 ? "topic" : "topics"}</p>
          <div className={styles.grid}>
            {visible.map(example => <article key={example.image} className={styles.card}>
              <div className={styles.image}><Image src={`/images/${example.image}.webp`} alt={example.alt} width={1200} height={900} sizes="(max-width:650px) 90vw, (max-width:1000px) 42vw, 28vw" /><span className={styles.badge}>{example.category}</span></div>
              <div className={styles.content}><h3>{example.title}</h3><p>{example.description}</p><Link href={example.href} className="button button-gold" aria-label={`${example.title}: ${example.action}`}>{example.action}</Link></div>
            </article>)}
          </div>
        </div>
      </div>
      <div className={styles.footer}><p>AI-generated equipment illustrations. Actual machines, terminals, and labels may differ.</p><p>Refund requests are reviewed individually. No outcome or response time is guaranteed.</p></div>
    </div>
  </section>;
}
