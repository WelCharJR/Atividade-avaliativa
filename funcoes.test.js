const funcoes = require('./funcoes');

test('é par', () => {
  expect(funcoes.ehPar(2)).toBe(true);
  expect(funcoes.ehPar(3)).toBe(false);
});

test('tem mais de cinco letras', () => {
  expect(funcoes.temMaisDeCincoLetras('banana')).toBe(true);
  expect(funcoes.temMaisDeCincoLetras('maçã')).toBe(false);
});

test('verifica idade', () => {
  expect(funcoes.verificarIdade(18)).toBe('maior de idade');
  expect(funcoes.verificarIdade(17)).toBe('menor de idade');
});

test('soma', () => {
  expect(funcoes.somar(2, 3)).toBe(5);
  expect(funcoes.somar(-1, 1)).toBe(0);
});

test('nome começa com A', () => {
  expect(funcoes.nomeComecaComA('Ana')).toBe(true);
  expect(funcoes.nomeComecaComA('João')).toBe(false);
});

test('campo vazio', () => {
  expect(funcoes.campoVazio('')).toBe(true);
  expect(funcoes.campoVazio('texto')).toBe(false);
});

test('senha válida', () => {
  expect(funcoes.senhaValida('123456')).toBe(true);
  expect(funcoes.senhaValida('1234')).toBe(false);
});

test('tipo de número', () => {
  expect(funcoes.tipoNumero(5)).toBe('positivo');
  expect(funcoes.tipoNumero(-3)).toBe('negativo');
  expect(funcoes.tipoNumero(0)).toBe('zero');
});

test('multiplicar', () => {
  expect(funcoes.multiplicar(2, 3)).toBe(6);
  expect(funcoes.multiplicar(-1, 5)).toBe(-5);
});

test('email válido', () => {
  expect(funcoes.emailValido('email@email.com')).toBe(true);
  expect(funcoes.emailValido('email.com')).toBe(false);
});

test('pode votar', () => {
  expect(funcoes.podeVotar(16)).toBe(true);
  expect(funcoes.podeVotar(15)).toBe(false);
});

test('está maiúsculo', () => {
  expect(funcoes.estaMaiusculo('PALAVRA')).toBe(true);
  expect(funcoes.estaMaiusculo('Palavra')).toBe(false);
});

test('passou', () => {
  expect(funcoes.passou(7)).toBe(true);
  expect(funcoes.passou(6)).toBe(false);
});

test('entre dez e vinte', () => {
  expect(funcoes.entreDezEVinte(15)).toBe(true);
  expect(funcoes.entreDezEVinte(9)).toBe(false);
});

test('nome na lista', () => {
  expect(funcoes.nomeNaLista('João')).toBe(true);
  expect(funcoes.nomeNaLista('Ana')).toBe(false);
});