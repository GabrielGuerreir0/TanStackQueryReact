# ReactProject

Aplicação exemplo em React + Vite que consome a API pública JSONPlaceholder e demonstra uso básico de cache com React Query.

## Visão geral

- Projeto criado com Vite + React.
- Usa [@tanstack/react-query] para gerenciamento de requisições e cache.
- Permite alternar entre endpoints (`posts`, `todos`, `users`) via botões na UI e exibe resultados em uma tabela simples.

## Tecnologias

- React
- Vite
- @tanstack/react-query
- Fetch API

## Como executar

1. Instale dependências:
   ```sh
   npm install
   ```
2. Rode em modo desenvolvimento:
   ```sh
   npm run dev
   ```
3. Abra no navegador: por padrão o servidor roda na porta definida em [vite.config.js](vite.config.js) (porta 8080).

## Estrutura principal

- `src/App.jsx` — provê o contexto do React Query via [`QueryClientProvider`](src/App.jsx).
- `src/page/Home/index.jsx` — página principal, controla a opção atual e chama a função [`fechData`](src/page/Home/index.jsx) para buscar dados.
- `src/components/Table/index.jsx` — renderiza os itens em cache obtidos via React Query.
- `src/components/Row/index.jsx` — renderiza as propriedades de cada item.
- `src/components/Button/index.jsx` — botão reutilizável para trocar endpoints.

Arquivos principais:

- [src/App.jsx](src/App.jsx)
- [src/page/Home/index.jsx](src/page/Home/index.jsx)
- [src/components/Table/index.jsx](src/components/Table/index.jsx)
- [src/components/Row/index.jsx](src/components/Row/index.jsx)
- [src/components/Button/index.jsx](src/components/Button/index.jsx)
- [vite.config.js](vite.config.js)
- [package.json](package.json)

## Comportamento e observações

- A função [`fechData`](src/page/Home/index.jsx) utiliza `fetch` para chamar `https://jsonplaceholder.typicode.com/${opt}` e incrementa um contador local (`count`) a cada requisição.
- React Query usa `queryKey: ["dados", option]` para diferenciar caches por endpoint. Ajuste `staleTime` e `cacheTime` em [src/page/Home/index.jsx](src/page/Home/index.jsx) conforme necessário.
- A UI é minimalista; a estilização está em `src/components/*/*.css`.

## Dicas de desenvolvimento

- Para forçar refetch ao trocar opção, pode chamar `refetch()` em [`Home`](src/page/Home/index.jsx) ou descomentar o trecho `refetch()` quando mudar `option`.
- Se quiser adicionar novos endpoints, crie um novo botão em [`Home`](src/page/Home/index.jsx) apontando para o nome do recurso da API.

## Licença

Projeto livre para uso pessoal e estudo.
