const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/Arjun0650' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/arjun-chavan-10972a39b/',
  },
]

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`social-links ${className}`.trim()}>
      {socialLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer"
        >
          {link.label}
          <span className="sr-only"> profile, opens in a new tab</span>
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  )
}
