const $=id=>document.getElementById(id);
const money=v=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(Number.isFinite(v)?v:0);
const num=id=>{const v=Number($(id).value);return Number.isFinite(v)?v:0};
const storageKey='precificaPro.records.v1';
let currentType='Produto', lastResult=null, toastTimer;
function records(){try{return JSON.parse(localStorage.getItem(storageKey)||'[]')}catch{return []}}
function notify(message){const t=$('toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2600)}
function switchView(name){document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id==='view-'+name));document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.view===name));$('pageTitle').textContent=({dashboard:'Visão geral',calculator:'Calculadora',history:'Histórico',guide:'Guia de precificação'})[name];$('sidebar').classList.remove('open');if(name==='dashboard')renderDashboard();if(name==='history')renderHistory()}
document.querySelectorAll('.nav').forEach(b=>b.addEventListener('click',()=>switchView(b.dataset.view)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>switchView(b.dataset.go)));
$('menuBtn').addEventListener('click',()=>$('sidebar').classList.toggle('open'));
document.querySelectorAll('[data-type]').forEach(b=>b.addEventListener('click',()=>{currentType=b.dataset.type;document.querySelectorAll('[data-type]').forEach(x=>x.classList.toggle('active',x===b));$('materialLabel').textContent=currentType==='Produto'?'Materiais, tecidos e insumos':'Materiais e insumos';$('laborLabel').textContent=currentType==='Produto'?'Mão de obra de produção':'Mão de obra / horas técnicas';calculate()}));
const inputIds=['itemName','quantity','materials','labor','other','overhead','tax','commission','cardFee','profit'];
inputIds.forEach(id=>$(id).addEventListener('input',calculate));
function calculate(){
 const quantity=num('quantity'),materials=num('materials'),labor=num('labor'),other=num('other'),overhead=num('overhead');
 const tax=num('tax'),commission=num('commission'),card=num('cardFee'),margin=num('profit');
 const cost=materials+labor+other+overhead, rates=tax+commission+card+margin;
 let error='';
 if([quantity,materials,labor,other,overhead,tax,commission,card,margin].some(v=>v<0))error='Não utilize valores negativos.';
 else if(!Number.isInteger(quantity)||quantity<1)error='A quantidade precisa ser um número inteiro maior que zero.';
 else if(rates>=100)error='A soma de taxas e margem deve ser inferior a 100%.';
 else if(cost<=0)error='Informe um custo unitário maior que zero.';
 const valid=!error, price=valid?cost/(1-rates/100):0, profit=valid?price*margin/100:0, expenses=valid?price*(tax+commission+card)/100:0;
 lastResult=valid?{name:$('itemName').value.trim()||'Item sem nome',type:currentType,quantity,cost,price,profit,expenses,margin,markup:(price/cost-1)*100,total:price*quantity,lotProfit:profit*quantity}:null;
 $('resultPrice').textContent=valid?money(price):'—';$('resultCost').textContent=valid?money(cost):'—';$('resultExpenses').textContent=valid?money(expenses):'—';$('resultProfit').textContent=valid?money(profit):'—';$('resultMarkup').textContent=valid?lastResult.markup.toLocaleString('pt-BR',{maximumFractionDigits:2})+'%':'—';$('resultTotal').textContent=valid?money(price*quantity):'—';$('resultLotProfit').textContent=valid?money(profit*quantity):'—';
 $('calcWarning').hidden=valid;$('calcWarning').textContent=error;$('saveBtn').disabled=!valid;$('saveBtn').style.opacity=valid?'1':'.5';$('saveNote').textContent=valid?'Salve para consultar esta simulação no histórico.':'Revise os dados para habilitar o salvamento.';
 return lastResult;
}
$('calculateBtn').addEventListener('click',()=>{calculate();if(lastResult)notify('Preço atualizado com sucesso.')});
$('clearBtn').addEventListener('click',()=>{inputIds.forEach(id=>{if(id==='itemName')$(id).value='';else if(id==='quantity')$(id).value='1';else $(id).value=({materials:'0',labor:'0',other:'0',overhead:'0',tax:'0',commission:'0',cardFee:'0',profit:'20'})[id]??'0'});calculate();notify('Campos limpos.')});
$('saveBtn').addEventListener('click',()=>{const r=calculate();if(!r)return;const list=records();list.unshift({...r,id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),createdAt:new Date().toISOString()});try{localStorage.setItem(storageKey,JSON.stringify(list));notify('Precificação salva no histórico.');renderDashboard()}catch{notify('Não foi possível salvar. Verifique o armazenamento do navegador.')}});
function safe(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderDashboard(){const list=records();$('statCount').textContent=list.length;const average=list.length?list.reduce((s,r)=>s+r.price,0)/list.length:0;const avgMargin=list.length?list.reduce((s,r)=>s+r.margin,0)/list.length:0;$('statAverage').textContent=money(average);$('statMargin').textContent=avgMargin.toLocaleString('pt-BR',{maximumFractionDigits:1})+'%';$('recentRows').innerHTML=list.length?list.slice(0,5).map(r=>'<tr><td><strong>'+safe(r.name)+'</strong></td><td>'+safe(r.type)+'</td><td>'+money(r.cost)+'</td><td><strong>'+money(r.price)+'</strong></td><td>'+r.margin.toLocaleString('pt-BR')+'%</td></tr>').join(''):'<tr><td colspan="5" class="empty">Nenhuma precificação salva ainda. Comece criando sua primeira simulação.</td></tr>'}
function renderHistory(){const q=$('searchHistory').value.toLowerCase(),list=records().filter(r=>r.name.toLowerCase().includes(q));$('historyCount').textContent=list.length+' registros';$('historyRows').innerHTML=list.length?list.map(r=>'<tr><td><strong>'+safe(r.name)+'</strong></td><td>'+safe(r.type)+'</td><td>'+new Date(r.createdAt).toLocaleDateString('pt-BR')+'</td><td>'+money(r.cost)+'</td><td><strong>'+money(r.price)+'</strong></td><td>'+r.margin.toLocaleString('pt-BR')+'%</td><td><button class="text-btn delete-record" data-id="'+safe(r.id)+'" aria-label="Excluir '+safe(r.name)+'">Excluir</button></td></tr>').join(''):'<tr><td colspan="7" class="empty">Nenhum registro encontrado.</td></tr>'}
$('searchHistory').addEventListener('input',renderHistory);
$('historyRows').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(!b)return;const list=records().filter(r=>r.id!==b.dataset.id);localStorage.setItem(storageKey,JSON.stringify(list));renderHistory();renderDashboard();notify('Registro excluído.')});
$('exportBtn').addEventListener('click',()=>{const list=records();if(!list.length){notify('Não há registros para exportar.');return}const rows=[['Nome','Tipo','Data','Quantidade','Custo unitário','Preço unitário','Margem (%)','Lucro unitário'],...list.map(r=>[r.name,r.type,new Date(r.createdAt).toLocaleDateString('pt-BR'),r.quantity,r.cost.toFixed(2),r.price.toFixed(2),r.margin,r.profit.toFixed(2)])];const csv='\uFEFF'+rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(';')).join('\n');const a=document.createElement('a'),url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));a.href=url;a.download='precifica-pro-historico.csv';a.click();URL.revokeObjectURL(url);notify('CSV exportado.')});
calculate();renderDashboard();
