export async function consultarCotacao() {
  const res = await fetch(
    "https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL"
  );

  if (!res.ok) {
    throw new Error(`AwesomeAPI retornou ${res.status} ${res.statusText}`);
  }

  const data: any = await res.json();

  const toFloat = (str?: string) => {
    if (!str) return null;
    const n = parseFloat(str);
    return isNaN(n) ? null : n;
  };

  const fmtDate = (d?: string) => {
    if (!d) return null;
    const date = new Date(d);
    return isNaN(date.getTime()) ? null : date.toLocaleString("pt-BR");
  };

  return {
    dolar: {
      moeda: "USD/BRL",
      compra: toFloat(data["USDBRL"]?.bid),
      venda: toFloat(data["USDBRL"]?.ask),
      alta: toFloat(data["USDBRL"]?.high),
      baixa: toFloat(data["USDBRL"]?.low),
      variacao: toFloat(data["USDBRL"]?.pctChange),
      atualizado_em: fmtDate(data["USDBRL"]?.create_date),
    },
    euro: {
      moeda: "EUR/BRL",
      compra: toFloat(data["EURBRL"]?.bid),
      venda: toFloat(data["EURBRL"]?.ask),
      alta: toFloat(data["EURBRL"]?.high),
      baixa: toFloat(data["EURBRL"]?.low),
      variacao: toFloat(data["EURBRL"]?.pctChange),
      atualizado_em: fmtDate(data["EURBRL"]?.create_date),
    },
  };
}
