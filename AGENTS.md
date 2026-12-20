# clone-tabnews-ia

## Identidade

Implementação do TabNews (https://tabnews.com.br) para o curso.dev, como replicação de teste do Felipe Deschamps com uso de agentes de IA.

## Stack e estrutura

- Aplicação web com Next.js e React, usando JavaScript e CSS.
- Código da aplicação na pasta `app/` (`page.jsx`, `layout.jsx` e `globals.css`).
- Dependências e comandos definidos em `package.json`.

## Comandos

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a versão de produção.
- `npm start`: inicia o servidor de produção.

## Testes E2E

- Toda rota deve ter um teste E2E que faça uma requisição HTTP ao servidor real.
- O teste de cada rota deve exercitar o banco de dados real por meio da própria rota.
- Os E2E usam o PostgreSQL local configurado em `.env.development`, que deve estar ativo no Docker antes de `npm test`.
