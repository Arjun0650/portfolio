import SectionHeading from '../components/SectionHeading'
import '../styles/contact.css'

const contactLinks = [
  {
    label: 'Email',
    value: 'arjunchavan0560@gmail.com',
    href: 'mailto:arjunchavan0560@gmail.com',
    external: false,
  },
  {
    label: 'GitHub',
    value: 'github.com/Arjun0650',
    href: 'https://github.com/Arjun0650',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/arjun-chavan-10972a39b',
    href: 'https://www.linkedin.com/in/arjun-chavan-10972a39b/',
    external: true,
  },
]

export default function Contact() {
  return (
    <>
      <section id="contact" className="section section--soft" aria-labelledby="contact-heading">
        <div className="container section-grid">
          <SectionHeading
            id="contact-heading"
            eyebrow="07 / Contact"
            title="Let's connect."
            description="You can reach me through any of the links below."
          />

          <div className="contact-list reveal">
            {contactLinks.map((link) => (
              <a
                className="contact-row"
                key={link.label}
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <span className="contact-label">{link.label}</span>
                <span className="contact-value">{link.value}</span>
                {link.external && (
                  <span className="sr-only">, opens in a new tab</span>
                )}
                <span className="contact-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© 2026 Chavan Arjun Naik</p>
          <p>Software Developer · Computer Science Student</p>
          <a href="#home">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  )
}
