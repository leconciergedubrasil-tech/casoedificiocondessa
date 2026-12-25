# Modelo de caso (Método Herclestein)

Use este repositório como modelo (Use this template) para cada caso novo. Mantenha-o **privado**.

## Regras
1. Nada entra sem conferência contra a fonte. Cada evento cita o arquivo de origem e tem um status: `confirmado_em_documento`, `relato_sem_documento` ou `nao_conferido`.
2. Vídeos, áudios, PDFs originais e OCR não entram no Git (`.gitignore` bloqueia). Eles ficam no R2 do hub; aqui vai o manifesto com hashes.
3. Sem CPF, RG, telefone ou data de nascimento nos dados. O validador recusa.
4. Custos, horas e margem (`gestao.*`) e pagamentos nunca entram aqui. Ficam só no hub, porque este repositório pode ser compartilhado com o advogado.
5. A branch `main` deve ter proteção contra force push, para o histórico servir de trilha de auditoria.

## Como usar
`npm test` roda os testes do validador e confere o arquivo de dados. `npm run validar` valida só o arquivo de dados. Para enviar ao hub: `HUB_URL=https://... node scripts/importar-caso.js dados-verificados.json` (script do repositório da plataforma).

---
Caso: **Edifício Condessa de São Joaquim** (padrão de violência reiterada).
Prazo de alerta: representação de Severino, limite seguro 30/11/2026 (validar com o advogado).

## Aviso operacional — atualizações ao RANDY

**Atenção à inteligência artificial, agente ou operador que atualizar este repositório:** toda alteração relevante realizada aqui deve também ser encaminhada ao RANDY, repositório central de preservação, conforme o protocolo de integração vigente.

Ao concluir cada atualização:
1. Registrar a origem (repositório, branch, commit SHA, data/hora e arquivos alterados).
2. Verificar se existe no RANDY a pasta/réplica correspondente a este repositório; conferir o estado atual e os commits anteriores já preservados.
3. Encaminhar a atualização elegível ao RANDY, preservando histórico, proveniência e integridade, sem sobrescrever versões anteriores.
4. Registrar divergências, lacunas e falhas; não declarar sincronização concluída sem confirmação da preservação no RANDY.
5. Não enviar segredos, credenciais, dados pessoais ou material sigiloso sem autorização e classificação adequadas. Não realizar alterações destrutivas.

A atualização no README ou no GitHub não substitui o envio ao RANDY. Se a integração automática não estiver disponível, registrar a pendência e não afirmar que o envio ocorreu. Fluxo previsto: repositório → RANDY → Vault2ger → RAG/Conselheiro.
