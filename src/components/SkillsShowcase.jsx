function SkillsShowcase({ skills }) {
  return (
    <div className="skills-grid">
      {skills.map((skill, index) => (
        <span key={index} className="skill-badge" title={skill.name}>
          <img src={skill.logo} alt={skill.name} className="skill-logo" />
          {skill.name}
        </span>
      ))}
    </div>
  );
}

export default SkillsShowcase;
