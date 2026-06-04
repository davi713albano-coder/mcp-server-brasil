#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  type Tool,
} from "@modelcontextprotocol/sdk/types.js";
import { consultarCNPJ, validaCNPJ } from "./cnpj.js";
import { consultarCEP, validaCEP } from "./cep.js";
import { consultarCotacao } from "./cotacao.js";

const TOOLS: Tool[] = [
  {
    name: "consulta_cnpj",
    description:
      "Consulta dados de empresa pelo CNPJ (ReceitaWS). Retorna razão social, " +
      "atividade principal, capital social, situação, endereço, sócios etc.",
    inputSchema: {
      type: "object",
      properties: {
        cnpj: {
          type: "string",
          description:
            "CNPJ da empresa. Aceita com ou sem pontuação. Ex: 00000000000191 ou 00.000.000/0001-91",
        },
      },
      required: ["cnpj"],
    },
  },
  {
    name: "consulta_cep",
    description:
      "Consulta endereço pelo CEP usando ViaCEP. Retorna logradouro, bairro, cidade, estado.",
    inputSchema: {
      type: "object",
      properties: {
        cep: {
          type: "string",
          description:
            "CEP com ou sem hífen. Ex: 01001000 ou 01001-000",
        },
      },
      required: ["cep"],
    },
  },
  {
    name: "cotacao_dolar",
    description: "Cotação atual do dólar e euro em relação ao BRL (AwesomeAPI).",
    inputSchema: {
      type: "object" as const,
      properties: {},
    },
  },
];

const server = new Server(
  {
    name: "mcp-server-brasil",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools: TOOLS };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "consulta_cnpj": {
        const raw = (args?.cnpj as string) || "";
        if (!raw.trim()) {
          return {
            content: [{ type: "text", text: "E aí, cadê o CNPJ?" }],
            isError: true,
          };
        }
        validaCNPJ(raw);
        const result = await consultarCNPJ(raw);
        return {
          content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
        };
      }

      case "consulta_cep": {
        const raw = (args?.cep as string) || "";
        if (!raw.trim()) {
          return {
            content: [{ type: "text", text: "E aí, cadê o CEP?" }],
            isError: true,
          };
        }
        validaCEP(raw);
        const result = await consultarCEP(raw);
        return {
          content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
        };
      }

      case "cotacao_dolar": {
        const result = await consultarCotacao();
        return {
          content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
        };
      }

      default: {
        return {
          content: [{ type: "text", text: `Ferramenta desconhecida: ${name}` }],
          isError: true,
        };
      }
    }
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Erro desconhecido";
    return {
      content: [{ type: "text", text: `Erro: ${msg}` }],
      isError: true,
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("mcp-server-brasil rodando via stdio");
}

main().catch((err) => {
  console.error("Erro fatal ao iniciar:", err);
  process.exit(1);
});
