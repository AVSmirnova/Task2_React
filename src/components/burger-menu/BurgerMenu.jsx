import { useState } from 'react'
import { Link } from 'react-router-dom'
import './BurgerMenu.css'

export function BurgerMenu() {
  const [isOpen, setIsOpen] = useState(false)

  const MENU = [
    { title: "На главную", to: "/" },
    { title: "Работы", to: "/works" },
    { title: "Отзывы", to: "/testimonials" },
    { title: "Блог", to: "/blog" },
  ];

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const handleLinkClick = () => {
    setIsOpen(false)
  }

  return (
    <div className="burger-menu">
      <button 
        className={`burger-button ${isOpen ? 'active' : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {isOpen && (
        <div className="burger-menu-content">
          <ul className="burger-menu-list">
            {MENU.map(({title, to}, i) => (
              <li key={`${i}-burger-item`}>
                <Link to={to} onClick={handleLinkClick}>{title}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
