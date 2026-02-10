/**
 * @component About
 * @description Seção sobre o advogado - Bio, missão, valores e estatísticas
 */

import { sobreData } from '../data/contentData';
import '../styles/about.css';

export default function About() {
  return (
    <section id="sobre" className="secao about">
      <div className="container">
        <div className="about-grid">
          {/* Conteúdo textual - esquerda */}
          <div className="about-conteudo">
            <div className="secao-titulo">
              <h2>{sobreData.titulo}</h2>
              <p className="subtitulo">{sobreData.subtitulo}</p>
              <div className="barra-dourada"></div>
            </div>

            {/* Biografia */}
            <p className="about-bio">{sobreData.bio}</p>

            {/* Missão */}
            <div className="about-box">
              <h4>Missão</h4>
              <p>{sobreData.missao}</p>
            </div>

            {/* Valores */}
            <div className="about-valores">
              <h4>Valores Profissionais</h4>
              <ul className="valores-lista">
                {sobreData.valores.map((valor, index) => (
                  <li key={index}>
                    <span className="valor-icon">✓</span>
                    {valor}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Estatísticas - direita */}
          <div className="about-stats">
            <div className="stat-card">
              <div className="stat-numero">{sobreData.tempo_atuacao}</div>
              <div className="stat-texto">{sobreData.tempo_atuacao_texto}</div>
            </div>

            <div className="stat-card">
              <div className="stat-numero">{sobreData.casos_resolvidos}</div>
              <div className="stat-texto">{sobreData.casos_resolvidos_texto}</div>
            </div>

            <div className="stat-card">
              <div className="stat-numero">{sobreData.clientes_satisfeitos}</div>
              <div className="stat-texto">{sobreData.clientes_satisfeitos_texto}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
