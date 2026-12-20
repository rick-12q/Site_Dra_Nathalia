# Dra. Nathália Haddad — Dermatologia & Estética

Website institucional frontend em React + Vite.

## Executar localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

## Estrutura

- `src/App.jsx`: páginas.
- `src/components.jsx`: cabeçalho, rodapé, CTA, componente de foto e motor de animações.
- `src/particles.js`: animação em partículas da página Como funciona.
- `src/fotos.js`: **todas as fotos do site em um só lugar.**
- `src/data.js`: conteúdo, tratamentos, avaliações e dados de contato.
- `src/styles.css`: identidade visual, responsividade e animações.
- `index.html`: metadados e tipografia.

Projeto exclusivamente frontend. Os agendamentos direcionam ao WhatsApp; não há backend, autenticação ou banco de dados.

## Trocar fotos

Solte as fotos em `public/fotos/` com os nomes listados em `public/fotos/LEIA-ME.md` (ex.: `hero.jpg`). O site usa automaticamente; enquanto faltar alguma, aparece a foto de exemplo. Para outro nome ou um link, edite `src/fotos.js`.