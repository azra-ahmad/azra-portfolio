"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, otherProjects } from "./projects";
import { ContactIcons } from "./contact-icons";
import { DjanggoMockup } from "./djanggo-mockup";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 32 32" fill="none"><path d={diagonal ? "M7 25 25 7M7 7h18v18" : "M5 16h22M17 6l10 10-10 10"} stroke="currentColor" strokeWidth="1.4" /></svg>;
}

export default function Home() {
  const root = useRef<HTMLElement>(null);
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 761px)");
    const close = () => setMenuOpen(false);
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") { close(); menuButton.current?.focus(); }
    };
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Element && !event.target.closest("#mobile-nav, .menu-toggle")) close();
    };
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
    };
  }, [menuOpen]);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLElement>(null);
  const opening = useRef<gsap.core.Timeline | null>(null);
  const [introPlaying, setIntroPlaying] = useState(true);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: reduce)", () => {
      setIntroPlaying(false);
    });
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      setIntroPlaying(true);
      const releaseIntro = () => {
        document.body.style.overflow = previousOverflow;
        setIntroPlaying(false);
      };
      const ctx = gsap.context(() => {
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: releaseIntro });
        opening.current = timeline;
        timeline
          .fromTo(".intro-title span", { yPercent: 115 }, { yPercent: 0, duration: .85, stagger: .09 }, .12)
          .fromTo(".intro-meta", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .5 }, .2)
          .fromTo(".intro-progress", { scaleX: 0 }, { scaleX: 1, duration: 1.15, ease: "power2.inOut" }, .3)
          .to(".intro-title span", { yPercent: -115, duration: .6, stagger: .06, ease: "power3.in" }, 1.5)
          .to(".intro", { yPercent: -101, borderRadius: "0 0 45% 45%", duration: 1.05, ease: "power4.inOut" }, 1.75)
          .from(".hero-photo", { scale: 1.07, duration: 1.6 }, 1.85)
          .from(".marquee-window", { yPercent: 105, opacity: 0, duration: 1.15 }, 2.1)
          .from(".nav", { opacity: 0, y: 12, duration: .8 }, 2.45);
        gsap.to(".marquee-track", { xPercent: -50, duration: 26, ease: "none", repeat: -1 });
        gsap.to(".hero-photo", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
        gsap.utils.toArray<HTMLElement>(".reveal").forEach(el => {
          gsap.from(el, { y: 35, opacity: 0, duration: .9, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 93%", once: true } });
        });
      }, root);
      // An intro must never prevent access if animation execution is interrupted.
      const failsafe = window.setTimeout(() => {
        opening.current?.progress(1);
        releaseIntro();
      }, 5000);
      return () => {
        window.clearTimeout(failsafe);
        ctx.revert();
        opening.current = null;
        document.body.style.overflow = previousOverflow;
      };
    });
    return () => media.revert();
  }, []);

  useEffect(() => {
    if (!activeProject) return;
    const previous = document.activeElement as HTMLElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveProject(null);
      if (event.key === "Tab") {
        const controls = dialog.current?.querySelectorAll<HTMLElement>('button, a[href], video[controls]');
        if (!controls?.length) return;
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => { document.body.style.overflow = oldOverflow; window.removeEventListener("keydown", handleKey); previous?.focus(); };
  }, [activeProject]);

  return <main ref={root} id="top">
    <div className="intro" hidden={!introPlaying} aria-label="Pembuka portofolio">
      <div className="intro-top intro-meta"><span>AAA — PORTOFOLIO</span><button onClick={() => opening.current?.progress(1)}>Lewati pembuka ↗</button></div>
      <div className="intro-center" aria-hidden="true"><div className="intro-title"><span>AZRA</span></div><div className="intro-title intro-title-second"><span>AHMAD</span></div></div>
      <div className="intro-bottom intro-meta"><span>AZRA AHMAD<br />ALGIFARI</span><div className="intro-rule" aria-hidden="true"><span className="intro-progress" /></div><span>PROYEK<br />PILIHAN</span></div>
    </div>
    <div className="site-content" inert={introPlaying}>
    <a className="skip-link" href="#work">Langsung ke proyek pilihan</a>
    <section className="hero" aria-label="Perkenalan">
      <div className="hero-photo" role="img" aria-label="Potret Azra Ahmad Algifari" />
      <header className="nav">
        <a className="wordmark" href="#top" aria-label="Beranda Azra Ahmad"><span className="copyright">©</span><span>Azra Ahmad</span></a>
        <nav className="desktop-nav" aria-label="Navigasi utama"><a href="#work">Proyek<span className="nav-dot" /></a><a href="#about">Tentang<span className="nav-dot" /></a><a href="#contact">Kontak <span aria-hidden="true">↗</span><span className="nav-dot" /></a></nav>
        <button ref={menuButton} className="menu-toggle" aria-label={menuOpen ? "Tutup navigasi" : "Buka navigasi"} onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-nav"><span /><span /></button>
      </header>
      {menuOpen && <nav id="mobile-nav" className="mobile-nav" aria-label="Navigasi seluler">{[["work", "Proyek"], ["about", "Tentang"], ["contact", "Kontak"]].map(([id, item]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{item} ↗</a>)}</nav>}
      <h1 className="sr-only">Azra Ahmad Algifari — Portofolio pribadi</h1>
      <div className="marquee-position" aria-hidden="true"><div className="marquee-window"><div className="marquee-track"><span>Azra Ahmad —&nbsp;</span><span>Azra Ahmad —&nbsp;</span><span>Azra Ahmad —&nbsp;</span><span>Azra Ahmad —&nbsp;</span></div></div></div>
    </section>

    <section className="work section-pad" id="work">
      <div className="section-heading reveal"><p className="eyebrow">01 / PROYEK PILIHAN</p><p>Proyek klien, pekerjaan<br />paruh waktu, dan kuliah.</p></div>
      <div className="project-grid">{projects.map((project, index) => {
        const cardClass = `project reveal ${index % 2 === 1 ? "project-reversed" : ""}`;
        const content = <>
        <div className={`project-art ${project.kind}`}>
          {project.kind === "djanggo" ? <DjanggoMockup /> : <div className="project-video-cover"><div className="monitor"><div className="monitor-display"><div className="monitor-camera" /><div className="monitor-screen">{project.image ? <img src={project.image} alt="Halaman masuk staf MeyJuice ERP" loading="lazy" /> : project.video ? <video src={project.video} autoPlay muted loop playsInline preload="metadata" aria-label={`${project.name} pratinjau aplikasi`} /> : <div className="acadagent-cover" aria-hidden="true"><svg viewBox="0 0 96 96" fill="none"><rect x="13" y="21" width="70" height="62" rx="11" stroke="currentColor" strokeWidth="4" /><path d="M13 39h70M32 14v14m32-14v14M30 60l11 11 24-25" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg></div>}</div><div className="monitor-chin" /></div><div className="monitor-stand" /><div className="monitor-foot" /></div></div>}
          <span className="project-open"><Arrow diagonal /></span>
        </div>
        <div className="project-meta" lang={project.caseStudy ? "id" : undefined}><span className="eyebrow featured-label">{project.id} / {project.label}</span><h2>{project.name}</h2><span>{project.category}</span><p className="featured-description">{project.description}</p>{project.website ? (
            <div className="featured-actions">
              <a className="live-site-link" href={project.website} target="_blank" rel="noreferrer">Buka situs Raffseal <Arrow diagonal /></a>
              <Link className="featured-action" href={`/projects/${project.kind}`}>Lihat studi kasus <Arrow diagonal /></Link>
            </div>
          ) : <span className="featured-action">{project.caseStudy ? "Lihat studi kasus" : "Lihat proyek"} <Arrow diagonal /></span>}</div>
      </>;
        if (project.website) return <article key={project.id} className={cardClass}>{content}</article>;
        return project.caseStudy ? (
          <Link key={project.id} className={cardClass} href={`/projects/${project.kind}`}>{content}</Link>
        ) : (
          <button key={project.id} className={cardClass} onClick={() => setActiveProject(project)} aria-label={`Lihat detail ${project.name}`}>{content}</button>
        );
      })}</div>
      <div className="other-projects reveal"><p className="eyebrow">PROYEK KULIAH LAINNYA</p>{otherProjects.map(project => <a className="other-project" key={project.name} href={project.url} target="_blank" rel="noreferrer"><span>{project.name}<small>{project.description}</small></span><span className="other-stack">{project.stack}</span><Arrow diagonal /></a>)}</div>
    </section>

    <section className="about section-pad" id="about"><p className="eyebrow reveal">02 / TENTANG</p><div className="about-body reveal"><h2>Azra Ahmad<br />Algifari.<br /><span>Lulusan Informatika.</span></h2><div className="about-copy"><p>Saya lulusan Informatika yang berfokus pada pengembangan backend. Sebagian besar pengalaman saya menggunakan PHP dan Laravel.</p><p>Saya mengerjakan backend Fotomotif dan Raffseal bersama tim. Saya juga mengembangkan sistem ERP internal saat bekerja paruh waktu di MeyJuice.</p><a className="text-link" href="https://github.com/azra-ahmad" target="_blank" rel="noreferrer">GitHub saya <Arrow diagonal /></a></div></div></section>

    <footer className="contact section-pad" id="contact">
      <p className="eyebrow reveal">03 / KONTAK</p>
      <div className="contact-row reveal"><h2>Hubungi saya.</h2><a className="contact-circle" href="mailto:azra.ahmad.algifari@gmail.com" aria-label="Kirim email ke Azra"><Arrow diagonal /></a></div>
      <div className="contact-links">
        <ContactIcons />
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Azra Ahmad Algifari</span><a href="#top">Kembali ke atas ↑</a></div>
    </footer>

    {activeProject && <div className="modal-backdrop" onClick={() => setActiveProject(null)}><section ref={dialog} className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="project-title" onClick={e => e.stopPropagation()}><div className="dialog-top"><span className="eyebrow">PROYEK / {activeProject.id}</span><button ref={closeButton} onClick={() => setActiveProject(null)} aria-label="Tutup detail proyek">Tutup ×</button></div><p className="dialog-category">{activeProject.category}</p><h2 id="project-title">{activeProject.name}</h2><p className="dialog-statement">{activeProject.title}</p><p>{activeProject.description}</p><dl className="project-facts"><div><dt>Konteks</dt><dd>{activeProject.context}</dd></div><div><dt>Status</dt><dd>{activeProject.status}</dd></div>{activeProject.stack && <div><dt>Teknologi</dt><dd>{activeProject.stack}</dd></div>}</dl>{activeProject.url && <a className="text-link" href={activeProject.url} target="_blank" rel="noreferrer">Lihat repositori <Arrow diagonal /></a>}{activeProject.note && <p className="dialog-note">{activeProject.note}</p>}</section></div>}
    </div>
  </main>;
}
