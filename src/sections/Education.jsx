import SectionHeading from '../components/SectionHeading'
import '../styles/education.css'

export default function Education() {
  return (
    <section id="education" className="section section--soft" aria-labelledby="education-heading">
      <div className="container section-grid">
        <SectionHeading
          id="education-heading"
          eyebrow="05 / Education"
          title="Education"
        />

        <div className="education-list reveal">
          <article className="education-item">
            <div className="education-year">
              <span className="education-year-value">2028</span>
              <span className="eyebrow">Expected</span>
            </div>
            <div className="education-detail">
              <h3>B.Tech — Computer Science and Engineering</h3>
              <p className="education-school">MLR Institute of Technology</p>
              <p className="education-meta">3rd Year · Expected Graduation: 2028</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
