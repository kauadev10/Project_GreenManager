# 🌿 GreenManager - Gestão de Estoque Sustentável

## 📋 Descrição do Projeto
O **GreenManager** é uma aplicação web moderna desenvolvida para o gerenciamento de inventário de produtos ecologicamente corretos. O projeto foca em alta performance, acessibilidade (WCAG) e uma experiência de usuário fluida através do conceito de Single Page Application (SPA).

Este projeto foi desenvolvido como parte do trabalho acadêmico de Front-End, utilizando o ecossistema **React**.

## 🚀 Tecnologias Utilizadas
- **React 18**: Biblioteca principal para construção da UI via componentes.
- **Vite**: Build tool de última geração que oferece um servidor de desenvolvimento ultra-rápido.
- **TypeScript**: Adição de tipagem estática para maior segurança e produtividade.
- **React Router Dom**: Gerenciamento de rotas e navegação entre páginas.
- **Vitest & React Testing Library**: Ecossistema moderno para testes unitários focados no comportamento.
- **Lucide React**: Biblioteca de ícones leves e consistentes.

### Justificativa da Escolha
A escolha do **Vite + React + TypeScript** se justifica pela superioridade em performance (HMR instantâneo) e pela vasta adoção no mercado atual, superando o peso e a verbosidade do Angular para projetos que exigem agilidade e flexibilidade arquitetural.

## 🛠️ Instalação e Configuração

### Pré-requisitos
- Node.js (versão 18 ou superior)
- Gerenciador de pacotes (NPM ou Yarn)

### Passo a Passo
1. **Clonar/Extrair o projeto** no diretório desejado.
2. **Instalar dependências**:
   ```bash
   npm install
   ```
3. **Rodar o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```
   Acesse: `http://localhost:5173`
4. **Executar testes automatizados**:
   ```bash
   npm run test
   ```
5. **Gerar Build de Produção**:
   ```bash
   npm run build
   ```

## 📂 Arquitetura de Pastas
```text
src/
├── hooks/      # Hooks customizados para lógica de estado/side-effects
├── pages/      # Componentes de página (Dashboard, Detalhes)
├── services/   # Camada de serviço e integração com API
├── test/       # Configuração e arquivos de testes unitários
├── App.tsx     # Definição de rotas e layout global
└── main.tsx    # Ponto de entrada da aplicação
```

## ♿ Acessibilidade e Design
- Uso de **Tags Semânticas** (header, main, footer, article, label).
- Contraste de cores validado para legibilidade.
- Estados de carregamento e erro informados via `aria-live` e `role="alert"`.
- Layout totalmente **responsivo** utilizando CSS Grid e Flexbox.