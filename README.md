# Blog Angular de Elton

Um blog moderno e interativo desenvolvido com **Angular 17**, TypeScript, e CSS3, apresentando boas práticas de desenvolvimento web.

## ✨ Características Principais

- **Componentes Reativos**: Usando Angular Components com property binding e event binding
- **Serviço de Blog**: BlogService para gerenciar dados de posts
- **Filtros Dinâmicos**: Filtrar posts por categoria e pesquisa em tempo real
- **Design Responsivo**: Layout mobile-first que se adapta a qualquer tela
- **Componentes Reutilizáveis**: 
  - Header com navegação responsiva
  - Hero Section com CTA
  - Post Card com hover interativo
  - Footer estruturado
- **Acessibilidade**: ARIA labels, semantic HTML5, focus management
- **Animações Suaves**: Transições CSS para melhor UX

## 🚀 Tecnologias Utilizadas

- **Angular 17** - Framework web moderno
- **TypeScript** - Tipagem estática
- **CSS3** - Estilos modernos com Flexbox e Grid
- **RxJS** - Programação reativa (preparado para expansão)

## 📁 Estrutura do Projeto

```
blog-angular/
├── components/
│   ├── header/           # Componente de cabeçalho com navegação
│   ├── hero/             # Seção hero com CTA
│   ├── post-card/        # Card individual de post
│   └── footer/           # Rodapé
├── services/
│   └── blog.service.ts   # Gerenciamento de dados de posts
├── models/
│   └── blog-post.model.ts # Interface de post
├── app.component.ts      # Componente raiz
├── app.module.ts         # Módulo principal
├── main.ts              # Arquivo de inicialização
├── index.html           # HTML base
└── styles.css           # Estilos globais
```

## 🎯 Funcionalidades

### 1. **Filtro de Posts**
- Filtrar por categoria (Frontend, Backend, Design)
- Pesquisa por título, excerpt e categoria
- Mensagem de "nenhum resultado" personalizada

### 2. **Componentes Interativos**
- Header com navegação responsiva e menu mobile
- Post cards com efeito hover
- Botão "Ler mais" que aparece ao passar o mouse
- CTA na seção hero com scroll suave

### 3. **Design Responsivo**
- Mobile-first approach
- Grid layout adaptativo
- Navegação mobile colapsável
- Tipografia responsiva

## 🔧 Como Iniciar

### Pré-requisitos
- Node.js 18+
- Angular CLI 17

### Instalação

```bash
# Clonar o repositório
cd "Blog Angular de Elton"

# Instalar dependências
npm install

# Iniciar o servidor de desenvolvimento
npm start
# ou
npm run dev  # abre automaticamente no navegador
```

### Build para Produção

```bash
npm run build:prod
```

O build otimizado estará em `dist/blog-angular/`

## 📝 Adicionando Novos Posts

Edite o `blog.service.ts` e adicione novos posts ao array `posts`:

```typescript
{
  id: 5,
  title: 'Seu Título',
  category: 'frontend', // ou 'backend', 'design'
  excerpt: 'Descrição breve do post',
  author: 'Seu Nome',
  date: 'dd de mês de 2026',
  content: 'Conteúdo completo do post...'
}
```

## 🎨 Personalização

### Cores
As cores principais estão definidas como variáveis CSS em `styles.css`:
- Primária: `#007bff` (azul)
- Herói gradiente: `#667eea` → `#764ba2`
- Fundo: `#f8f9fa`
- Texto: `#1a1a1a`

### Tipografia
- Font family: System fonts (SF Pro Display, Segoe UI, etc.)
- Peso principal: 400/600/700

## ♿ Acessibilidade

- Semântica HTML5 adequada
- ARIA labels em elementos interativos
- Focus management na navegação
- Contraste de cores WCAG AA compliant
- Teclado navegável

## 📱 Responsividade

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚀 Próximas Melhorias

- [ ] Sistema de comentários
- [ ] Paginação de posts
- [ ] Tags de posts
- [ ] Sistema de rating
- [ ] Newsletter subscription
- [ ] Modo escuro
- [ ] Integração com API
- [ ] Autenticação de usuário

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 👤 Autor

Blog desenvolvido por **Elton Tavares**
- [LinkedIn](https://www.linkedin.com/in/elton-tavares-21806b71/)

---

**Desenvolvido com ❤️ usando boas práticas de web moderno**
