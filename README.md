<div align="center">

# 🇧🇷 mcp-server-brasil

**MCP Server com ferramentas brasileiras: consulta de CNPJ, CEP e cotação de moedas**

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/davi713albano-coder/mcp-server-brasil?style=for-the-badge&color=gold)](https://github.com/davi713albano-coder/mcp-server-brasil/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/davi713albano-coder/mcp-server-brasil?style=for-the-badge&color=blueviolet)](https://github.com/davi713albano-coder/mcp-server-brasil/network)
[![GitHub Issues](https://img.shields.io/github/issues/davi713albano-coder/mcp-server-brasil?style=for-the-badge&color=red)](https://github.com/davi713albano-coder/mcp-server-brasil/issues)
[![Last Commit](https://img.shields.io/github/last-commit/davi713albano-coder/mcp-server-brasil?style=for-the-badge&color=green)](https://github.com/davi713albano-coder/mcp-server-brasil/commits/main)
[![Repo Size](https://img.shields.io/github/repo-size/davi713albano-coder/mcp-server-brasil?style=for-the-badge&color=orange)](https://github.com/davi713albano-coder/mcp-server-brasil)

---

</div>

## 📑 Índice

- [🤔 Por que eu fiz isso?](#-por-que-eu-fiz-isso)
- [✨ Features](#-features)
- [🛠️ O que ele faz](#️-o-que-ele-faz)
- [🚀 Quick Start](#-quick-start)
- [📦 Instalação](#-instalação)
- [🖥️ Usando com Claude Desktop](#️-usando-com-claude-desktop)
- [📖 Exemplos de retorno](#-exemplos-de-retorno)
- [🛠️ Tech Stack](#️-tech-stack)
- [🗺️ Roadmap](#️-roadmap)
- [🤝 Contribuição](#-contribuição)
- [📄 Licença](#-licença)

---

## 🤔 Por que eu fiz isso?

Cansado de ficar catando API brasileira na mão. Sério, toda vez que eu precisava consultar CNPJ num projeto freelancer, perdia uns 30 min configurando o fetch, tratando as respostas da ReceitaWS, lidando com o rate limit que ela tem... aí quando pensava que tava tudo certo, o CNPJ tinha ponto e vírgula e a API devolvia erro.

Então decidi montar um server MCP que faça isso tudo de uma vez, sem eu precisar lembrar que a ReceitaWS limita a 5 requests por minuto e dá timeout de graça.

O Claude Desktop agora resolve isso chamando uma ferramenta simples.

---

## ✨ Features

- 🔍 **Consulta CNPJ** — Dados completos da empresa via ReceitaWS
- 📮 **Consulta CEP** — Endereço completo via ViaCEP
- 💱 **Cotação USD/EUR** — Cotação atual do dólar e euro via AwesomeAPI
- ⚡ **Rápido** — Resposta em segundos
- 🛡️ **Validação** — Valida CNPJ e CEP antes de consultar
- 🤖 **Integração MCP** — Funciona com Claude Desktop e outros clientes MCP

---

## 🛠️ O que ele faz

Basicamente é um MCP server que expõe essas 3 ferramentas:

### `consulta_cnpj`

Consulta CNPJ e devolve:

- Razão social, nome fantasia, situação cadastral
- Capital social, atividade principal
- Endereço completo
- Sócios e suas qualificações

```json
{
  "cnpj": "00.000.000/0001-91"
}
```

### `consulta_cep`

Busca endereço pelo CEP. Aceita com ou sem hífen, porque ninguém quer lembrar se põe ou não.

```json
{
  "cep": "01001-000"
}
```

### `cotacao_dolar`

Devolve cotação atual do dólar e do euro em relação ao real. Sem parâmetros, é só chamar.

---

## 🚀 Quick Start

```bash
# Clone o repositório
git clone https://github.com/davi713albano-coder/mcp-server-brasil.git
cd mcp-server-brasil

# Instale as dependências
npm install

# Build
npm run build

# Execute
npm start
```

---

## 📦 Instalação

### 📋 Pré-requisitos

| Requisito | Versão | Badge |
|-----------|--------|-------|
| Node.js | ≥ 18.0 | [![Node.js](https://img.shields.io/badge/node-≥18.0-blue)](https://nodejs.org) |
| npm | ≥ 8.0 | [![npm](https://img.shields.io/badge/npm-≥8.0-brightgreen)](https://npmjs.com) |
| Git | ≥ 2.34 | [![Git](https://img.shields.io/badge/git-≥2.34-orange)](https://git-scm.com) |

### 🛠️ Instalação

```bash
# Clone o repositório
git clone https://github.com/davi713albano-coder/mcp-server-brasil.git
cd mcp-server-brasil

# Instale as dependências
npm install

# Build
npm run build
```

---

## 🖥️ Usando com Claude Desktop

Edite o `claude_desktop_config.json`:

**macOS:**
```
~/Library/Application Support/Claude/claude_desktop_config.json
```

**Windows:**
```
%APPDATA%/Claude/claude_desktop_config.json
```

Exemplo de config:

```json
{
  "mcpServers": {
    "brasil": {
      "command": "node",
      "args": [
        "/caminho/completo/ate/mcp-server-brasil/dist/index.js"
      ]
    }
  }
}
```

Pode ser via `npx` também, se publicar no npm:

```json
{
  "mcpServers": {
    "brasil": {
      "command": "npx",
      "args": ["mcp-server-brasil"]
    }
  }
}
```

---

## 📖 Exemplos de retorno

**CNPJ:**

```json
{
  "cnpj": "00.000.000/0001-91",
  "razao_social": "EMPRESA EXEMPLO LTDA",
  "nome_fantasia": "EXEMPLO",
  "situacao": "ATIVA",
  "capital_social": "R$ 1.000.000,00",
  "atividade_principal": "Comércio de Exemplo",
  "endereco": {
    "logradouro": "Rua Exemplo",
    "numero": "123",
    "cidade": "São Paulo",
    "estado": "SP",
    "cep": "01000-000"
  },
  "sociedades": [
    { "nome": "João Silva", "qualificacao": "Sócio-Administrador" }
  ]
}
```

**CEP:**

```json
{
  "cep": "01001-000",
  "logradouro": "Praça da Sé",
  "complemento": "lado ímpar",
  "bairro": "Sé",
  "cidade": "São Paulo",
  "estado": "São Paulo",
  "uf": "SP",
  "ibge": "3550308",
  "ddd": "11"
}
```

**Cotação:**

```json
{
  "dolar": {
    "moeda": "USD/BRL",
    "compra": 5.05,
    "venda": 5.06,
    "alta": 5.11,
    "baixa": 5.04,
    "variacao": -0.47,
    "atualizado_em": "01/01/2024, 15:30:00"
  },
  "euro": {
    "moeda": "EUR/BRL",
    "compra": 5.45,
    "venda": 5.46,
    "alta": 5.51,
    "baixa": 5.45,
    "variacao": 0.12,
    "atualizado_em": "01/01/2024, 15:30:00"
  }
}
```

---

## 🗂️ Estrutura do Projeto

```
📦 mcp-server-brasil
├── 📂 src/
│   ├── 📄 index.ts              # Servidor MCP principal
│   ├── 📄 cnpj.ts               # Consulta de CNPJ via ReceitaWS
│   ├── 📄 cep.ts                # Consulta de CEP via ViaCEP
│   └── 📄 cotacao.ts            # Cotação de moedas via AwesomeAPI
├── 📂 dist/                     # Código compilado
├── 📄 package.json
├── 📄 tsconfig.json
├── 📄 README.md
├── 📄 COMMITS.md
└── 📄 LICENSE
```

---

## 🛠️ Tech Stack

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![MCP SDK](https://img.shields.io/badge/MCP_SDK-1.0+-purple?style=flat-square)](https://github.com/modelcontextprotocol/sdk)

**APIs utilizadas:**
- [ReceitaWS](https://www.receitaws.com.br/) — Consulta de CNPJ
- [ViaCEP](https://viacep.com.br/) — Consulta de CEP
- [AwesomeAPI](https://economia.awesomeapi.com.br/) — Cotação de moedas

---

## 🗺️ Roadmap

- [x] ✅ Consulta de CNPJ
- [x] ✅ Consulta de CEP
- [x] ✅ Cotação de dólar e euro
- [x] ✅ Validação de CNPJ e CEP
- [ ] 🚧 Cache in-memory pra evitar rate limit da ReceitaWS
- [ ] 🚧 Consulta de CPF (com token apropriado, talvez)
- [ ] 🚧 Consulta de placas de veículo via API
- [ ] 🚧 Docker pra facilitar deploy
- [ ] 🚧 Testes unitários (quando der tempo)

---

## 🤝 Contribuição

Se quiser adicionar uma API nova, manda um PR que eu reviso rapidinho.

### 📌 Passo a passo

1. **Fork** este repositório
2. **Clone** seu fork: `git clone https://github.com/seu-usuario/mcp-server-brasil.git`
3. **Crie** uma branch: `git checkout -b feat/nova-api`
4. **Commit** suas mudanças: `git commit -m 'feat: adiciona consulta de CPF'`
5. **Push** para a branch: `git push origin feat/nova-api`
6. Abra um **Pull Request**

---

## 📄 Licença

MIT. Use à vontade, só não cobre por ele e fale que fez sozinho :P — veja [LICENSE](LICENSE) para mais detalhes.

---

## 👤 Autor

**davi713albano-coder**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/davi713albano-coder)

---

<div align="center">

⭐ **Se este projeto te ajudou, considere dar uma star!** ⭐

<p align="center">
  <sub>Feito com ❤️ e muito café. Mantido por <a href='https://github.com/davi713albano-coder'>@davi713albano-coder</a></sub>
</p>

</div>
