// Confere o config.js e as regras do simulador:  node check.mjs
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";

const ctx = { window: {} };
for (const f of ["config.js", "js/icones.js", "js/simuladores.js"]) vm.runInNewContext(readFileSync(new URL(f, import.meta.url), "utf8"), ctx);
const { CONFIG: C, ICONES } = ctx.window;
const erros = [];
const arquivo = (p, onde) => { if (p && !/^https?:/.test(p) && !existsSync(new URL(p, import.meta.url))) erros.push(`${onde}: arquivo não encontrado: ${p}`); };

(function andar(x, onde) {
  if (!x || typeof x !== "object") return;
  if ("pt" in x || "en" in x) for (const l of ["pt", "en"]) if (!x[l]) erros.push(`${onde}: falta o texto "${l}"`);
  if (x.sprite) arquivo(`assets/sprites/${x.sprite}.png`, onde);
  for (const [k, v] of Object.entries(x)) andar(v, onde ? `${onde}.${k}` : k);
})(C, "");

const cv = C.links.curriculo;
for (const p of typeof cv === "string" ? [cv] : Object.values(cv)) arquivo(p, "links.curriculo");
for (const [k, u] of Object.entries({ github: C.links.github, linkedin: C.links.linkedin }))
  if (u && !u.startsWith("https://")) erros.push(`links.${k}: o link precisa começar com https://`);
if (C.links.email && !/^\S+@\S+\.\S+$/.test(C.links.email)) erros.push("links.email: e-mail inválido");

const tags = C.filtros.map((f) => f.id);
for (const p of C.projetos) {
  for (const tag of p.tags) if (!tags.includes(tag)) erros.push(`${p.id}: tag sem filtro: ${tag}`);
  if (!ICONES[p.icone]) erros.push(`${p.id}: ícone inexistente: ${p.icone}`);
  for (const d of Object.values(p.demo || {})) arquivo(d, p.id);
  if (p.sistema) arquivo(p.sistema, p.id);
  if (p.simulador && !ctx.window.SIMULADORES[p.simulador]) erros.push(`${p.id}: simulador inexistente: ${p.simulador}`);
  for (const v of p.previews) arquivo(v.imagem, p.id);
}
for (const s of C.stack) if (!C.niveis[s.nivel]) erros.push(`stack: nível deve ser de 1 a 5 (${s.nivel})`);
for (const [n, l] of Object.entries(ICONES)) if (l.some((r) => r.length !== 16)) erros.push(`ícone ${n}: toda linha precisa de 16 pixels`);

/* Regras do simulador do Licita Fácil, iguais às do código em Java */
for (const lang of ["pt", "en"]) {
  const M = ctx.window.LicitaCore(lang);
  const testar = (ok, nome) => { if (!ok) erros.push(`licita (${lang}): ${nome}`); };
  const falha = (f) => { try { f(); return false; } catch { return true; } };
  M.exemplo();
  const [e1, reforma, , rascunho] = M.editais, [alfa, beta, gama, delta] = M.fornecedores;
  testar(e1.status === "ADJUDICADO" && M.contratos[0].f === beta, "menor preço vence e o edital é adjudicado");
  testar(M.determinarVencedor(reforma).f === gama, "técnica e preço: 70% nota, 30% preço");
  reforma.criterio = "MENOR_PRECO"; testar(M.determinarVencedor(reforma).f === alfa, "menor preço");
  reforma.criterio = "MELHOR_TECNICA"; testar(M.determinarVencedor(reforma).f === gama, "melhor técnica");
  testar(falha(() => M.mudarStatus(rascunho, "EM_ANDAMENTO")), "rascunho não pula etapas");
  testar(falha(() => M.enviarProposta(alfa, rascunho, 10)), "rascunho não recebe proposta");
  M.mudarStatus(rascunho, "PUBLICADO");
  testar(falha(() => M.enviarProposta(delta, rascunho, 10)), "fornecedor pendente não envia proposta");
  testar(falha(() => M.enviarProposta(alfa, rascunho, 10, 11)), "nota até 10");
  testar(falha(() => M.adicionarItem(rascunho, "x", "un", 1, 1)), "item só em rascunho");
  testar(falha(() => M.cancelar(rascunho, " ")), "cancelar exige justificativa");
  testar(falha(() => M.cancelar(e1, "x")), "adjudicado não cancela");
  testar(falha(() => M.mudarStatus(M.criarEdital("a", "", "PREGAO", "MENOR_PRECO", 1, "b"), "PUBLICADO")), "publicar exige item");
  testar(falha(() => M.cadastrar("x", "123", "y")), "CNPJ com 14 dígitos");
  testar(/4[.,]20%/.test(M.relatorios.economia()), "economia de 4,20%");
}

const vazios = ["linkedin", "email", "curriculo"].filter((k) => !C.links[k]);
if (vazios.length) console.log(`Ainda aparecem como "Em breve": ${vazios.join(", ")}`);
if (erros.length) { console.error(erros.join("\n")); process.exit(1); }
console.log("config.js está ok");
