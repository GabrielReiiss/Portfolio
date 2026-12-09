# Portfólio · Gabriel Reis

Portfólio pessoal de **Gabriel Reis**, estudante de Engenharia de Software na PUC Minas e estagiário Full Stack na SimpleLab. Reúne meus principais projetos, experiências profissionais, habilidades e formação, em português e inglês.

🔗 **Acesse:** _em breve_

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)
![CSS](https://img.shields.io/badge/CSS-puro-1572B6?logo=css3&logoColor=white)

## Funcionalidades

- **Tema claro e escuro**, com a escolha salva no navegador
- **Português e inglês**, com troca de idioma sem recarregar a página
- **URLs limpas por seção** (`/projetos`, `/experiencia`, `/contato`...), que podem ser compartilhadas e funcionam com os botões de voltar e avançar do navegador
- **Layout responsivo**, com menu hambúrguer em telas de até 960px
- **Acessibilidade:** link "Pular para o conteúdo", navegação por teclado, rótulos ARIA e respeito à preferência de movimento reduzido
- **Currículo em PDF** disponível para download
- **Sem dependências além do React:** estilos em CSS puro, com variáveis para os temas

## Seções

| Seção | Conteúdo |
| --- | --- |
| Início | Apresentação, status atual e atalhos para contato e currículo |
| Projetos | Ajunta, AutoCustoms, RoçaTech e Lagzilla, com GIFs, tecnologias e tags |
| Experiência | Estágio Full Stack na SimpleLab e experiências na Sisloc |
| Sobre | Quem sou, o que faço e o que me interessa |
| Habilidades | Front-end, Back-end, Banco de Dados e Ferramentas |
| Formação | Engenharia de Software na PUC Minas |
| Contato | E-mail, LinkedIn e GitHub |

## Tecnologias

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- JavaScript e CSS puro
- Fontes [Inter](https://fonts.google.com/specimen/Inter) e [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk)

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org/) 20.19+ ou 22.12+.

```bash
git clone https://github.com/GabrielReiiss/Portfolio.git
cd Portfolio
npm install
npm run dev
```

O site abre em `http://localhost:5173`.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão final na pasta `dist/` |
| `npm run preview` | Abre localmente a versão gerada pelo build |

## Estrutura

```
Portfolio/
├── public/                 # Imagens, GIFs, foto, favicon e currículo
├── src/
│   ├── components/         # Uma seção da página por componente
│   ├── data/content.js     # Todos os textos, links e projetos (PT e EN)
│   ├── styles/global.css   # Estilos, temas e responsividade
│   ├── utils/              # Navegação por URL e caminho dos arquivos
│   ├── App.jsx             # Monta a página, o tema e o idioma
│   └── main.jsx
├── index.html
├── vercel.json             # Redireciona as URLs das seções na Vercel
└── vite.config.js
```

## Como editar o conteúdo

Todo o conteúdo fica em [`src/data/content.js`](src/data/content.js), sem precisar mexer nos componentes.

- **Dados pessoais e links:** objeto `profile`
- **Textos da página:** objeto `content`, com as versões `pt` e `en`
- **Projetos:** lista `projects`. Cada projeto aceita:

| Campo | Descrição |
| --- | --- |
| `image` | Nome do arquivo na pasta `public/` |
| `tech` | Lista de tecnologias exibidas no card |
| `background` | Cor ou gradiente de fundo atrás da imagem (opcional) |
| `fit` | Ajuste da imagem: `contain` (padrão, sem cortes) ou `cover` (opcional) |
| `pt` / `en` | `name`, `desc` e, opcionalmente, `tag` e `highlight` |

Imagens, GIFs e o currículo ficam na pasta `public/` e são referenciados apenas pelo nome do arquivo.

## Deploy

O build funciona tanto na raiz de um domínio quanto em subpastas.

- **Vercel:** importe o repositório. O `vercel.json` já faz as URLs das seções funcionarem ao recarregar a página.
- **GitHub Pages:** publique o conteúdo da pasta `dist/`. O build gera um `404.html` para que as URLs das seções também funcionem.

## Contato

- [LinkedIn](https://www.linkedin.com/in/gabriel-reis-725908345/)
- [GitHub](https://github.com/GabrielReiiss)
