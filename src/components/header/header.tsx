
import logo from '../../assets/planta-em-crescimento.png';
import '../../App.css';
import './header.css'
import { Link } from 'react-router-dom';

function Header() {
  return (
      <header className="App-header">

        <Link to={'./'}>
            <img src={logo} className="App-logo" alt="logo_nativas" />
        </Link>

        <nav>
          <ul>
            <Link to={'./'} title='Home'>
                <li>Home</li>
            </Link>

            <Link to={'../../pages/plantas/plantas.tsx'}>
                <li>Plantas</li>
            </Link>

            <Link to={'../../pages/playground/play.tsx'}>
                <li>Playground</li>
            </Link>

            <Link to={''}>
                <li>Mapa interativo</li>
            </Link>
            
            <Link to={''}>
                <li>Contato</li>
            </Link>
            
            <Link to={''}>
                <li>Perfil</li>
            </Link>
            
          </ul>
        </nav>
      </header>
  );
}

export default Header;