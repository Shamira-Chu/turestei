<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Turistei – Checkpoint AI & Web Application

Este projeto é o entregável para a disciplina de AI e Web Application do Prof. José Maia.

---

## 📌 Objetivo

**Turistei** é uma aplicação web que combina **inteligência artificial com recomendações hiperlocais**. A plataforma permite que usuários descubram lugares interessantes em sua vizinhança e façam perguntas a um assistente inteligente via chat, recebendo roteiros e dicas personalizadas em tempo real.

O objetivo é demonstrar a integração completa entre:
- 🎨 **Frontend moderno** (React + Vite)
- 🤖 **IA conversacional** (OpenAI GPT-4o-Mini)
- ⚙️ **Orquestração low-code** (n8n)

---

## 🚀 Como Instalar

### Pré-requisitos
- **Node.js** (v16+) e **npm**
- **Git**
- Uma conta no n8n (local ou cloud)
- Uma chave API da OpenAI

### Passo 1: Clonar e Instalar Dependências

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/turistei.git
cd Turistei-main

# Instale as dependências
npm install
```

### Passo 2: Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```bash
VITE_GEMINI_API_KEY=sua_chave_aqui
```

### Passo 3: Configurar n8n

1. Abra seu fluxo n8n
2. Configure um nó **Webhook** para receber requisições POST
3. Copie a URL do webhook gerada
4. Cole no arquivo `src/chatbot.ts` na variável `URL_WEBHOOK_N8N`

### Passo 4: Rodar o Projeto

```bash
# Inicie o servidor de desenvolvimento
npm run dev
```

O projeto abrirá em `http://localhost:5173` (ou a porta indicada no terminal).

---

## 📚 Teste a Aplicação

1. Abra a aplicação no navegador
2. Clique no botão 💬 (chat flutuante) no canto inferior direito
3. Digite uma pergunta sobre lugares, turismo ou dicas da vizinhança
4. Veja a IA responder em tempo real!

---

## 1. Jornada do Usuário

O usuário acessa o Turistei, navega pelas recomendações e pode interagir com o Assistente Turistei através de um chat flutuante. Ao digitar uma dúvida, o texto é enviado para um fluxo n8n, que utiliza IA (ex: OpenAI GPT-4o-Mini) para gerar respostas e roteiros personalizados, retornando a resposta diretamente na interface do chat.

**Fluxo completo:**
1. Usuário digita a dúvida no chat.
2. O front-end envia a mensagem para o webhook do n8n.
3. O n8n processa, consulta a IA e retorna a resposta.
4. O chat exibe a resposta ao usuário em tempo real.

## 2. Justificativa das Ferramentas

- **n8n:** Plataforma low-code para orquestrar requisições, centralizar lógica e gerenciar memória do chat de forma ágil.
- **OpenAI GPT-4o-Mini:** Modelo escolhido pela alta velocidade e baixo custo, ideal para respostas rápidas e contexto conversacional.
- **React + Vite:** Permite construção de interfaces modernas, responsivas e com ótima experiência de usuário.

## 3. Como a Solução foi Construída

- O front-end React possui um componente de chat flutuante, que consome a função `enviarAoTuristei`.
- Essa função faz um POST para o webhook do n8n, enviando a mensagem do usuário.
- O n8n recebe, processa e retorna a resposta da IA, que é exibida no chat.
- O código trata diferentes formatos de resposta do n8n para garantir robustez.

**Dica para apresentação:**
- Mostre o fluxo ao vivo: digite uma dúvida e mostre a resposta da IA.
- Apresente um print do mapa de nós do n8n (exemplo: todos os nós verdes, mostrando a lógica do fluxo).

---

## Estrutura do Projeto
- `src/components/ChatBot.tsx`: Chat flutuante integrado ao n8n.
- `src/chatbot.ts`: Função de integração com o webhook do n8n.
- `src/App.tsx`: Integração do chat e layout principal.

## Como rodar
1. Instale dependências: `npm install`
2. Configure sua chave Gemini e a URL do webhook n8n em `.env.local` e `chatbot.ts`.
3. Rode o projeto: `npm run dev`

---

**Turistei** – Inteligência Hiperlocal para sua vizinhança!
