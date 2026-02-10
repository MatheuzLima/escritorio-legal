/**
 * @component Differentials
 * @description Seção de diferenciais do escritório
 */

import { diferenciaisData } from '../data/contentData';
import '../styles/differentials.css';

export default function Differentials() {
  return (
    <section className="secao differentials secao-escura">
      <div className="container">
        {/* Título da seção */}
        <div className="secao-titulo">
          <h2>O Que Nos <span>Diferencia</span></h2>
          <p className="subtitulo">Princípios que guiam nosso trabalho diário</p>
          <div className="barra-dourada"></div>
        </div>

        {/* Grid de diferenciais */}
        <div className="diferenciais-grid">
          {diferenciaisData.map((diferencial) => (
            <div key={diferencial.id} className="diferencial-card">
              {/* Ícone */}
              <div className="diferencial-icon">{diferencial.icon}</div>

              {/* Titulo */}
              <h3>{diferencial.titulo}</h3>

              {/* Descrição */}
              <p>{diferencial.descricao}</p>

              {/* Linha divisória */}
              <div className="diferencial-divisor"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
