import assert from "node:assert/strict";
import { test } from "node:test";
import { MENSAGEM_ANTES_DA_VIAGEM, MENSAGEM_REVISAO, MENSAGEM_VOLTA, campanhaDoDia, campanhas, ehNatal, ehVerao, ehViagem } from "../src/lib/epoca.ts";

const dia = (iso) => campanhaDoDia(new Date(iso))?.id ?? null;

test("o calendário troca sozinho pela data (horário de Brasília)", () => {
  assert.equal(dia("2026-11-30T23:59:59-03:00"), "black");
  assert.equal(dia("2026-12-01T00:00:00-03:00"), "viagem");
  assert.equal(dia("2026-12-17T23:59:00-03:00"), "viagem");
  assert.equal(dia("2026-12-18T08:00:00-03:00"), "ultima-semana");
  assert.equal(dia("2026-12-25T10:00:00-03:00"), "natal");
  assert.equal(dia("2026-12-28T10:00:00-03:00"), "festas");
  assert.equal(dia("2027-01-02T10:00:00-03:00"), "fechado-2027");
  assert.equal(dia("2027-01-05T10:00:00-03:00"), "volta");
  assert.equal(dia("2027-01-17T23:59:59-03:00"), "volta");
  assert.equal(dia("2027-01-18T00:00:00-03:00"), "viajar");
  assert.equal(dia("2027-01-31T23:59:59-03:00"), "viajar");
  assert.equal(dia("2027-02-01T00:00:00-03:00"), null);
  assert.equal(dia("2026-10-15T10:00:00-03:00"), null);
});

test("gorro no logo de 01/12 a 31/12; checklist de viagem só em dezembro (sem o dia 25)", () => {
  assert.equal(ehNatal("black"), false);
  assert.equal(ehNatal("viagem"), true);
  assert.equal(ehNatal("volta"), false);
  assert.equal(ehViagem("viagem"), true);
  assert.equal(ehViagem("natal"), false);
  assert.equal(ehViagem("festas"), true);
  assert.equal(ehViagem(null), false);
});

test("a mensagem de dezembro mantém 'Vim pelo site' e diz REVISÃO DE FIM DE ANO, sem preço", () => {
  assert.match(MENSAGEM_REVISAO, /Vim pelo site/);
  assert.match(MENSAGEM_REVISAO, /REVISÃO DE FIM DE ANO/);
  assert.doesNotMatch(MENSAGEM_REVISAO, /R\$|sem juros/i);
});

test("aviso de fim de ano: 'até 30/12' some quando a loja fecha na quarta e nada fala do fechamento depois de reabrir", () => {
  assert.equal(dia("2026-12-30T17:29:59-03:00"), "festas");
  assert.equal(dia("2026-12-30T17:30:00-03:00"), "fechado");
  assert.equal(dia("2027-01-01T00:00:00-03:00"), "fechado-2027");
  assert.equal(dia("2027-01-03T23:59:59-03:00"), "fechado-2027");
  assert.equal(dia("2027-01-04T00:00:00-03:00"), "volta");
  assert.equal(ehViagem("fechado"), false);
  assert.equal(ehNatal("fechado-2027"), false);
});

test("janeiro inteiro tem campanha de verão e nada de Natal; em fevereiro volta ao normal", () => {
  for (let d = 1; d <= 31; d++) {
    const id = dia(`2027-01-${String(d).padStart(2, "0")}T12:00:00-03:00`);
    assert.equal(ehVerao(id), true, `dia ${d}`);
    assert.equal(ehNatal(id), false, `dia ${d}`);
    assert.equal(ehViagem(id), false, `dia ${d}`);
  }
  assert.equal(ehVerao(dia("2027-02-02T12:00:00-03:00")), false);
  for (const m of [MENSAGEM_VOLTA, MENSAGEM_ANTES_DA_VIAGEM]) {
    assert.match(m, /Vim pelo site/);
    assert.doesNotMatch(m, /R\$|fim de ano|antes de viajar/i);
  }
  for (const c of campanhas.filter((c) => c.inicio >= "2027-01")) assert.doesNotMatch(`${c.titulo} ${c.texto}`, /R\$|carnaval|chuva|buraco/i);
});
