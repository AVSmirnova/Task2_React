import './Header.css';
import { Menu } from '../menu/Menu';
import { BurgerMenu } from '../burger-menu/BurgerMenu';
//import { useWindowSize } from '../../hooks/useWindowSize';

export function Header() {
   // const windowWidth = useWindowSize();
   // const isMobile = windowWidth < 768;
    const isMobile = false

    return (
        <header className="header">
            <div className="logo">AVS</div>
            <nav className="nav">
                {isMobile ? <BurgerMenu /> : <Menu />}
            </nav>
            <button className='button-contact'>Контакты</button>
        </header>
    )
}