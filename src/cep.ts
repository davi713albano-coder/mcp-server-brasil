const CACHE = new Map<string, unknown>();

export function validaCEP(input: string): void {
  const limpo = input.replace(/[^\d]/g, "");
  if (limpo.length !== 8) {
    throw new Error(
      `CEP inválido. Você passou ${limpo.length} números, mas precisa de 8. Ex: 01001000 ou 01001-000`
    );
  }
}

export async function consultarCEP(cep: string) {
  const limpo = cep.replace(/[^\d]/g, "");
  const cacheKey = `cep:${limpo}`;

  if (CACHE.has(cacheKey)) {
    return CACHE.get(cacheKey);
  }

  const res = await fetch(`https://viacep.com.br/ws/${limpo}/json/`, {
    headers: {
      "User-Agent": "mcp-server-brasil/1.0",
    },
  });

  if (!res.ok) {
    throw new Error(`ViaCEP retornou ${res.status} ${res.statusText}`);
  }

  const data: any = await res.json();

  if (data.erro) {
    throw new Error("CEP não encontrado. Verifica se o CEP tá certo aí.");
  }

  const result = {
    cep: data.cep,
    logradouro: data.logradouro || null,
    complemento: data.complemento || null,
    bairro: data.bairro || null,
    cidade: data.localidade,
    estado: data.estado,
    uf: data.uf,
    ibge: data.ibge,
    ddd: data.ddd,
  };

  CACHE.set(cacheKey, result);
  return result;
}
