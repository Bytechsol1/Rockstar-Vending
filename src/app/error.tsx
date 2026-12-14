"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <section className="container not-found"><h1>A brief pause.</h1><p>Something interrupted this page. Please try again.</p><div className="button-row"><button className="button button-dark" onClick={reset}>Try again</button><Link className="text-link" href="/">Return home</Link></div></section>; }
