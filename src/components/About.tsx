import profile from '@/data/profile';

export default function About() {
  return (
    <div className="wrap">
      <section id="sobre">
        <div
          className="section-head"
          style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '40px' }}
        >
          <span className="section-num">i.</span>
          <h2 className="section-title">Como trabalho</h2>
        </div>
        <div className="about">
          <p>
            Trabalho principalmente com <strong>C#/ASP.NET Core</strong> e{' '}
            <strong>Entity Framework Core</strong> no backend, e{' '}
            <strong>Next.js com TypeScript</strong> no frontend — venho também
            expandindo minha atuação em <strong>Angular</strong>.
          </p>
          <p>
            Prefiro resolver os problemas que sustentam um sistema por baixo:
            modelagem de dados, performance de consultas, transações e a
            arquitetura que evita que tudo isso vire dívida técnica mais tarde.
          </p>
        </div>
        <div className="facts">
          {profile.facts.map((fact) => (
            <div key={fact.label} className="fact">
              <div className="fact-label">{fact.label}</div>
              <div className="fact-value">{fact.value}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
