import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { validarDados } from '../scripts/validar.js';

const ok = { campos: { 'caso.nome': 'X', 'evento.1.data': '2026-01-01', 'evento.1.titulo': 'T', 'evento.1.status': 'nao_conferido', 'evento.1.fonte': ['a.pdf'], 'lacunas.1.tipo': 'C', 'contradicoes.1.fonteA': 'a', 'contradicoes.1.fonteB': 'b' } };
const com = (extra) => ({ campos: { ...ok.campos, ...extra } });

test('o arquivo de dados do repositório é válido', () => {
  assert.deepEqual(validarDados(JSON.parse(fs.readFileSync(new URL('../dados-verificados.json', import.meta.url), 'utf8'))), []);
});
test('exemplo mínimo válido passa', () => assert.deepEqual(validarDados(ok), []));
test('recusa CPF, telefone, RG e data de nascimento', () => {
  assert.ok(validarDados(com({ 'caso.x': '123.456.789-09' })).some((e) => /CPF/.test(e)));
  assert.ok(validarDados(com({ 'caso.x': '(11) 91234-5678' })).some((e) => /telefone/.test(e)));
  assert.ok(validarDados(com({ 'caso.x': 'RG 12.345.678' })).some((e) => /RG/.test(e)));
  assert.ok(validarDados(com({ 'caso.x': 'data de nascimento 01/01/1990' })).some((e) => /nascimento/.test(e)));
});
test('recusa gestao.* e pagamento.* (ficam só no hub)', () => {
  assert.ok(validarDados(com({ 'gestao.horas': 3 })).length > 0);
  assert.ok(validarDados(com({ 'pagamento.1': 'x' })).length > 0);
});
test('recusa evento sem fonte, status ou data inválidos', () => {
  const sem = structuredClone(ok); sem.campos['evento.1.fonte'] = [];
  assert.ok(validarDados(sem).some((e) => /sem fonte/.test(e)));
  assert.ok(validarDados(com({ 'evento.1.status': 'certo' })).some((e) => /status/.test(e)));
  assert.ok(validarDados(com({ 'evento.1.data': '01/01/2026' })).some((e) => /data/.test(e)));
});
test('recusa lacuna sem tipo A–E, contradição incompleta e disponibilidade sem marca', () => {
  assert.ok(validarDados(com({ 'lacunas.1.tipo': 'Z' })).length > 0);
  assert.ok(validarDados(com({ 'contradicoes.2.fonteA': 'só uma' })).length > 0);
  assert.ok(validarDados(com({ 'testemunhas.1.disponibilidade': 'Disposto', 'testemunhas.1.disponibilidade_fonte': 'cliente' })).length > 0);
});
