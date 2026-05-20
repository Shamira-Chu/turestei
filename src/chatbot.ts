// src/chatbot.ts
// Definição das interfaces para garantir a tipagem correta
export interface TuristeiRequest {
  chatInput: string;
}

export interface TuristeiResponse {
  output: string;
}

/**
 * Envia o texto de busca ou chat para o fluxo do n8n
 * @param mensagemTexto O texto digitado pelo usuário no site
 */
export async function enviarAoTuristei(mensagemTexto: string): Promise<string> {
  // Pegue a "Test URL" ou "Production URL" gerada dentro do seu nó Webhook no n8n
  const URL_WEBHOOK_N8N = 'http://localhost:5678/webhook-test/prompt-turismo';

  const payload: TuristeiRequest = {
    chatInput: mensagemTexto,
  };

  try {
    const response = await fetch(URL_WEBHOOK_N8N, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Erro na requisição: ${response.status} ${response.statusText}`);
    }

    const dados = await response.json();

    // O n8n pode retornar em vários formatos, vamos garantir a captura correta:
    if (dados && dados.output) {
      return dados.output;
    }
    if (Array.isArray(dados) && dados[0]?.output) {
      return dados[0].output;
    }
    if (typeof dados === 'string') {
      return dados;
    }
    if (dados && dados.response?.output) {
      return dados.response.output;
    }
    // Se chegou até aqui mas veio algum dado estranho, vamos ver no console o formato real
    console.log('Formato bruto recebido do n8n:', dados);
    return 'Roteiro recebido, mas formato inesperado.';

  } catch (error) {
    console.error('Falha ao conectar com o assistente Turistei:', error);
    return 'Desculpe, nosso assistente inteligente está temporariamente indisponível. Tente novamente em alguns instantes!';
  }
}
