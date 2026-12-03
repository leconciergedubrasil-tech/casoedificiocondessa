# Errata e pendências do pacote de fechamento — Fase I (v3.1.2)

**Data-base:** 03/12/2026. **Status:** pacote **não pronto para envio** até a resolução dos itens 1 a 8.

**Verificado contra:** `02-cronologia/inventario-fontes.csv` (77 linhas), `manifesto-evidencias.csv` (29 arquivos), `05-relatos-e-testemunhas/`, o BO II3218 (2ª edição) e o Diagnóstico assinado, ambos anexados nesta conversa.

## A. Corrigir antes do envio

1. **"Vídeo da loja — 12.311.932 B / SHA 62752f91…" (03, §3):** o arquivo é `WhatsApp Video 2026-09-15 at 11.09.00.mp4`, do dia 15/09. O inventário e o manifesto marcam esse vídeo como **não recebido**. Não é vídeo da loja. Corrigir no documento 03 e no 01, §5.

2. **Três clipes de 28/08 "recebidos por WhatsApp em 08/09" (03, §3):** o manifesto os lista como `WhatsApp Video 2026-09-08 at 11.21.08` (pasta "28ago26 - confusão com apto. 23"), com upload **pendente**. O inventário não os contém, e a dossiê v3.1 os registra como não recebidos. A sua informação é de que há 2 vídeos, não 3. **Decidir** se os três clipes estão em posse do escritório antes de qualquer texto sobre eles.

3. **Período da conversa do síndico (01, §5; 03, §6; 05, §1):** o pacote diz "11/09 a 28/10/2026". A exportação no repositório vai de **11/09/2026 a 25/11/2026**. Corrigir.

4. **"BO II2145 edição 3" (01, §8; 04, §2 e §5):** o BO II2145 não está entre os arquivos desta conversa, e a edição não pôde ser verificada. Confirmar no PDF antes de afirmar qualquer edição.

5. **Versão 3.1.1 (01, §12):** o pacote afirma que a 3.1.1 foi preservada como histórico. No repositório existem as versões 2, 3 e 3.1, e não a 3.1.1. Ou se localiza a 3.1.1 no histórico, ou o controle de versão do pacote é corrigido.

6. **Manifesto de 29 arquivos (01, §10; 03, §4) versus inventário de 77 linhas:** o pacote não explica a relação entre os dois. Deve-se dizer que o manifesto é o índice dos arquivos no R2 e o inventário é o acervo local com hash, ou reconciliar os números.

7. **Escopo — avaliação de riscos (tratado na v3.1.3):** incluído registro factual no Termo (06) e na Carta (07). A avaliação de relevância cabe ao advogado. Texto original: a proposta de 15/09 e a mensagem de 14/09 prometem avaliação preliminar de riscos (criminal, civil e condominial) e recomendações. O Diagnóstico assinado em 30/09 não contém esses itens e declara, em "Limites", que não compreende consultoria jurídica nem parecer. O Termo (06) e a Carta (07) não tratam dessa diferença. Ela deve constar expressamente no Termo, ou o cliente deve ser informado por escrito. **Decisão do consultor.**

8. **Contratante (proposta de 15/09) — informado pelo consultor:** o consultor pediu que o ponto seja tratado como encerrado do lado do contratante; o pagamento e o RPA estão em nome da pessoa física, conforme os documentos. Registro factual mantido, sem conclusão. Texto original: a proposta indica "Giovanella Huxleer Sociedade Médica Ltda." como prestador, mas o RPA foi emitido à pessoa física e o Diagnóstico assinado é do consultor pessoa física. O pacote não menciona o erro. **Decidir** se o registro entra no Termo.

## B. Interlocução e conflito de interesse (para decisão, não para correção automática)

9. **Leandro como interlocutor e como vítima:** a Carta (07) se dirige a "Prezado Leandro". O Relatório (01, §1) indica "Leandro / LSR Assessoria" como interlocução operacional. O BO II3218 (2ª edição, anexado) registra Leandro como **vítima e advogado**, e o histórico de edições mostra "Advogado incluído" e "Autor excluído". Porém o bloco "Autor" da própria 2ª edição ainda traz o nome de Victor. O pacote deve descrever essa situação como consta no documento, sem afirmar nem que o autor foi excluído nem que foi mantido. Também deve ser tratado o fato de que a mesma pessoa é vítima em um BO e interlocutora/decisora do condomínio.

## C. Verificado e consistente

- **Vídeo de 25/08** (`25ago2026.mp4`, 265.243 B) e **vídeo de 01/06 13.13.14** (2.764.894 B): tamanho e SHA-256 batem com o manifesto.
- **Vídeo de 22/12/2025** (CFTV, 35,3 s): o horário do BO (12h30) diverge do carimbo do vídeo (13h30:02 a 13h30:17). O pacote registra isso corretamente.
- **Advertência de 01/09:** dois PDFs de 51.368 B com hashes distintos, registrados no inventário e no manifesto.
- **Valores de pagamento:** não há valores em nenhum documento de pasta compartilhada, após a movimentação da conversa do síndico para o back office (ver registro no commit).

## D. Pendências de acesso (dependem de terceiros)

- Exportação original das câmeras da loja (28/08) e do DVR (28/08 e 07/09), com hash.
- Três relatos de moradores de 07/09 (21, 80 e 84).
- Laudo IML 555577/2025.
- Edição 2 do BO II2145.
- Vídeos de 08/09 e 15/09 que estão na plataforma e não foram recebidos.

## E. Ameaças e boletins (incluídos na v3.1.3)

Todos os boletins de ameaça devem constar do acervo, independentemente da função da pessoa ameaçada (síndico, administração, porteiro, zelador ou morador). Boletins identificados no acervo: Fabrício (IE7451), Severino (II2145), Leandro (II3218), Myrella (MZ0204), Wesley (MY5731), Yuri (NL8944), Amaury (NK8488).
