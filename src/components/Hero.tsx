import profile from '@/data/profile';
import Reveal from './Reveal';

const stack = ['C#', 'ASP.NET Core', 'Entity Framework', 'Next.js', 'TypeScript', 'Angular'];

export default function Hero() {
  return (
    <div className="wrap">
      <section className="hero" style={{ borderTop: 'none', paddingTop: '8px' }}>
        <Reveal delay={0}>
          <div className="hero-kicker">{profile.kicker}</div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="hero-title">
            {profile.title} <span className="hl">{profile.titleHighlight}</span>
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="hero-body">{profile.body}</p>
        </Reveal>
        <Reveal delay={0.24}>
          <div
            style={{
              marginTop: '36px',
              display: 'flex',
              gap: '16px',
              alignItems: 'center',
            }}
          >
            <a href="#projetos" className="btn btn-solid">Ver projetos</a>
            <a href="#contato" className="btn btn-line">Falar comigo</a>
          </div>
        </Reveal>
        <Reveal delay={0.32}>
          <div className="hero-stack">
            {stack.flatMap((item, i) => [
              <span key={item} className="on">{item}</span>,
              i < stack.length - 1 ? (
                <span key={`sep-${i}`}>·</span>
              ) : null,
            ])}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
