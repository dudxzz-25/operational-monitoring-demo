/* Synthetic snapshots, indicator records and local analytical endpoints. */
const monitorDemo = (() => {
  const end='2026-06-30';
  function offset(day,n){return new Date(Date.parse(day+'T12:00:00Z')+n*86400000).toISOString().slice(0,10);}
  const days=Array.from({length:60},(_,i)=>offset(end,-i));
  const lots=days.map(d=>({lote:'demo-'+d,dia_referencia:d,extraido_em:d+'T15:00:00Z'}));
  const catalog={atual:lots[0],lotes:lots,por_data:Object.fromEntries(lots.map(l=>[l.dia_referencia,l]))};
  const monetary=new Set([49,50,54,55]);
  const movement=new Set([1,2,3,4,5,6,7,8,11,12,13,14,15,16,17,18,19,35,36,37,39,40,47,48,51,52,53,58,59,60,62,63,64,69]);
  const baseline={1:38,2:74,3:42,4:102,5:86,6:45,7:41,8:37,9:8,10:35,11:28,12:365,13:302,14:286,15:251,16:238,17:49,18:315,19:297,20:365,21:286,22:238,23:215,24:49,25:12,26:21,27:58,28:29,29:41,30:24,31:18,32:37,33:191,34:4,35:24,36:272,37:251,38:251,39:297,40:280,41:39,42:31,43:35,44:19,45:7,46:4,47:73,48:59,49:184,50:32,51:88,52:76,53:62,54:217,55:41,56:34,57:26,58:72,59:57,60:98,61:16,62:49,63:3,64:4,65:27,66:138,67:74,68:19,69:312,70:2840,71:1960};
  const sourceFor=id=>id<=3||id===35||id>=65&&id!==68&&id!==69?'produtos':id===11?'precificacao':id===4?'pedidos_compra':id===5?'notas_entrada':id>=6&&id<=10||id===68||id===69?'bonus':id===17||id===24||id===62?'cargas':id===19||id===39||id===40?'faturamento':id>=47&&id<=50||id===57||id===63?'contas_pagar':id>=51&&id<=56||id===64?'contas_receber':id>=58&&id<=61?'tesouraria':'pedidos_venda';
  function quantity(id, day){
    const base=baseline[id]||10, d=Math.round((Date.parse(day)-Date.parse(end))/86400000);
    return Math.max(1,Math.round(base*(.94+.15*Math.sin((d+id)*1.17)+.06*Math.cos(d*.79))));
  }
  const value=(id,i)=>Math.round((300+((i*3571+id*541)%11900))*100)/100;
  function metric(id,day,labels){
    const n=quantity(id,day), total=monetary.has(id)?Array.from({length:n},(_,i)=>value(id,i)).reduce((a,b)=>a+b,0):null;
    const source=sourceFor(id), unit=source==='produtos'||source==='precificacao'?'Produtos':source==='bonus'?'Bônus':source==='cargas'?'Cargas':source.includes('contas')?'Títulos':source.includes('nota')||source==='faturamento'?'Notas':'Pedidos';
    return {ORDEM:id,PROCESSO:labels[id],QUANTIDADE:n,VALOR_RS:total,UNIDADE:unit,TIPO_ANALISE:movement.has(id)?'MOVIMENTACAO DO PERIODO':'POSICAO DA FOTOGRAFIA',ESCOPO:'Unidade fictícia A',DISPONIVEL:true,ROTINA:'Demo'};
  }
  function metrics(day,labels){return Object.keys(labels).map(Number).map(id=>metric(id,day,labels));}
  function range(start,finish){if(!start||!finish||start>finish)return [];let out=[];for(let d=start;d<=finish&&out.length<367;d=offset(d,1))out.push(d);return out;}
  function record(source,day,i,id=0){
    const common={ID_REGISTRO:100000+i,DATA_EMISSAO:day,UNIDADE:'A',SITUACAO:['Concluído','Em aberto','Em análise'][i%3]};
    if(source==='produtos'||source==='precificacao'||source.startsWith('tributacao'))return {...common,CODIGO_PRODUTO:1000+i,DESCRICAO:'Produto exemplo '+(i+1),QUANTIDADE:1+(i*13)%180,VALOR_NOMINAL:value(id,i)};
    if(source==='bonus'||source==='bonus_itens'||source==='notas_entrada')return {...common,NUMERO_BONUS:2000+i,FORNECEDOR:'Fornecedor '+(i%24+1),CODIGO_PRODUTO:1000+i,QUANTIDADE:1+(i*7)%50,VALOR_NOMINAL:value(id,i)};
    if(source.startsWith('contas')||source==='tesouraria')return {...common,CLIENTE:'Entidade '+(i%70+1),DATA_VENCIMENTO:offset(day,i%31),VALOR_NOMINAL:value(id,i)};
    return {...common,NUMERO_PEDIDO:30000+i,NUMERO_CARGA:4000+Math.floor(i/8),NUMERO_NOTA:80000+i,CLIENTE:'Cliente '+(i%100+1),CODIGO_PRODUTO:1000+i%500,QUANTIDADE:1+i%35,VALOR_NOMINAL:value(id,i)};
  }
  function request(path,p,labels,names){
    const lot=lots.find(l=>l.lote===p.lote)||lots[0], day=lot.dia_referencia, ids=Object.keys(labels).map(Number);
    if(path==='/api/lotes'||path==='/api/status')return catalog;
    if(path==='/api/dados')return {lote:lot,registros:metrics(day,labels).filter(r=>r.ORDEM<=64)};
    if(path==='/api/resumo')return {registros:metrics(day,labels).filter(r=>r.ORDEM>64)};
    if(path==='/api/fontes')return {fontes:Object.fromEntries(Object.keys(names).map((k,i)=>[k,k==='indicadores'?ids.length:90+i*21]))};
    if(path==='/api/periodo'){
      const span=range(p.inicio_evento,p.fim_evento);
      return {registros:ids.filter(id=>movement.has(id)).map(id=>({...metric(id,day,labels),QUANTIDADE:span.reduce((a,d)=>a+quantity(id,d),0),PERIODO:true}))};
    }
    if(path==='/api/historico'){
      const ds=range(p.inicio,p.fim), make=d=>({dia:d,lote:catalog.por_data[d]||lot,indicadores:Object.fromEntries(metrics(d,labels).map(r=>[r.ORDEM,{...r,origem:catalog.por_data[d]?'observado':'reconstruido'}]))});
      const compDays=range(p.inicio_comparacao,p.fim), prev=compDays.map(d=>offset(d,-compDays.length));
      const period=(id,dates)=>{const rows=dates.map(d=>metric(id,d,labels));const statistics={};const totals={};for(const f of ['QUANTIDADE','VALOR_RS']){const vals=rows.map(r=>r[f]).filter(v=>v!==null); totals[f]=vals.length?vals.reduce((a,b)=>a+b,0):null;statistics[f]={media:vals.length?totals[f]/vals.length:null,pico:vals.length?Math.max(...vals):null,data_pico:vals.length?dates[vals.indexOf(Math.max(...vals))]:null,dias_com_valor:vals.length};}return {...totals,inicio:dates[0],fim:dates.at(-1),dias:dates.length,dias_cobertos:dates.length,estatisticas:statistics};};
      return {dias:ds.map(make),comparativos:Object.fromEntries(ids.filter(id=>movement.has(id)).map(id=>[id,{atual:period(id,compDays),anterior:period(id,prev)}])),cobertura:Object.fromEntries(ids.map(id=>[id,{primeiro:days.at(-1),ultimo:end}]))};
    }
    const id=+p.indicador||0, source=id?sourceFor(id):p.fonte||'pedidos_venda', dates=p.inicio_evento?range(p.inicio_evento,p.fim_evento):[p.dia_evento||day];
    const entries=source==='indicadores'?metrics(day,labels):dates.flatMap(d=>Array.from({length:id?quantity(id,d):90+Object.keys(names).indexOf(source)*21},(_,i)=>record(source,d,i,id)));
    const all=entries.length, cols=Object.keys(entries[0]||{ID_REGISTRO:'',DATA_EMISSAO:''});
    let rows=entries.filter(r=>(!p.chave||String(r[p.chave])===String(p.valor))&&(!p.q||(p.campo?[r[p.campo]]:Object.values(r)).some(v=>String(v).toLowerCase().includes(String(p.q).toLowerCase()))));
    if(p.ordenar)rows.sort((a,b)=>String(a[p.ordenar]??'').localeCompare(String(b[p.ordenar]??''),'pt-BR',{numeric:true})*(p.direcao==='desc'?-1:1));
    const off=+p.offset||0, lim=+p.limite||50;
    return {fonte:source,lote:lot,total:all,filtrados:rows.length,offset:off,limite:lim,colunas:cols,registros:rows.slice(off,off+lim),quantidade_detalhe:all,valor_detalhe:monetary.has(id)?entries.reduce((s,r)=>s+r.VALOR_NOMINAL,0):null,ok:true,disponivel:true,dia_evento:p.dia_evento,inicio_evento:p.inicio_evento,fim_evento:p.fim_evento,nota:'Registros sintéticos.'};
  }
  return {request};
})();
