/**
 * @component Qualifications
 * @description Seção de formação e qualificações
 */

import { formacaoData } from '../data/contentData';
import '../styles/qualifications.css';

export default function Qualifications() {
  return (
    <section id="formacao" className="secao qualifications">
      <div className="container">
        {/* Título da seção */}
        <div className="secao-titulo">
          <h2>Formação e <span>Qualificação</span></h2>
          <p className="subtitulo">Educação contínua e especialização em áreas estratégicas do direito</p>
          <div className="barra-dourada"></div>
        </div>

        {/* Grid de formações */}
        <div className="formacao-grid">
          {/* Graduação */}
          <div className="formacao-coluna">
            <h3 className="formacao-tipo">Graduação</h3>
            
            {formacaoData.graduacao.map((curso, index) => (
              <div key={index} className="formacao-item">
                <div className="formacao-header">
                  <h4>{curso.titulo}</h4>
                  <span className="formacao-ano">{curso.ano}</span>
                </div>
                <p className="formacao-instituicao">{curso.instituicao}</p>
              </div>
            ))}
          </div>

          {/* Pós-graduação */}
          <div className="formacao-coluna">
            <h3 className="formacao-tipo">Especialização</h3>
            
            {formacaoData.posGraduacao.map((curso, index) => (
              <div key={index} className="formacao-item">
                <div className="formacao-header">
                  <h4>{curso.titulo}</h4>
                  <span className="formacao-ano">{curso.ano}</span>
                </div>
                <p className="formacao-instituicao">{curso.instituicao}</p>
              </div>
            ))}
          </div>

          {/* Certificações */}
          <div className="formacao-coluna">
            <h3 className="formacao-tipo">Certificações</h3>
            
            {formacaoData.certificacoes.map((cert, index) => (
              <div key={index} className="formacao-item">
                <div className="formacao-header">
                  <h4>{cert.titulo}</h4>
                  <span className="formacao-ano">{cert.ano}</span>
                </div>
                <p className="formacao-instituicao">{cert.instituicao}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Cursos e aprimoramentos */}
        <div className="cursos-section">
          <h3>Cursos e Aprimoramentos Profissionais</h3>
          <div className="cursos-grid">
            {formacaoData.cursos.map((curso, index) => (
              <div key={index} className="curso-pill">
                <span className="curso-numero">{index + 1}</span>
                {curso}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
