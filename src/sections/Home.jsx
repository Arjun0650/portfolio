import SocialLinks from '../components/SocialLinks'
import '../styles/home.css'

export default function Home() {
  return (
    <section id="home" className="home" aria-labelledby="home-heading">
      <div className="container home-inner">
        <div className="hero-meta fade-up" style={{ animationDelay: '0s' }}>
          <p className="eyebrow">
            Chavan Arjun Naik <span aria-hidden="true">·</span> Software Developer
          </p>
          <p className="hero-index">01 / Introduction</p>
        </div>

        <h1
          id="home-heading"
          className="hero-headline fade-up"
          style={{ animationDelay: '0.08s' }}
        >
          Building with technology.
          <br />
          <em>Thinking beyond code.</em>
        </h1>

        <p
          className="hero-intro fade-up"
          style={{ animationDelay: '0.16s' }}
        >
          I'm Chavan Arjun Naik, a Computer Science student and software developer
          interested in building practical applications, exploring AI/ML, and
          solving real-world problems through technology.
        </p>

        <div className="hero-actions fade-up" style={{ animationDelay: '0.24s' }}>
          <a className="btn btn-primary" href="#projects">
            View Projects <span className="arrow" aria-hidden="true">→</span>
          </a>
          <a className="btn btn-secondary" href="#contact">
            Contact Me <span className="arrow" aria-hidden="true">→</span>
          </a>
        </div>

        <div className="hero-social fade-up" style={{ animationDelay: '0.32s' }}>
          <p className="hero-social-label">Find me online</p>
          <SocialLinks />
        </div>
      </div>
    </section>
  )
}
