import { useEffect, useState } from 'react';
import { profile, projects } from './content';
import type { Project } from './content';
import { Mark } from './components/Mark';
import { ProjectCover } from './components/ProjectCover';
import { ProjectDialog } from './components/ProjectDialog';

function Orbit({ className = '' }: { className?: string }) {
  return <div className={`orbit ${className}`} aria-hidden="true"><i /><i /><i /></div>;
}

export function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08 });

    document.documentElement.classList.add('has-motion');
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('has-motion');
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Azamat Omirtay, back to top"><Mark /></a>
        <span className="header-note">A personal collection<br />of code & design</span>
        <nav aria-label="Main navigation">
          <a href="#work">Selected work</a>
          <a href="#about">About</a>
          <a href="#contact">Let’s talk<span className="nav-dot" aria-hidden="true">.</span></a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <Orbit className="hero-orbit" />
          <span className="hero-disc" aria-hidden="true" />
          <h1 id="hero-title" className="hero-title" aria-label="Building with code. Thinking in design.">
            <span>BUILDING</span>
            <span>WITH CODE.</span>
            <span>THINKING</span>
            <span>IN DESIGN<span className="title-period">.</span></span>
          </h1>
          <div className="hero-intro">
            <p className="intro-name">{profile.name}</p>
            <p className="intro-role">Software Engineer<br /><span>Creative Thinker</span></p>
            <div className="intro-copy">
              <p>I turn ideas into things you can click, use and feel.</p>
              <p>Working where thoughtful design meets the possibilities of code.</p>
            </div>
            <a className="underlined-link" href="#work">Explore my work</a>
          </div>
          <div className="hero-bottom"><span>{profile.handle}</span><span>SCROLL TO DISCOVER</span></div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="identity-art" data-reveal>
            <div className="art-label"><span>PERSONAL IDENTITY</span><span>EST. 2026</span></div>
            <Mark className="art-mark" label="X underscore personal mark with a star cutout" />
            <div className="art-bottom"><span>Azamat<br />Omirtay</span><span>Code.<br />Design.<br />Curiosity.</span></div>
            <span className="art-pink-disc" aria-hidden="true" />
          </div>
          <div className="about-copy" data-reveal>
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2 id="about-title">Good code.<br />A clear point<br />of <em>view.</em></h2>
            <div className="about-text">
              <p>I’m Azamat, a software engineer with a curiosity for how things look, feel and work.</p>
              <p>I build web experiences and explore visual identities. This is a growing collection of what I’m making, learning and figuring out along the way.</p>
            </div>
            <span className="signature" aria-hidden="true">Azamat<span>_</span></span>
          </div>
          <Orbit className="about-orbit" />
        </section>

        <section className="manifesto" aria-label="My approach" data-reveal>
          <p>GOOD IDEAS DESERVE<br />TO BECOME <em>REAL</em> THINGS<span>.</span></p>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="work-header" data-reveal>
            <p className="eyebrow">MADE WITH INTENTION</p>
            <h2 id="work-title">Selected <em>work.</em></h2>
            <p>A few things I’ve brought to life.<br />More taking shape.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project project--${project.cover}`} key={project.id} data-reveal>
                <button className="project-open" onClick={() => setActiveProject(project)} aria-label={`View ${project.title} case study`}>
                  <ProjectCover kind={project.cover} />
                  <span className="project-hover-label">Explore project</span>
                </button>
                <div className="project-caption">
                  <span className="caption-rule" aria-hidden="true" />
                  <div>
                    <h3><button onClick={() => setActiveProject(project)}>{project.title}</button></h3>
                    <p>{project.category}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="work-note" data-reveal><span className="small-spark" aria-hidden="true">✳</span><p>Always a work in progress.<br />And that’s the interesting part.</p></div>
          <Orbit className="work-orbit" />
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-top" data-reveal><span className="eyebrow">HAVE SOMETHING IN MIND?</span><p>A good conversation is<br />a good place to start.</p></div>
          <a className="contact-title-link" href={profile.linkedIn} target="_blank" rel="noreferrer" data-reveal>
            <h2 id="contact-title">Let’s make<br />something <em>good.</em><span className="contact-period">.</span></h2>
          </a>
          <div className="contact-bottom"><a className="underlined-link" href={profile.linkedIn} target="_blank" rel="noreferrer">Find me on LinkedIn</a><span>Building with code.<br />Thinking in design.</span></div>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#top" className="footer-brand" aria-label="Back to top"><Mark /><span>{profile.handle}</span></a>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a className="back-to-top" href="#top">Back to top</a>
      </footer>
      <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}
