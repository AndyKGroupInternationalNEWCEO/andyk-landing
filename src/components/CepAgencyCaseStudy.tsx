"use client";

import Link from "next/link";
import Navbar from "./Navbar";
import { useLanguage } from "@/context/LanguageContext";
import { CEP_CASE_STUDY } from "@/lib/cepCaseStudy";

const headingClass = "text-2xl font-bold text-foreground tracking-tight mb-6";

export default function CepAgencyCaseStudy() {
  const { locale } = useLanguage();
  const copy = CEP_CASE_STUDY[locale];

  return (
    <main className="min-h-screen bg-background pt-[60px]">
      <Navbar />
      <div className="max-w-[900px] mx-auto px-6 py-16 md:py-24">
        <header className="mb-12">
          <h1 className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight mb-3">{copy.title}</h1>
          <p className="text-lg text-muted font-serif italic">{copy.subtitle}</p>
        </header>
        <div className="border-t border-grid-300" />
        <section className="mt-10 mb-12">
          <h2 className={headingClass}>{copy.overview}</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-[15px] border border-grid-300">
              <tbody>
                {copy.rows.map(([field, value], i) => (
                  <tr key={field} className={i % 2 === 0 ? "bg-bg-light" : "bg-background"}>
                    <th scope="row" className="border border-grid-300 px-4 py-3 font-semibold text-foreground w-[200px] align-top text-left">{field}</th>
                    <td className="border border-grid-300 px-4 py-3 text-muted">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="mb-12">
          <h2 className={headingClass}>{copy.challenge}</h2>
          <p className="text-[15px] leading-relaxed text-muted">{copy.challengeText}</p>
        </section>
        <section className="mb-12">
          <h2 className={headingClass}>{copy.goals}</h2>
          <ul className="space-y-3 text-[15px] leading-relaxed text-muted">
            {copy.goalItems.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 rounded-full bg-highlight shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="mb-12">
          <h2 className={headingClass}>{copy.solution}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {copy.phases.map((phase, index) => (
              <div key={phase.title} className="border border-grid-300 p-6">
                <span className="inline-block bg-highlight text-white text-xs font-bold uppercase tracking-wider px-3 py-1 mb-4">{copy.phase} {index + 1}</span>
                <h3 className="text-lg font-bold text-foreground tracking-tight mb-3">{phase.title}</h3>
                <ul className="space-y-2 text-[15px] leading-relaxed text-muted">
                  {phase.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-1.5 h-1 w-1 rounded-full bg-muted-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
        <section className="mb-12">
          <h2 className={headingClass}>{copy.status}</h2>
          <p className="bg-bg-light border border-grid-300 p-4 text-[15px] text-muted leading-relaxed">{copy.statusText}</p>
          <a href="https://cepagencyhub.com" className="inline-block mt-4 text-highlight font-medium hover:underline">cepagencyhub.com</a>
        </section>
        <section className="mb-12">
          <h2 className={headingClass}>{copy.why}</h2>
          <p className="text-[15px] leading-relaxed text-muted">{copy.whyText}</p>
        </section>
        <div className="border-t border-grid-300 pt-8">
          <Link href="/#case-studies" className="text-highlight font-medium hover:underline">{copy.back}</Link>
        </div>
      </div>
    </main>
  );
}
