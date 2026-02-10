/**
 * @component Header
 * @description Cabeçalho com navegação fixa - contém logo, menu de navegação e CTA
 */

import { useState } from 'react';
import { advogadoData, linkData } from '../data/contentData';
import '../styles/header.css';

export default function Header() {
  // Estado para controlar menu mobile
  const [menuAberto, setMenuAberto] = useState(false);

  // Itens do menu de navegação
  const menuItems = [
    { label: 'Sobre', link: '#sobre' },
    { label: 'Áreas de Atuação', link: '#areas' },
    { label: 'Formação', link: '#formacao' },
    { label: 'Depoimentos', link: '#depoimentos' },
    { label: 'Contato', link: '#contato' },
  ];

  // Função para fechar menu ao clicar em um link
  const handleMenuClick = () => {
    setMenuAberto(false);
  };

  return (
    <header className="header">
      <div className="container header-container">
        {/* Logo/Nome da empresa */}
        <div className="header-logo">
          <h4>
            {advogadoData.nome.split(' ')[0]} <span>{advogadoData.nome.split(' ')[1]}</span>
          </h4>
          <small>{advogadoData.oab}</small>
        </div>

        {/* Botão menu mobile */}
        <button
          className={`menu-toggle ${menuAberto ? 'ativo' : ''}`}
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label="Abrir menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Menu de navegação */}
        <nav className={`header-nav ${menuAberto ? 'ativo' : ''}`}>
          <ul className="menu-list">
            {menuItems.map((item, index) => (
              <li key={index}>
                <a href={item.link} onClick={handleMenuClick}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Botão de CTA (Fale Conosco) */}
        <div className="header-cta">
          <a
            href={linkData.whatsapp_link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primario btn-contato"
            onClick={handleMenuClick}
          >
            Fale Conosco
          </a>
        </div>
      </div>
    </header>
  );
}
