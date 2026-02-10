/**
 * @component Footer
 * @description Rodapé com informações legais, contato e links importantes
 */

import { advogadoData, linkData } from '../data/contentData';
import '../styles/footer.css';

export default function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        {/* Coluna 1 - Informações do Advogado */}
        <div className="footer-coluna">
          <h4>Sobre</h4>
          <p>{advogadoData.nome}</p>
          <p className="footer-oab">{advogadoData.oab}</p>
          <p className="footer-especialidade">
            Especialista em {advogadoData.especialidadePrincipal.toLowerCase()}
          </p>
        </div>

        {/* Coluna 2 - Links Rápidos */}
        <div className="footer-coluna">
          <h4>Links Rápidos</h4>
          <ul className="footer-links">
            <li><a href="#sobre">Sobre o Advogado</a></li>
            <li><a href="#areas">Áreas de Atuação</a></li>
            <li><a href="#formacao">Formação</a></li>
            <li><a href="#depoimentos">Depoimentos</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </div>

        {/* Coluna 3 - Contato */}
        <div className="footer-coluna">
          <h4>Contato</h4>
          <ul className="footer-contato">
            <li>
              <a href={`tel:${advogadoData.telefone.replace(/\D/g, '')}`}>
                ☎ {advogadoData.telefone}
              </a>
            </li>
            <li>
              <a href={linkData.whatsapp_link} target="_blank" rel="noopener noreferrer">
                💬 {advogadoData.whatsapp}
              </a>
            </li>
            <li>
              <a href={linkData.email_mailto}>
                ✉ {advogadoData.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Coluna 4 - Redes Sociais */}
        <div className="footer-coluna">
          <h4>Redes Sociais</h4>
          <div className="footer-sociais">
            {linkData.instagram !== '#' && (
              <a href={linkData.instagram} target="_blank" rel="noopener noreferrer" className="social-link">
                📷 Instagram
              </a>
            )}
            {linkData.linkedin !== '#' && (
              <a href={linkData.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
                💼 LinkedIn
              </a>
            )}
            {linkData.facebook !== '#' && (
              <a href={linkData.facebook} target="_blank" rel="noopener noreferrer" className="social-link">
                f Facebook
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Linha divisória */}
      <div className="divisor"></div>

      {/* Footer bottom - Informações legais */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-legal">
            <p>
              © {anoAtual} {advogadoData.nome}. Todos os direitos reservados.
            </p>
            <p className="footer-disclaimer">
              Este site é meramente informativo. Nenhuma informação aqui contida constitui aconselhamento jurídico.
              Consulte sempre um profissional qualificado para questões legais.
            </p>
            <p className="footer-oab-disclaimer">
              {advogadoData.oab} | Inscrito no Conselho Nacional de Justiça
            </p>
          </div>

          {/* Links legais */}
          <div className="footer-legal-links">
            <a href="#" title="Política de Privacidade">Política de Privacidade</a>
            <span className="divider">•</span>
            <a href="#" title="Termos de Uso">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
