import SectionHeading from '../components/SectionHeading'
import '../styles/about.css'

const facts = [
  { label: 'Focus', value: 'Software Development' },
  { label: 'Interests', value: 'AI / ML & Practical Applications' },
  { label: 'Working style', value: 'Independent & Collaborative' },
]

export default function About() {
  return (
    <section id="about" className="section section--soft" aria-labelledby="about-heading">
      <div className="container section-grid">
        <SectionHeading
          id="about-heading"
          eyebrow="02 / About"
          title="A Computer Science student building practical software."
        />

        <div className="about-body reveal">
          <p>
            I'm a Computer Science student at MLR Institute of Technology,
            currently in my third year. My main interest is software development,
            and I enjoy developing practical applications rather than stopping at
            theory.
          </p>
          <p>
            I explore Artificial Intelligence and Machine Learning, particularly
            where they can help solve real-world problems. Most of my projects
            have been built independently, and I've also worked with other
            developers on collaborative projects such as Cortex Lock and
            ProjectOps.
          </p>
          <p>
            I learn best by building. Whether it's a financial tracking tool or an
            AI-assisted assistant, I like taking an idea from a rough plan to
            something that can actually be used.
          </p>

          <dl className="about-facts">
            {facts.map((fact) => (
              <div className="about-fact" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
