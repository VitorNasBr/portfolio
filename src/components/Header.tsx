import profile from '@/data/profile';
import ThemeToggle from './ThemeToggle';
import MobileNav from './MobileNav';

export default function Header() {
  return (
    <div className="wrap">
      <header className="top header-row">
        <div className="brand">
          {profile.name}<span className="dot">.</span>
        </div>
        <div className="header-actions">
          <nav className="toplinks" style={{ display: 'flex', gap: '24px' }}>
            <a href="#projetos">Projetos</a>
            <a href="#experiencia">Experiência</a>
            <a href="#certificados">Certificados</a>
            <a href="#contato">Contato</a>
          </nav>
          <ThemeToggle />
          <MobileNav />
        </div>
      </header>
    </div>
  );
}
