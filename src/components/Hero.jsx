/**
 * @component Hero
 * @description Seção hero (primeira dobra) - Impactante e focada em CTA
 */

import { advogadoData, linkData } from '../data/contentData';
import '../styles/hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-container">
        {/* Conteúdo textual - esquerda */}
        <div className="hero-conteudo">
          <div className="hero-saudacao">Bem-vindo ao escritório jurídico</div>

          {/* Título principal */}
          <h1 className="hero-titulo">
            {advogadoData.nome}.
          </h1>

          {/* Subtítulo com especialidade */}
          <p className="hero-especialidade">
            {advogadoData.especialidadePrincipal}
          </p>

          {/* Frase de autoridade */}
          <p className="hero-descricao">
            {advogadoData.frase_autoridade}
          </p>

          {/* Botões CTA */}
          <div className="hero-botoes">
            <a
              href={linkData.whatsapp_link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primario"
            >
              Agendar Atendimento
            </a>
            <a href="#sobre" className="btn-secundario">
              Saiba Mais
            </a>
          </div>

          {/* Informações rápidas */}
          <div className="hero-info">
            <div className="info-item">
              <span className="info-numero">15+</span>
              <span className="info-texto">Anos de Experiência</span>
            </div>
            <div className="info-item">
              <span className="info-numero">500+</span>
              <span className="info-texto">Casos Resolvidos</span>
            </div>
            <div className="info-item">
              <span className="info-numero">98%</span>
              <span className="info-texto">Taxa de Satisfação</span>
            </div>
          </div>
        </div>

        {/* Imagem - direita */}
        <div className="hero-imagem">
          <div className="hero-imagem-frame">
            <img
              src={advogadoData.foto_profissional}
              alt={advogadoData.nome}
              className="hero-foto"
            />
            {/* Badge de destaque */}
            <div className="hero-badge">
              <span>Especialista em Direito</span>
            </div>
          </div>
        </div>
      </div>

      {/* Wave/Onda decorativa na base */}
      <div className="hero-onda"></div>
    </section>
  );
}
