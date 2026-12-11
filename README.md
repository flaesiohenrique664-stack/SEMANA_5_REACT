# ExplorAí — Aplicação SPA com React Router

Projeto acadêmico desenvolvido com **React**, **React Router DOM**, **Vite** e **Tailwind CSS**. A aplicação simula um guia de destinos do Maranhão e demonstra navegação entre páginas sem recarregar o navegador.

## Funcionalidades

- Página inicial com apresentação e destinos em destaque.
- Página de listagem com busca por nome/local e filtro por categoria.
- Página dinâmica de detalhes em `/item/:id`.
- Barra de navegação fixa no topo com `NavLink` e estilo para rota ativa.
- Layout compartilhado com `Outlet`.
- Página 404 para endereços inexistentes.
- Layout responsivo para celular, tablet e desktop.

## Tecnologias

- React 18
- React Router DOM 6
- Vite
- Tailwind CSS 3

## Como executar

É necessário ter Node.js instalado. Dentro da pasta do projeto, execute:

```bash
npm install
npm run dev
```

Abra o endereço local exibido pelo Vite (normalmente `http://localhost:5173`).

Para verificar a compilação:

```bash
npm run build
npm run preview
```

## Rotas da aplicação

| Rota | Página | Descrição |
|---|---|---|
| `/` | Home | Apresentação e destinos em destaque |
| `/listagem` | Listagem | Catálogo com busca e filtro |
| `/item/:id` | Detalhes | Detalhes do destino identificado pelo ID |
| `*` | Não encontrada | Página de erro 404 |

Exemplos de rotas dinâmicas: `/item/1`, `/item/2` e `/item/3`.

## Estrutura do projeto

```text
src/
├── App.jsx
├── main.jsx
├── index.css
├── data/
│   └── itens.js
├── components/
│   ├── Layout.jsx
│   ├── NavBar.jsx
│   └── ItemCard.jsx
└── pages/
    ├── Home.jsx
    ├── Listagem.jsx
    ├── Detalhes.jsx
    └── NaoEncontrada.jsx
```

## Parte 1 — Configuração do React Router

O `BrowserRouter` envolve a aplicação em `main.jsx`. Dentro de `App.jsx`, `Routes` agrupa as rotas e cada `Route` associa um caminho a um componente de página. O pacote `react-router-dom` está declarado nas dependências do projeto.

## Parte 2 — Aplicação multi-páginas

As páginas `Home`, `Listagem` e `Detalhes` foram criadas como componentes separados. O componente `Layout` contém a `NavBar`, o rodapé e o `Outlet`, que renderiza a página correspondente à rota filha. A `NavBar` utiliza `NavLink` para identificar a rota atual e aplicar uma classe visual de ativo. A navegação acontece no cliente, sem recarregar toda a página.

## Parte 3 — Rota dinâmica e useParams

A rota `/item/:id` recebe um parâmetro dinâmico. Na página `Detalhes`, o hook `useParams()` captura o valor de `id` diretamente da URL. Esse identificador é usado para localizar o destino correspondente e exibir suas informações. Se o ID não existir, a aplicação mostra uma mensagem de destino não encontrado.

## Parte 4 — Reflexão

**Qual a diferença entre o roteamento tradicional do HTML (vários arquivos .html) e o roteamento de uma SPA (Single Page Application) com React Router?**

No roteamento tradicional, cada página costuma corresponder a um arquivo HTML diferente. Quando o usuário acessa outro endereço, o navegador faz uma nova requisição ao servidor e normalmente recarrega a página inteira.

Em uma SPA com React Router, a aplicação carrega inicialmente um único documento HTML. A partir daí, o React Router interpreta a URL e renderiza o componente correspondente sem precisar recarregar todo o documento. Isso torna a navegação mais fluida, permite compartilhar layouts entre páginas e facilita a criação de interfaces dinâmicas. Mesmo sem recarregar a página inteira, a URL é atualizada e pode representar rotas e parâmetros, como `/item/2`.

## Publicar no GitHub

1. Crie um repositório no GitHub com o nome `explorador-spa-react`.
2. Extraia os arquivos deste projeto para uma pasta no computador.
3. Abra o terminal dentro da pasta e execute:

```bash
git init
git add .
git commit -m "Cria SPA com React Router"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/explorador-spa-react.git
git push -u origin main
```

4. Substitua `SEU-USUARIO` pelo seu usuário do GitHub.
5. Copie o link do repositório e inclua-o na entrega da atividade.

> Observação: os destinos são dados demonstrativos mantidos em um arquivo local; o projeto não utiliza API ou banco de dados.
