/**
 * @component Process
 * @description Seção explicando como funciona o atendimento
 */

import { processoData } from '../data/contentData';
import '../styles/process.css';

export default function Process() {
  return (
    <section className="secao process secao-premium">
      <div className="container">
        {/* Título da seção */}
        <div className="secao-titulo">
          <h2>Como Funciona o <span>Atendimento</span></h2>
          <p className="subtitulo">Entenda o passo a passo do nosso processo jurídico</p>
          <div className="barra-dourada"></div>
        </div>

        {/* Timeline de processo */}
        <div className="processo-timeline">
          {processoData.map((passo, index) => (
            <div key={index} className="processo-item">
              {/* Círculo com número */}
              <div className="processo-numero">
                <span>{passo.numero}</span>
              </div>

              {/* Conectando linha (exceto no último) */}
              {index < processoData.length - 1 && (
                <div className="processo-linha"></div>
              )}

              {/* Conteúdo */}
              <div className="processo-conteudo">
                <h3>{passo.titulo}</h3>
                <p>{passo.descricao}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA final */}
        <div className="processo-cta">
          <p>Pronto para começar? Entre em contato conosco hoje mesmo.</p>
          <a href="#contato" className="btn-destaque">
            Iniciar Consulta
          </a>
        </div>
      </div>
    </section>
  );
}
