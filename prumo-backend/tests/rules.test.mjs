import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { positiveId } from '../src/utils/errors.mjs';

const schema = await readFile(new URL('../sql/schema.sql', import.meta.url), 'utf8');

test('o banco declara as nove entidades exigidas pelo projeto', () => {
  const tables = [...schema.matchAll(/CREATE TABLE IF NOT EXISTS ([a-z_]+)/g)].map((m) => m[1]);
  assert.deepEqual(tables, [
    'usuario', 'publicacao', 'conversa', 'mensagem', 'proposta',
    'contrato', 'pagamento', 'avaliacao', 'notificacao'
  ]);
});

test('o esquema declara chaves estrangeiras entre as entidades', () => {
  const foreignKeys = schema.match(/REFERENCES\s+[a-z_]+\s*\(/g) || [];
  assert.ok(foreignKeys.length >= 15, `Esperadas ao menos 15 referências; encontradas ${foreignKeys.length}.`);
  assert.match(schema, /publicacao_id BIGINT NOT NULL REFERENCES publicacao\(id\)/);
  assert.match(schema, /conversa_id BIGINT NOT NULL REFERENCES conversa\(id\)/);
  assert.match(schema, /contrato_id BIGINT NOT NULL REFERENCES contrato\(id\)/);
});

test('o banco restringe os status e valores negativos', () => {
  assert.ok((schema.match(/CHECK \(status IN \(1, 2, 3\)\)/g) || []).length >= 4);
  assert.match(schema, /CHECK \(valor >= 0\)/);
  assert.match(schema, /CHECK \(nota BETWEEN 1 AND 5\)/);
});

test('positiveId aceita somente identificadores inteiros positivos', () => {
  assert.equal(positiveId('12'), 12);
  assert.throws(() => positiveId('0'));
  assert.throws(() => positiveId('-3'));
  assert.throws(() => positiveId('abc'));
  assert.throws(() => positiveId('1.5'));
});
