import React, { useEffect } from 'react';
import '../styles/site.css';

const practices = [
  {
    label: 'Music',
    title: 'Sound as atmosphere.',
    text: 'Artist releases, composition, sound worlds, and sonic identity built to live beyond the track.',
    href: '#music',
  },
  {
    label: 'Video',
    title: 'Moving image as emotional language.',
    text: 'Films, music videos, visual direction, and screen systems for artists, songs, stories, and states of mind.',
    href: '#video',
  },
  {
    label: 'App',
    title: 'Technology that becomes quieter.',
    text: 'Audio-led meditation, contemplative journeys, and inner-work systems shaped through sound and silence.',
    href: '#app',
  },
];

const releases = [
  ['Untitled Release Cycle', 'EP / singles', 'Production, direction', '2026'],
  ['Sound World Study 01', 'Archive', 'Composition', '2026'],
  ['Meditation Audio System', 'App audio', 'Sound, pacing', 'In development'],
];

const projects = [
  {
    title: 'Where Sound Becomes Image',
    category: 'Visual direction',
    year: '2026',
    role: 'Film system',
    status: 'In production',
  },
  {
    title: 'Studio Light Tests',
    category: 'Moving image',
    year: '2026',
    role: 'Direction / edit',
    status: 'Archive forming',
  },
  {
    title: 'Attention Interface',
    category: 'Meditation app',
    year: '2026',
    role: 'Sound-led product',
    status: 'Early access',
  },
];

function HeroFrame() {
  return (
    <div className="hero-frame" aria-label="Abstract studio frame">
      <div className="frame-topline">
        <span>SID / PROD</span>
        <span>REC 01</span>
      </div>
      <div className="frame-light" />
      <div className="waveform" aria-hidden="true">
        {Array.from({ length: 34 }).map((_, index) => (
          <span key={index} style={{ '--height': `${18 + ((index * 13) % 62)}%` }} />
        ))}
      </div>
      <div className="frame-caption">
        <span>Sound</span>
        <span>Image</span>
        <span>Attention</span>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <article className="project-card">
      <div className={`film-still film-still-${index + 1}`}>
        <span>{project.category}</span>
      </div>
      <div className="project-meta">
        <p>{project.year}</p>
        <p>{project.status}</p>
      </div>
      <h3>{project.title}</h3>
      <p>{project.role}</p>
    </article>
  );
}

function ContactForm() {
  return (
    <form
      className="studio-form"
      action="mailto:hello@sid-productions.com"
      method="post"
      encType="text/plain"
    >
      <label>
        <span>Email</span>
        <input type="email" name="email" placeholder="you@example.com" required />
      </label>
      <label>
        <span>Interest</span>
        <select name="interest" defaultValue="Early access">
          <option>Early access</option>
          <option>Music</option>
          <option>Video</option>
          <option>Artist collaboration</option>
          <option>General</option>
        </select>
      </label>
      <label className="form-wide">
        <span>Message</span>
        <textarea name="message" placeholder="Tell us what you are shaping." rows="5" />
      </label>
      <button type="submit">Send enquiry</button>
    </form>
  );
}

function Home({ focus }) {
  useEffect(() => {
    const targetId = focus || window.location.hash.replace('#', '');
    if (!targetId) return;

    window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ block: 'start' });
    });
  }, [focus]);

  return (
    <main className="site-shell">
      <section className="hero-section" id="home">
        <div className="section-inner hero-grid">
          <div className="hero-copy reveal">
            <p className="eyebrow">A production world within Saints in Disguise</p>
            <h1>SID Productions</h1>
            <p className="hero-lede">Sound, image, and attention shaped with intent.</p>
            <p className="hero-text">
              A studio for music, moving image, artist-led releases, and contemplative technology.
            </p>
            <div className="button-row">
              <a className="button button-primary" href="#work">Explore work</a>
              <a className="button button-secondary" href="#contact">Contact the studio</a>
            </div>
          </div>
          <HeroFrame />
        </div>
      </section>

      <section className="signal-section">
        <div className="section-inner signal-grid">
          <p className="eyebrow">Current signal</p>
          <div className="signal-list">
            <p><span>01</span> Music and artist-led releases</p>
            <p><span>02</span> Video, film, and visual direction</p>
            <p><span>03</span> Meditation audio and contemplative app design</p>
            <p><span>04</span> Cultural systems and visual worlds</p>
          </div>
        </div>
      </section>

      <section className="practice-section" id="work" data-focus={focus === 'work'}>
        <div className="section-inner">
          <div className="section-heading">
            <p className="eyebrow">Three practices</p>
            <h2>Releases, films, rituals, tools.</h2>
          </div>
          <div className="practice-grid">
            {practices.map((practice) => (
              <a className="practice-card" href={practice.href} key={practice.label}>
                <p className="eyebrow">{practice.label}</p>
                <h3>{practice.title}</h3>
                <p>{practice.text}</p>
                <span>Enter {practice.label.toLowerCase()} -></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="music-section" id="music" data-focus={focus === 'music'}>
        <div className="section-inner split-layout">
          <div>
            <p className="eyebrow">Music</p>
            <h2>Music is treated as atmosphere, memory, and architecture.</h2>
            <p>
              SID Productions develops releases and sound worlds that carry mood, identity,
              and emotional precision beyond the track.
            </p>
          </div>
          <div className="credit-table" aria-label="Music release credits">
            {releases.map(([project, format, role, year]) => (
              <div className="credit-row" key={project}>
                <span>{project}</span>
                <span>{format}</span>
                <span>{role}</span>
                <span>{year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="video-section" id="video" data-focus={focus === 'video'}>
        <div className="section-inner">
          <div className="section-heading">
            <p className="eyebrow">Video</p>
            <h2>Moving image is where the inner world becomes visible.</h2>
            <p>Visual systems for artists, songs, stories, and states of mind.</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="archive-section">
        <div className="section-inner archive-panel">
          <p className="eyebrow">Coming archive</p>
          <h2>The archive is being prepared.</h2>
          <p>Selected releases, films, and studio notes will appear here as they are ready.</p>
        </div>
      </section>

      <section className="app-section" id="app" data-focus={focus === 'app'}>
        <div className="section-inner app-grid">
          <div>
            <p className="eyebrow">Meditation app</p>
            <h2>A quiet tool for returning to attention.</h2>
            <p>
              The meditation app grows from the studio's work with sound, silence, rhythm,
              and emotional pacing. It is currently being developed within SID Productions
              and will later connect into the broader SID Labs ecosystem.
            </p>
            <a className="button button-primary" href="#contact">Request early access</a>
          </div>
          <div className="app-panel">
            <span>Practice 01</span>
            <h3>Return to breath</h3>
            <div className="app-meter"><span /></div>
            <p>Audio-led stillness / 12 min / in development</p>
          </div>
        </div>
      </section>

      <section className="about-studio-section" id="about" data-focus={focus === 'about'}>
        <div className="section-inner split-layout">
          <div>
            <p className="eyebrow">About</p>
            <h2>SID Productions is the music and moving-image studio of Saints in Disguise.</h2>
          </div>
          <div className="editorial-copy">
            <p>
              It exists to make work that can be heard, watched, felt, and returned to.
              The studio moves between releases, films, artist collaborations, visual systems,
              and contemplative technology.
            </p>
            <p>
              The aim is not to separate sound from image or art from life. The aim is to
              make each form carry the same attention.
            </p>
          </div>
        </div>
      </section>

      <section className="family-section">
        <div className="section-inner family-grid">
          <div>
            <p className="eyebrow">SID family</p>
            <h2>Part of Saints in Disguise.</h2>
          </div>
          <a href="https://saintsindisguise.com" target="_blank" rel="noreferrer">
            <span>Saints in Disguise</span>
            <p>The parent house for art, attention, and identity.</p>
          </a>
          <div className="family-note">
            <span>SID Labs</span>
            <p>Coming later as the home for contemplative apps, tools, and inner-work technology.</p>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact" data-focus={focus === 'contact'}>
        <div className="section-inner contact-grid">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>For production, releases, visual work, collaborations, or app enquiries.</h2>
            <a className="studio-email" href="mailto:hello@sid-productions.com">
              hello@sid-productions.com
            </a>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}

export default Home;
