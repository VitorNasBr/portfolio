import profile from '@/data/profile';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <div className="wrap">
      <header
        className="top"
        style={{
          padding: '32px 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div className="brand">
          {profile.name}<span className="dot">.</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
          <nav className="toplinks" style={{ display: 'flex', gap: '24px' }}>
            <a href="#projetos">Projetos</a>
            <a href="#experiencia">Experiência</a>
            <a href="#certificados">Certificados</a>
            <a href="#contato">Contato</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>
    </div>
  );
}
