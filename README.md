# Turistei — Inteligência Hiperlocal

Uma aplicação web moderna que combina **inteligência artificial com recomendações hiperlocais**. Descubra lugares interessantes em sua vizinhança e converse com nosso assistente inteligente.

## 🚀 Stack

- **Frontend:** React 19 + Vite + TypeScript
- **Styling:** Tailwind CSS + Motion
- **AI:** Google Gemini API
- **Orchestration:** n8n (webhooks)
- **Deployment:** Vercel

## 📋 Pré-requisitos

- Node.js 16+
- npm
- Conta no Vercel (para deploy)
- Chaves API: Google Gemini

## 🔧 Instalação Local

```bash
# Clone e instale
git clone https://github.com/seu-usuario/turistei.git
cd turistei
npm install

# Configure .env.local
echo "VITE_GEMINI_API_KEY=sua_chave_aqui" > .env.local

# Rode
npm run dev
```

Abre em http://localhost:5173

## 🚀 Deploy no Vercel

1. Push pro GitHub
2. Conecte ao Vercel
3. Configure variáveis de ambiente (Project Settings → Environment Variables)
4. Deploy automático!

```bash
# Ou via Vercel CLI
npm i -g vercel
vercel
```

## 📁 Estrutura

```
src/
├── components/        # Componentes React
│   ├── ChatBot.tsx
│   ├── Header.tsx
│   ├── PlaceCard.tsx
│   └── ...
├── App.tsx           # Componente principal
├── chatbot.ts        # Integração com n8n
├── data.ts          # Dados dos lugares
└── types.ts         # Tipos TypeScript
```

## 🤖 Como o Chat Funciona

1. Usuário digita no chat flutuante
2. Frontend envia POST para webhook n8n
3. n8n processa com Gemini API
4. Resposta retorna e é exibida

## 📝 Variáveis de Ambiente

| Variável | Obrigatória | Descrição |
|----------|------------|-----------|
| `VITE_GEMINI_API_KEY` | ✅ | Chave da API do Google Gemini |

## 🎨 Customização

- Cores: Veja `src/index.css` (tema Olive/Orange)
- Lugares: Edite `src/data.ts`
- Componentes: Personalize em `src/components/`

## 📞 Suporte

Dúvidas? Abra uma issue no GitHub!

---

**Turistei** © 2026 — Inteligência Hiperlocal para sua vizinhança
