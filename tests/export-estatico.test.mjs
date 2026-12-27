import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// Integração com o HTML real do build. Rodar npm run build antes desta suíte.
test("export nasce sem terceiros opcionais e com contato seguro sem JavaScript", () => {
  for (const pagina of ["index", "pneus", "freios", "suspensao", "historia", "privacidade"]) {
    const html = readFileSync(new URL(`../out/${pagina}.html`, import.meta.url), "utf8");
    assert.equal(/<iframe\b/i.test(html), false, `${pagina}: mapa antes de autorizar`);
    assert.equal(/<script\b[^>]*src="https?:\/\/[^\"]*(googletagmanager|googleadservices)/i.test(html), false, `${pagina}: tag antes de autorizar`);
    assert.match(html, /<main\b[^>]*id="conteudo"[^>]*tabindex="-1"/i);
    assert.match(html, />Cookies<\/button>/);
    if (pagina === "index" || pagina === "pneus") {
      // Balcão do pneu: o contato já vem pronto no HTML, funciona sem JavaScript.
      const balcao = html.match(/<a\b[^>]*data-evento="orcamento_pneus"[^>]*>/)?.[0];
      assert.ok(balcao, pagina);
      assert.match(balcao, /href="https:\/\/wa\.me\/5519997818371\?text=/);
      assert.match(balcao, /rel="noopener noreferrer"/);
    }
  }
});
