# TKD Academy SaaS

Fundação experimental, não pronta para produção. O site legado permanece na raiz do repositório.

## Desenvolvimento
Use Node 22 e pnpm 10. Dentro de `saas/`:

1. Execute `pnpm install`.
2. Configure PostgreSQL e um realm Keycloak com um cliente de login separado da API. Configure o mapper de audiência para incluir `tkd-api` no access token.
3. Exporte as variáveis de `.env.example` no processo da API, ajustando os endereços e credenciais. O exemplo usa endereços locais.
4. Execute `pnpm --filter @tkd/api db:deploy` e depois `pnpm dev`.

Web na porta 3000. API na porta 3001. Use `GET /v1/health` para verificar o processo e `/docs` para consultar o Swagger em desenvolvimento.

### Identidade e academias

A API valida access tokens Keycloak assinados com RS256, com emissor, audiência, validade e tipo de token configurados. Para validar o fluxo com dados fictícios, crie uma academia, uma identidade (par `issuer` e `subject` do token) e o vínculo correspondente com `pnpm --filter @tkd/api exec prisma studio`. Os vínculos são a fonte dos papéis por academia.

- `GET /v1/academies` lista as academias da identidade autenticada.
- `GET /v1/academies/:academyId` consulta uma academia à qual a identidade está vinculada. Uma academia ausente ou sem vínculo retorna 404.

Execute `pnpm --filter @tkd/api test` para verificar o escopo das consultas de vínculo.

### Cadastro de alunos

`POST /v1/academies/:academyId/students` aceita apenas `{"name":"Nome do aluno"}`.
`GET /v1/academies/:academyId/students?offset=0` lista até 50 registros.
Proprietários e instrutores podem usar essas rotas na própria academia. Aplique a nova migração com `pnpm --filter @tkd/api db:deploy`.

## Próximas entregas
1. Tela de login, MFA no provedor e rotas com permissões por papel.
2. Vínculos de responsáveis, interface de cadastro e testes de integração com PostgreSQL.
3. Migração autorizada do conteúdo legado, avaliações com publicação docente e gamificação.
4. Graduações, frequência, planejamento e campeonatos com regras versionadas por entidade.
5. Financeiro por PSP, comunicação e IA RAG com fontes aprovadas.
6. CRM, contratos, loja, filiais e demais extensões.

## Segurança e privacidade
Não inserir dados reais nesta prévia. Identidade, autorização, criptografia, auditoria, backups, consentimentos e políticas de retenção ainda precisam ser implementados e testados. Dados de crianças exigem avaliação do melhor interesse; dados médicos devem ter acesso segregado. Ranking infantil não deve ser público. Não recomendar perda rápida de peso. IA não homologa graduação nem substitui professor. Nenhuma conformidade normativa ou LGPD é certificada por este código.
