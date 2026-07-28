import profile from '@/data/profile';

export default function Contact() {
  return (
    <div className="wrap">
      <section className="contact" id="contato">
        <div className="contact-kicker">Disponível para novos projetos</div>
        <h2 className="contact-title">
          Vamos construir o próximo <span className="hl">sistema</span> juntos?
        </h2>
        <p className="contact-sub">
          Se você tem um sistema para construir ou um problema de dados para resolver, me chame.
        </p>
        <div
          style={{ marginTop: '36px', display: 'flex', gap: '16px', justifyContent: 'center' }}
        >
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-line"
          >
            GitHub
          </a>
        </div>
      </section>
    </div>
  );
}
