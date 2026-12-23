const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ctx=vm.createContext({Date,Math,Intl});
vm.runInContext(fs.readFileSync(__dirname+'/data-original.js','utf8'),ctx);
const labels=Object.fromEntries(Array.from({length:71},(_,i)=>[i+1,'Indicador '+(i+1)]));
const names={indicadores:'Indicadores',produtos:'Produtos',pedidos_venda:'Pedidos'};
const req=(path,p={})=>vm.runInContext('monitorDemo.request('+JSON.stringify(path)+','+JSON.stringify(p)+','+JSON.stringify(labels)+','+JSON.stringify(names)+')',ctx);
const c=req('/api/lotes'); assert.equal(c.lotes.length,60);
const a=req('/api/dados'), b=req('/api/resumo'); assert.equal(a.registros.length+b.registros.length,71);
for(const x of [1,12,49,70]){const meta=[...a.registros,...b.registros].find(r=>r.ORDEM===x);const d=req('/api/detalhe',{indicador:x,limite:10});assert.equal(d.total,meta.QUANTIDADE);assert.equal(d.registros.length,Math.min(10,d.total)); if(meta.VALOR_RS!==null)assert.equal(d.valor_detalhe,meta.VALOR_RS);}
const h=req('/api/historico',{inicio:'2026-06-24',fim:'2026-06-30',inicio_comparacao:'2026-06-24'});assert.equal(h.dias.length,7);
const p=req('/api/periodo',{inicio_evento:'2026-06-24',fim_evento:'2026-06-30'});assert.equal(p.registros.find(r=>r.ORDEM===1).QUANTIDADE,h.dias.reduce((s,d)=>s+d.indicadores[1].QUANTIDADE,0));
console.log('PASS: synthetic snapshots, metric detail, pagination and periods');
