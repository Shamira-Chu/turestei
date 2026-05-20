# ✅ Checklist para Deploy no Vercel

## 1️⃣ Preparação Local

- [ ] Rodei o script `python copy_files.py` pra copiar os arquivos
- [ ] Rodei `npm install` pra instalar dependências
- [ ] Criei `.env.local` com minha chave Gemini API
- [ ] Testei localmente com `npm run dev` (deve rodar em http://localhost:5173)
- [ ] Testei o chat flutuante (deve conectar ao n8n)

## 2️⃣ Verificação de Dependências

- [ ] Não há nenhuma dependência de backend (Express foi removido ✅)
- [ ] Não há @types/node ou tsx (dev tools removidos ✅)
- [ ] Todas as dependências são frontend: React, Vite, Tailwind, Lucide, Motion

## 3️⃣ Código Fonte

- [ ] `src/App.tsx` - Componente principal (contém chat)
- [ ] `src/chatbot.ts` - Integração com n8n (NÃO tem Express, só fetch)
- [ ] `src/components/` - Todos os componentes React presentes
- [ ] `src/data.ts` - Dados dos lugares
- [ ] `src/index.css` - Estilos com Tailwind

## 4️⃣ Build & Deploy

- [ ] `npm run build` funciona sem erros
- [ ] Pasta `dist/` é gerada com sucesso
- [ ] GitHub repo atualizado e sincronizado
- [ ] Conectado ao Vercel (via GitHub)
- [ ] Variável `VITE_GEMINI_API_KEY` configurada no Vercel

## 5️⃣ Pós-Deploy

- [ ] App abrindo no https://seu-app.vercel.app
- [ ] Chat flutuante funcionando
- [ ] Variáveis de ambiente carregadas
- [ ] Sem erros no browser console
- [ ] Responsivo em mobile

## 🚀 Comando Final

```bash
npm run build && npm run preview
```

Se tudo passar, você tá pronto pro Vercel! 🎉
