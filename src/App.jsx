/**
 * @file App.jsx
 * @description Componente principal que integra todos os componentes da landing page
 */

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Qualifications from './components/Qualifications';
import Differentials from './components/Differentials';
import Testimonials from './components/Testimonials';
import Process from './components/Process';
import Contact from './components/Contact';
import Maps from './components/Maps';
import Footer from './components/Footer';

import './styles/global.css';

/**
 * Componente principal da aplicação
 * Integra todas as seções da landing page de forma organizada
 */
function App() {
  return (
    <div className="app">
      {/* Header fixo com navegação */}
      <Header />

      {/* Seção Hero - Primeira impressão */}
      <Hero />

      {/* Seção Sobre - Apresentação do advogado */}
      <About />

      {/* Seção de Serviços - Áreas de atuação */}
      <Services />

      {/* Seção de Qualificações - Formação profissional */}
      <Qualifications />

      {/* Seção de Diferenciais - Pontos fortes */}
      <Differentials />

      {/* Seção de Depoimentos - Prova social */}
      <Testimonials />

      {/* Seção de Processo - Como funciona */}
      <Process />

      {/* Seção de Contato - Main CTA */}
      <Contact />

      {/* Seção de Mapa - Localização */}
      <Maps />

      {/* Rodapé */}
      <Footer />

      {/* Botão flutuante de WhatsApp (opcional) */}
      <a
        href="https://wa.me/5511999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        title="Abra o WhatsApp"
        aria-label="Contato via WhatsApp"
      >
        💬
      </a>
    </div>
  );
}

export default App;
