# Sugestão de histórico de commits

Aqui está a lista de commits que simula como eu desenvolvi esse projeto — passo a passo, com erros e aprendizados reais:

---

1. `chore: setup inicial do projeto com typescript e mcp sdk`
   - Criação do package.json, tsconfig.json e estrutura de pastas
   - Instalação do @modelcontextprotocol/sdk

2. `feat: estrutura base do servidor MCP`
   - Implementação do Server com StdioServerTransport
   - Listagem de ferramentas (vazio por enquanto)

3. `feat: consulta de CEP via ViaCEP funcionando`
   - Implementação do método consulta_cep
   - Validação básica de CEP (8 dígitos)
   - Tratamento de CEP não encontrado

4. `feat: adiciona consulta de CNPJ usando ReceitaWS`
   - Implementação do método consulta_cnpj
   - Parse do JSON da ReceitaWS
   - Inclusão de sócios e qualificações

5. `fix: CNPJ com pontuação tava quebrando a requisição`
   - Adicionada função formatarCNPJ() para limpar pontos, barras e hífen
   - Mesmo fix aplicado no CEP pra lidar com hífen

6. `fix: rate limit da ReceitaWS batendo com requests rápidos`
   - Adicionado sleep de 2s entre requests pra ReceitaWS
   - A ReceitaWS limita a ~5 req/min, então o delay é necessário

7. `feat: cotação do dólar e euro via AwesomeAPI`
   - Implementação do método cotacao_dolar
   - Retorna compra, venda, alta, baixa e variação

8. `refactor: centraliza validações e melhora mensagens de erro`
   - Funções validaCNPJ e validaCEP lançam exceções com mensagens claras
   - Erros retornados ao usuário em português

9. `feat: cache simples em memória`
   - Adicionado Map<string, unknown> pra cachear CEP e CNPJ
   - Evita bater rate limit nas APIs externas

10. `docs: readme com instruções de instalação e config no Claude Desktop`
    - Escrito em tom informal
    - Exemplos de retorno de cada ferramenta

11. `chore: adiciona .gitignore e licença MIT`
    - Nada de segredo aqui, só o básico
