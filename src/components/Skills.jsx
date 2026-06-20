import './Skills.css'
    
     const skillsData = [
      { id: 1, name: 'Product Strategy',       icon: '🎯', level: 90, category: ' Strategy & Planning' },
      { id: 2, name: 'User Research',        icon: '🔍', level: 85, category: 'User & Research' },
      { id: 3, name: 'Roadmap Planning', icon: '🗺️', level: 80, category: ' Strategy & Planning' },
      { id: 4, name: 'Problem Solving',      icon: '💡', level: 75, category: 'Execution & Tools' },
      { id: 5, name: 'Communication',   icon: '💬', level: 65, category: 'User & Research'  },
      { id: 6, name: 'Critical Thinking',        icon: '🧩', level: 70, category: 'Execution & Tools'   },
      { id: 7, name: 'Stakeholder Management',      icon: '🤝', level: 60, category: ' User & Research'  },
      { id: 8, name: 'Agile / Scrum',     icon: '🔄', level: 55, category: ' Strategy & Planning' },
    ]
    
    function SkillCard({ name, icon, level, category }) {
      return (
        <div className="skill-card">
          <div className="skill-card__header">
            <span className="skill-card__icon">{icon}</span>
            <div>
              <h3 className="skill-card__name">{name}</h3>
              <span className="skill-card__category">{category}</span>
            </div>
          </div>
          <div className="skill-card__bar-container">
            <div className="skill-card__bar" style={{ width: `${level}%` }}></div>
          </div>
          <p className="skill-card__level">{level}%</p>
        </div>
      )
    }
    
    function Skills() {
      return (
        <section id="skills" className="skills">
          <div className="section-container">
            <h2 className="section-title">My Skills</h2>
            <p className="section-subtitle">Skills I'm developing as a Product Manager</p>
            <div className="skills__grid">
              {skillsData.map((skill) => (
                <SkillCard
                  key={skill.id}
                  name={skill.name}
                  icon={skill.icon}
                  level={skill.level}
                  category={skill.category}
                />
              ))}
            </div>
          </div>
        </section>
      )
    }
    export default Skills
