/**
 * @component Testimonials
 * @description Seção de depoimentos de clientes - Prova social
 */

import { depoimentosData } from '../data/contentData';
import '../styles/testimonials.css';

export default function Testimonials() {
  return (
    <section id="depoimentos" className="secao testimonials">
      <div className="container">
        {/* Título da seção */}
        <div className="secao-titulo">
          <h2>Depoimentos de <span>Clientes</span></h2>
          <p className="subtitulo">O que nossos clientes dizem sobre nosso trabalho</p>
          <div className="barra-dourada"></div>
        </div>

        {/* Grid de depoimentos */}
        <div className="testimonials-grid">
          {depoimentosData.map((depoimento) => (
            <div key={depoimento.id} className="testimonial-card card card-premium">
              {/* Estrelas */}
              <div className="testimonial-stars">
                {[...Array(depoimento.nota)].map((_, i) => (
                  <span key={i} className="star">★</span>
                ))}
              </div>

              {/* Texto do depoimento */}
              <blockquote className="testimonial-texto">
                "{depoimento.depoimento}"
              </blockquote>

              {/* Autor */}
              <div className="testimonial-autor">
                <img 
                  src={depoimento.imagem} 
                  alt={depoimento.nome}
                  className="testimonial-foto img-redonda"
                />
                <div className="testimonial-info">
                  <strong>{depoimento.nome}</strong>
                  <small>{depoimento.profissao}</small>
                  <small className="testimonial-cidade">{depoimento.cidade}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
