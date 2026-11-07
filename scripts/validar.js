// Validador do arquivo de dados de um caso. Sem dependências. Uso: node scripts/validar.js [arquivo]
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const PREFIXOS = ['caso', 'intake', 'protocolo', 'matriz', 'preservacao', 'testemunhas', 'contradicoes', 'lacunas', 'counsel', 'evento', 'midia', 'inventario', 'executive'];
const STATUS = ['confirmado_em_documento', 'relato_sem_documento', 'nao_conferido'];
const ids = (c, g) => [...new Set(Object.keys(c).filter((k) => k.startsWith(`${g}.`)).map((k) => k.split('.')[1]))];

export function validarDados(dados) {
  const erros = [];
  const c = dados && dados.campos;
  if (!c || typeof c !== 'object' || Array.isArray(c)) return ['campos ausente ou inválido'];
  for (const k of Object.keys(c)) {
    if (!/^[A-Za-z][A-Za-z0-9_.-]{0,119}$/.test(k)) erros.push(`chave inválida: ${k}`);
    else if (!PREFIXOS.includes(k.split('.')[0])) erros.push(`prefixo não permitido (gestão e pagamento ficam só no hub): ${k}`);
  }
  const texto = JSON.stringify(c);
  if (/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/.test(texto)) erros.push('padrão de CPF encontrado');
  if (/\(\d{2}\)\s?9?\d{4}-?\d{4}/.test(texto)) erros.push('padrão de telefone encontrado');
  if (/\bRG\b/i.test(texto)) erros.push('menção a RG');
  if (/nascimento|dt\. de nasc/i.test(texto)) erros.push('data de nascimento');
  for (const n of ids(c, 'evento')) {
    if (!/^\d{4}-\d{2}(-\d{2})?$/.test(String(c[`evento.${n}.data`]))) erros.push(`evento ${n}: data inválida`);
    if (!c[`evento.${n}.titulo`]) erros.push(`evento ${n}: sem título`);
    if (!STATUS.includes(c[`evento.${n}.status`])) erros.push(`evento ${n}: status inválido`);
    const f = c[`evento.${n}.fonte`];
    if (!Array.isArray(f) || !f.length) erros.push(`evento ${n}: sem fonte`);
  }
  for (const n of ids(c, 'lacunas')) if (!/^[A-E]$/.test(String(c[`lacunas.${n}.tipo`]))) erros.push(`lacuna ${n}: tipo deve ser A a E`);
  for (const n of ids(c, 'contradicoes')) if (!c[`contradicoes.${n}.fonteA`] || !c[`contradicoes.${n}.fonteB`]) erros.push(`contradição ${n}: faltam as duas fontes`);
  for (const n of ids(c, 'testemunhas')) {
    if (c[`testemunhas.${n}.disponibilidade`] !== undefined && !/não verificad/i.test(String(c[`testemunhas.${n}.disponibilidade_fonte`] || ''))) erros.push(`testemunha ${n}: disponibilidade sem a marca "não verificado"`);
  }
  return erros;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const arquivo = process.argv[2] || 'dados-verificados.json';
  const erros = validarDados(JSON.parse(fs.readFileSync(arquivo, 'utf8')));
  if (erros.length) { console.error(erros.join('\n')); process.exit(1); }
  console.log(`${arquivo}: válido`);
}
