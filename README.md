# Landing Page Premium para Advogados

Uma landing page moderna, responsiva e profissional para advogados, criada com **React** e **Vite**. Funcionalidades completas, design premium e otimizada para conversão.

## 🎯 Características

✅ **Design Premium** - Cores sóbrias, tipografia elegante e layout profissional  
✅ **Totalmente Responsivo** - Mobile-first, funciona em todos os dispositivos  
✅ **Componentes Reustilizáveis** - Estrutura escalável e fácil manutenção  
✅ **Código Comentado em Português** - Bem documentado e fácil de entender  
✅ **SEO Otimizado** - Meta tags, schema markup e boas práticas  
✅ **Acessibilidade** - WCAG compliant  
✅ **Performance** - Otimizado com Vite  

## 📋 Seções Incluídas

1. **Header Fixo** - Navegação intuitiva com menu mobile
2. **Hero Section** - Impactante primeira impressão com CTA claro
3. **Sobre** - Apresentação do advogado com estatísticas
4. **Áreas de Atuação** - Serviços prestados em cards interativos
5. **Formação** - Graduação, pós-graduação e certificações
6. **Diferenciais** - Pontos fortes do escritório
7. **Depoimentos** - Prova social com avaliações
8. **Como Funciona** - Timeline do processo de atendimento
9. **Contato** - Formulário e informações de contato
10. **Mapa** - Google Maps integrado
11. **Footer** - Links e informações legais
12. **Botão Flutuante WhatsApp** - CTA sempre visível

## 🚀 Como Usar

### Instalação

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

### Estrutura do Projeto

```
src/
├── components/           # Componentes React reutilizáveis
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Qualifications.jsx
│   ├── Differentials.jsx
│   ├── Testimonials.jsx
│   ├── Process.jsx
│   ├── Contact.jsx
│   ├── Maps.jsx
│   └── Footer.jsx
├── styles/              # Arquivos CSS modularizados
│   ├── global.css       # Estilos globais e variáveis
│   ├── header.css
│   ├── hero.css
│   ├── about.css
│   ├── services.css
│   ├── qualifications.css
│   ├── differentials.css
│   ├── testimonials.css
│   ├── process.css
│   ├── contact.css
│   ├── maps.css
│   └── footer.css
├── data/
│   └── contentData.js   # Dados estáticos - customize aqui!
└── App.jsx              # Componente raiz
```

## 🎨 Personalização

Todos os dados da landing page podem ser facilmente customizados no arquivo `src/data/contentData.js`:

```javascript
export const advogadoData = {
  nome: 'Dr. Rodrigo Ferreira Silva',
  oab: 'OAB/SP 123.456',
  especialidadePrincipal: 'Direito Civil e Empresarial',
  // ... mais dados
};
```

### Dados Customizáveis

- **Informações Pessoais** - Nome, OAB, especialidades
- **Contato** - Telefone, WhatsApp, email, endereço
- **Áreas de Atuação** - Adicione/remova serviços
- **Formação** - Graduação, especialização, certificações
- **Diferenciais** - Pontos fortes do escritório
- **Depoimentos** - Adicione depoimentos reais de clientes
- **Processo** - Etapas do atendimento
- **Cores** - Modifique as variáveis em `src/styles/global.css`

## 🎯 Paleta de Cores

- **Primária:** #001a4d (Azul-marinho)
- **Secundária:** #c9a961 (Dourado suave)
- **Preto:** #1a1a1a
- **Branco:** #ffffff
- **Cinza Claro:** #f5f5f5

Customize no arquivo: `src/styles/global.css`

## 📱 Responsividade

Totalmente otimizado para:
- 📱 Smartphone (320px - 480px)
- 📱 Tablet (481px - 768px)
- 🖥️ Desktop (769px - 1024px)
- 🖥️ Wide Desktop (1025px+)

## ⚖️ Conformidade Legal

- ✅ Compatível com Código de Ética da OAB
- ✅ Sem promessas de resultado
- ✅ Sem termos sensacionalistas
- ✅ Disclaimer legal incluído
- ✅ Política de Privacidade (customize conforme necessário)

## 🔧 Configuração Técnica

- **Framework:** React 18+
- **Build Tool:** Vite
- **CSS:** CSS3 com Flexbox e Grid
- **JavaScript:** ES6+
- **Responsivo:** Mobile-first

## 📊 SEO

Otimizado para mecanismos de busca:
- Meta tags descritivas
- Open Graph para redes sociais
- Schema markup estruturado
- URLs semânticas
- Headings hierárquicos
- ALT text em imagens

## 🚀 Deploy

### Opções Recomendadas

1. **Vercel**
   ```bash
   npm install -g vercel
   vercel
   ```

2. **Netlify**
   ```bash
   npm install -g netlify-cli
   netlify deploy
   ```

3. **GitHub Pages**
   - Push o repositório para GitHub
   - Configure GitHub Pages nas settings

## 📝 Licença

Este projeto é livre para ser customizado e utilizado por advogados e escritórios jurídicos.

## 💡 Dicas de Uso

1. **Atualize o arquivo `contentData.js`** com as informações do seu cliente
2. **Substitua as imagens placeholder** pelas fotos reais do advogado
3. **Customize as cores** de acordo com a identidade visual desejada
4. **Teste em dispositivos móveis** antes de publicar
5. **Configure Google Analytics** para acompanhar conversões
6. **Implemente integração de formulário** (Formspree, Netlify Forms, etc)

## 🤝 Suporte

Para dúvidas sobre como personalizar ou adicionar funcionalidades, consulte a documentação dos componentes comentados em português.

---

**Desenvolvido para advogados profissionais**
