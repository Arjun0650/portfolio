import SectionHeading from '../components/SectionHeading'
import '../styles/skills.css'

const skillGroups = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Python', level: 'Intermediate' },
      { name: 'JavaScript', level: 'Intermediate' },
      { name: 'Java', level: 'Intermediate' },
      { name: 'C', level: 'Intermediate' },
    ],
  },
  {
    title: 'Applied',
    skills: [
      { name: 'React', level: 'Beginner' },
      { name: 'AI / ML', level: 'Intermediate' },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container section-grid">
        <SectionHeading
          id="skills-heading"
          eyebrow="03 / Skills"
          title="Technical skills"
          description="A clear view of where I'm confident and where I'm still growing."
        />

        <div className="skills-groups reveal">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <p className="eyebrow">{group.title}</p>
              <ul className="skill-list">
                {group.skills.map((skill) => (
                  <li className="skill-row" key={skill.name}>
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
