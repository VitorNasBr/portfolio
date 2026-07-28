import skills from '@/data/skills';
import type { SkillItem } from '@/data/skills';

function renderItems(items: SkillItem[]) {
  return items.map((item, i) =>
    item.bold ? <b key={i}>{item.text}</b> : <span key={i}>{item.text}</span>
  );
}

export default function Skills() {
  return (
    <div className="wrap">
      <section id="skills">
        <div
          className="section-head"
          style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '40px' }}
        >
          <span className="section-num">ii.</span>
          <h2 className="section-title">Ferramentas que uso</h2>
        </div>
        {skills.map((skill) => (
          <div key={skill.category} className="skill-row">
            <div className="skill-cat">{skill.category}</div>
            <div className="skill-items">{renderItems(skill.items)}</div>
          </div>
        ))}
      </section>
    </div>
  );
}
