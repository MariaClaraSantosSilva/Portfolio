// Confere o config.js:  node check.mjs
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";

const ctx = { window: {} };
for (const f of ["config.js", "js/icones.js"]) vm.runInNewContext(readFileSync(new URL(f, import.meta.url), "utf8"), ctx);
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
  arquivo(p.demo, p.id);
  for (const v of p.previews) arquivo(v.imagem, p.id);
}
for (const s of C.stack) if (!C.niveis[s.nivel]) erros.push(`stack: nível deve ser de 1 a 5 (${s.nivel})`);
for (const [n, l] of Object.entries(ICONES)) if (l.some((r) => r.length !== 16)) erros.push(`ícone ${n}: toda linha precisa de 16 pixels`);

const vazios = ["linkedin", "email", "curriculo"].filter((k) => !C.links[k]);
if (vazios.length) console.log(`Ainda aparecem como "Em breve": ${vazios.join(", ")}`);
if (erros.length) { console.error(erros.join("\n")); process.exit(1); }
console.log("config.js está ok");
