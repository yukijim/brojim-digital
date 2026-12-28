"use client";

import Image from "next/image";
import ClientLogos from "@/components/ClientLogos";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PixelMark from "@/components/PixelMark";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/lib/LanguageContext";
import { projects } from "@/lib/projects";
import { ASK_URL } from "@/lib/site";

export default function Home() {
  const { locale, t } = useLanguage();

  return (
    <>
      <Header />

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="wrap flex flex-col justify-center gap-10 py-12 lg:grid lg:min-h-[calc(100svh-69px)] lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-14">
            <PixelMark className="w-[78%] max-w-sm lg:order-2 lg:w-full lg:max-w-none" />
            <div className="relative">
              <h1 className="display text-[clamp(2.3rem,5vw,4.5rem)]">{t.hero.title}</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">{t.hero.subtitle}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton />
                <a href="#projek" className="btn btn-line">
                  {t.cta.work}
                </a>
              </div>
              <p className="mt-7 text-lg font-semibold text-white">{t.hero.price}</p>
              <p className="mt-1 text-[15px] text-zinc-400">{t.hero.note}</p>
            </div>
          </div>
        </section>

        <ClientLogos />

        <section id="projek" className="pt-20 lg:pt-28">
          <div className="wrap">
            <h2 className="display text-[clamp(2rem,4.4vw,3.75rem)]">{t.work.heading}</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-400">{t.work.intro}</p>
          </div>

          {projects.map((p, i) => (
            <article
              key={p.name}
              className="wrap grid items-center gap-8 py-14 lg:min-h-[70svh] lg:grid-cols-12 lg:gap-14 lg:py-16"
            >
              <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                <Image
                  src={p.image}
                  alt={`${p.name}: ${p.kind[locale]}`}
                  width={1264}
                  height={711}
                  sizes="(min-width: 1024px) 680px, 100vw"
                  className="h-auto w-full rounded-md"
                />
              </div>
              <div className="lg:col-span-5">
                <h3 className="display text-[clamp(1.75rem,3.2vw,2.75rem)]">{p.name}</h3>
                <p className="mt-2 text-lg text-gold-bright">{p.kind[locale]}</p>
                <p className="mt-5 text-[17px] leading-8 text-zinc-300">{p.summary[locale]}</p>
                <ul className="mt-5 space-y-2 text-[15px] text-zinc-400">
                  {p.points[locale].map((point) => (
                    <li key={point} className="pixel-item">
                      {point}
                    </li>
                  ))}
                </ul>
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="link mt-6 inline-block py-2 font-medium">
                    {t.work.visit} {new URL(p.url).hostname}
                  </a>
                )}
              </div>
            </article>
          ))}
        </section>

        <section className="mt-10 bg-surface py-20 lg:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="display text-[clamp(2rem,3.8vw,3.25rem)]">{t.assistant.heading}</h2>
              <p className="mt-6 max-w-md text-lg leading-8 text-zinc-300">{t.assistant.intro}</p>
            </div>
            <div className="lg:col-span-7">
              <p className="text-[15px] text-zinc-400">{t.assistant.caption}</p>
              <ol className="mt-4 border-t border-white/15">
                {t.assistant.log.map((entry) => (
                  <li key={entry.time} className="grid gap-x-6 gap-y-1 border-b border-white/15 py-5 sm:grid-cols-[7rem_1fr]">
                    <span className="tabular-nums text-zinc-400">{entry.time}</span>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{entry.title}</h3>
                      <p className="mt-1 leading-7 text-zinc-400">{entry.description}</p>
                      {entry.needsYou && <p className="pixel-item mt-2 text-[15px] text-gold-bright">{t.assistant.needsYou}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="servis" className="wrap py-20 lg:py-28">
          <h2 className="display text-[clamp(2rem,4.4vw,3.75rem)]">{t.services.heading}</h2>
          <p className="mt-5 text-lg text-zinc-400">{t.services.intro}</p>
          <dl className="mt-12 border-t border-white/15">
            {t.services.items.map((s) => (
              <div key={s.title} className="grid gap-2 border-b border-white/15 py-7 lg:grid-cols-12 lg:gap-14">
                <dt className="text-2xl font-semibold tracking-tight text-white lg:col-span-5">{s.title}</dt>
                <dd className="max-w-xl text-[17px] leading-8 text-zinc-400 lg:col-span-7">{s.description}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="cara-kerja" className="wrap pb-20 lg:pb-28">
          <h2 className="display text-[clamp(2rem,4.4vw,3.75rem)]">{t.process.heading}</h2>
          <ol className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-14">
            {t.process.steps.map((s, i) => (
              <li key={s.title}>
                <span aria-hidden className="display block text-5xl text-gold">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-2 leading-7 text-zinc-400">{s.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-gold py-20 text-black lg:py-28">
          <div className="wrap">
            <h2 className="display max-w-5xl text-[clamp(2rem,5vw,4.25rem)]">{t.closing.heading}</h2>
            <p className="mt-6 max-w-xl text-lg leading-8">{t.closing.description}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton className="btn-on-gold" />
              <a href={ASK_URL} className="btn btn-line-dark">
                {t.cta.form}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
