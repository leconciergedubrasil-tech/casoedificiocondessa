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
