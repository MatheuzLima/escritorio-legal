/**
 * @component Contact
 * @description Seção de contato com formulário e informações de contato
 */

import { useState } from 'react';
import { advogadoData, contatoData, linkData } from '../data/contentData';
import '../styles/contact.css';

export default function Contact() {
  // Estado do formulário
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    mensagem: '',
  });

  const [enviando, setEnviando] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  // Atualizar valores do formulário
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Enviar formulário (integração com email service seria necessária)
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validação básica
    if (!formData.nome || !formData.email || !formData.mensagem) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setEnviando(true);

    // Simular envio (em produção, isso seria uma chamada para um backend)
    setTimeout(() => {
      console.log('Formulário enviado:', formData);
      setSucesso(true);
      setFormData({ nome: '', telefone: '', email: '', mensagem: '' });
      setEnviando(false);

      // Limpar mensagem de sucesso após 5 segundos
      setTimeout(() => setSucesso(false), 5000);
    }, 1000);
  };

  return (
    <section id="contato" className="secao contact secao-escura">
      <div className="container">
        {/* Título da seção */}
        <div className="secao-titulo">
          <h2>{contatoData.titulo}</h2>
          <p className="subtitulo">{contatoData.subtitulo}</p>
          <div className="barra-dourada"></div>
        </div>

        {/* Grid contato */}
        <div className="contact-grid">
          {/* Formulário */}
          <div className="contact-form-container">
            <h3>Envie uma Mensagem</h3>
            <p className="form-descricao">{contatoData.descricao}</p>

            {sucesso && (
              <div className="mensagem-sucesso">
                ✓ Mensagem enviada com sucesso! Entraremos em contato em breve.
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              {/* Campo Nome */}
              <div className="form-group">
                <label htmlFor="nome">Nome Completo *</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  placeholder="Seu nome"
                  required
                />
              </div>

              {/* Campo Email */}
              <div className="form-group">
                <label htmlFor="email">E-mail *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  required
                />
              </div>

              {/* Campo Telefone */}
              <div className="form-group">
                <label htmlFor="telefone">Telefone</label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                  placeholder="(11) 99999-9999"
                />
              </div>

              {/* Campo Mensagem */}
              <div className="form-group">
                <label htmlFor="mensagem">Mensagem *</label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  value={formData.mensagem}
                  onChange={handleChange}
                  placeholder="Descreva seu caso ou dúvida..."
                  rows="6"
                  required
                ></textarea>
              </div>

              {/* Botão enviar */}
              <button
                type="submit"
                className="btn-primario btn-enviar"
                disabled={enviando}
              >
                {enviando ? 'Enviando...' : 'Enviar Mensagem'}
              </button>
            </form>
          </div>

          {/* Informações de contato */}
          <div className="contact-info-container">
            <h3>Informações de Contato</h3>

            {/* Telefone */}
            <div className="contact-info-item">
              <div className="contact-icon">☎</div>
              <div className="contact-details">
                <h4>Telefone</h4>
                <a href={`tel:${advogadoData.telefone.replace(/\D/g, '')}`}>
                  {advogadoData.telefone}
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="contact-info-item">
              <div className="contact-icon">💬</div>
              <div className="contact-details">
                <h4>WhatsApp</h4>
                <a href={linkData.whatsapp_link} target="_blank" rel="noopener noreferrer">
                  {advogadoData.whatsapp}
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="contact-info-item">
              <div className="contact-icon">✉</div>
              <div className="contact-details">
                <h4>E-mail</h4>
                <a href={linkData.email_mailto}>
                  {advogadoData.email}
                </a>
              </div>
            </div>

            {/* Endereço */}
            <div className="contact-info-item">
              <div className="contact-icon">📍</div>
              <div className="contact-details">
                <h4>Endereço</h4>
                <p>{advogadoData.endereco}</p>
                <p className="endereco-complemento">{advogadoData.complemento_endereco}</p>
              </div>
            </div>

            {/* Horário */}
            <div className="contact-info-item">
              <div className="contact-icon">🕐</div>
              <div className="contact-details">
                <h4>Horário de Atendimento</h4>
                <p>{advogadoData.horario_atendimento}</p>
              </div>
            </div>

            {/* Botão WhatsApp destaque */}
            <a
              href={linkData.whatsapp_link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-destaque btn-whatsapp"
            >
              💬 Conversar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
