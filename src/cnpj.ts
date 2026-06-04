const CACHE = new Map<string, unknown>();

const holder = { lastReceitaWSRequest: 0 };

async function sleepReceitaWS() {
  const agora = Date.now();
  const diff = agora - holder.lastReceitaWSRequest;
  const esperaMinima = 2000;
  if (diff < esperaMinima) {
    await new Promise((r) => setTimeout(r, esperaMinima - diff));
  }
  holder.lastReceitaWSRequest = Date.now();
}

export function formatarCNPJ(cnpj: string): string {
  return cnpj.replace(/[^\d]/g, "");
}

export function validaCNPJ(input: string): void {
  const limpo = input.replace(/[^\d]/g, "");
  if (limpo.length !== 14) {
    throw new Error(
      `CNPJ inválido. Você passou ${limpo.length} números, mas precisa de 14.`
    );
  }
  if (/(\d)\1{13}/.test(limpo)) {
    throw new Error("CNPJ com todos os dígitos iguais não é válido.");
  }
}

export async function consultarCNPJ(cnpj: string) {
  const limpo = formatarCNPJ(cnpj);
  const cacheKey = `cnpj:${limpo}`;

  if (CACHE.has(cacheKey)) {
    return CACHE.get(cacheKey);
  }

  await sleepReceitaWS();

  const res = await fetch(`https://receitaws.com.br/v1/cnpj/${limpo}`, {
    headers: {
      "User-Agent": "mcp-server-brasil/1.0",
    },
  });

  if (!res.ok) {
    if (res.status === 429) {
      throw new Error(
        "ReceitaWS ficou pistola com tanto request. Tenta de novo daqui a pouco."
      );
    }
    if (res.status === 404) {
      throw new Error("CNPJ não encontrado na base. Será que esse CNPJ existe mesmo?");
    }
    throw new Error(`Erro na ReceitaWS: ${res.status} ${res.statusText}`);
  }

  const data = (await res.json()) as any;

  if (data.status === "ERROR") {
    throw new Error(`ReceitaWS: ${data.message || "CNPJ inválido"}`);
  }

  const result = {
    cnpj: data.cnpj,
    razao_social: data.nome,
    nome_fantasia: data.fantasia || null,
    situacao: data.situacao,
    data_abertura: data.abertura,
    natureza_juridica: data.natureza_juridica,
    capital_social: data.capital_social,
    atividade_principal: data.atividade_principal?.[0]?.text || null,
    endereco: {
      logradouro: data.logradouro || null,
      numero: data.numero || null,
      complemento: data.complemento || null,
      bairro: data.bairro || null,
      cidade: data.municipio || null,
      estado: data.uf || null,
      cep: data.cep || null,
    },
    telefone: data.telefone || null,
    email: data.email || null,
    sociedades: (data.qsa || []).map((s: any) => ({
      nome: s.nome,
      qualificacao: s.qual,
    })),
    ultima_atualizacao: data.ultima_atualizacao,
  };

  CACHE.set(cacheKey, result);
  return result;
}
