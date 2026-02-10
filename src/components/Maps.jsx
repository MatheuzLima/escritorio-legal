/**
 * @component Maps
 * @description Componente com mapa integrado do Google Maps
 */

import { advogadoData } from '../data/contentData';
import '../styles/maps.css';

export default function Maps() {
  return (
    <section className="secao maps">
      <div className="maps-container">
        {/* Informações do escritório */}
        <div className="maps-info">
          <h2>Localização do Escritório</h2>
          <p className="maps-endereco">
            <strong>{advogadoData.endereco}</strong>
          </p>
          <p className="maps-complemento">{advogadoData.complemento_endereco}</p>
        </div>

        {/* Google Maps embed */}
        <div className="maps-iframe-container">
          <iframe
            src={advogadoData.mapa_url}
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização do Escritório"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
