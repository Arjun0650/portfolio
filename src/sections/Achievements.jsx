import SectionHeading from '../components/SectionHeading'
import '../styles/achievements.css'

const achievements = [
  {
    title: 'Cortex Lock — hackathon participation',
    detail:
      'Participated in a collaborative hackathon project focused on AI-agent security and the Memory Firewall concept. Handled frontend development, AI integration and Memory Firewall logic.',
  },
  {
    title: 'Independent project development',
    detail:
      'Built LedgerGuard, GCGW Payment Management, GCGW Website and the Agentic RAG Schedule Assistant independently, across finance, web and applied AI.',
  },
  {
    title: 'Collaborative frontend work',
    detail:
      'Contributed frontend development to ProjectOps, a collaborative project built with Code Innovators using React, Vite and Tailwind CSS.',
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="section" aria-labelledby="achievements-heading">
      <div className="container section-grid">
        <SectionHeading
          id="achievements-heading"
          eyebrow="06 / Achievements"
          title="Achievements"
          description="Verified participation and project work."
        />

        <ol className="achievements-list reveal">
          {achievements.map((achievement, index) => (
            <li className="achievement-item" key={achievement.title}>
              <span className="achievement-index">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3>{achievement.title}</h3>
                <p>{achievement.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
