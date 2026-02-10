/**
 * @component Services
 * @description Seção de áreas de atuação - Serviços prestados
 */

import { areasData } from '../data/contentData';
import '../styles/services.css';

export default function Services() {
  return (
    <section id="areas" className="secao services secao-escura">
      <div className="container">
        {/* Título da seção */}
        <div className="secao-titulo">
          <h2>Áreas de <span>Atuação</span></h2>
          <p className="subtitulo">Experiência em diversas áreas do direito para atender suas necessidades</p>
          <div className="barra-dourada"></div>
        </div>

        {/* Grid de serviços */}
        <div className="services-grid">
          {areasData.map((area) => (
            <div key={area.id} className="service-card card">
              {/* Ícone */}
              <div className="service-icon">{area.icon}</div>

              {/* Título */}
              <h3>{area.titulo}</h3>

              {/* Descrição */}
              <p className="service-descricao">{area.descricao}</p>

              {/* Tipos de atendimento */}
              <div className="service-atendimento">
                <p className="atendimento-titulo">Tipos de Atendimento:</p>
                <ul className="atendimento-lista">
                  {area.atendimento.map((tipo, index) => (
                    <li key={index}>
                      <span className="badge-tipo">{tipo}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Botão saiba mais */}
              <a href="#contato" className="btn-secundario btn-small">
                Saiba Mais
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
