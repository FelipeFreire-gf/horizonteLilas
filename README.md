# Horizonte Lilás

Site de conscientização, apoio para jovens e pesquisas científicas sobre respeito, igualdade, saúde, segurança e cidadania.

**Projeto Horizonte** — um projeto de alunos do ensino médio, apoiado por alunos da Engenharia de Software da Universidade de Brasília.

## Tecnologias

- [Next.js](https://nextjs.org)
- [Vercel](https://vercel.com) (deploy)

## Como rodar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Scripts disponíveis

```bash
npm run dev    # servidor de desenvolvimento
npm run build  # build de produção
npm run start  # servidor de produção
npm run lint   # verificação de código
```

## Deploy na Vercel

O projeto está na raiz do repositório. Ao importar na Vercel:

1. **Root Directory:** deixe vazio
2. **Framework Preset:** Next.js
3. **Output Directory:** deixe vazio (não use `.next` nem `public`)
4. Faça **Redeploy** sem cache

Se o build passar mas o site mostrar 404, quase sempre é o Framework Preset em "Other" ou Output Directory configurado errado.
