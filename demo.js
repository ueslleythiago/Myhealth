/* Dados fictícios para teste e apresentação. Os dados reais ficam guardados e voltam ao apagar. */
(async()=>{
 while(!document.querySelector('.titulo'))await new Promise(r=>setTimeout(r,50));
 if(!db)return;
 const K=['eco','gas','rec','peso','andar','comer','exames','agua','fotos','fav','metas','lem','ini','perfil','bkp'];
 // um resultado a cada 3 meses, do mais antigo ao atual
 const EX=[['Glicemia','mg/dL',70,99,[112,118,108,104,99,92]],['Colesterol total','mg/dL',null,190,[236,248,228,205,212,186]],['Testosterona','ng/dL',300,900,[365,318,340,402,388,462]],['Vitamina D','ng/mL',30,60,[27,19,22,33,29,38]]];
 const exames=(id,dia)=>EX.flatMap(([nome,un,rmin,rmax,vs])=>vs.map((v,i)=>({id:id(),data:dia(5+(vs.length-1-i)*91),nome,un,v,rmin,rmax})));
 async function exemplo(){
  const real=structuredClone(S);
  let n=0;const id=()=>'demo'+(++n),dia=i=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-i);return iso(d)};
  S.fotos=[];S.fav=[];S.lem={}; // nada real aparece na apresentação (fica guardado em S.demo.real)
  S.perfil={altura:181,idade:40,sexo:'Masculino'};S.ini={data:dia(119),peso:103,altura:181,r:1};
  S.metas={peso:85,agua:2500,kcal:2000,min:150,eco:12000,gasto:4000};
  S.peso=[];for(let i=119;i>0;i-=7){const p=(119-i)/119;S.peso.push({id:id(),data:dia(i),v:+(103-11*p+(i%3-1)*.3).toFixed(1),cintura:+(112-11*p).toFixed(1),quadril:+(110-6*p).toFixed(1),peito:+(114-5*p).toFixed(1),braco:+(36+p).toFixed(1),coxa:+(64-4*p).toFixed(1)})}
  S.peso.push({id:id(),data:dia(0),v:92.1,cintura:101,quadril:104,peito:109,braco:37,coxa:60});
  S.agua=[];S.andar=[];S.comer=[];
  for(let i=119;i>=0;i--){const d=dia(i),copos=i?6+i%5:5;for(let j=0;j<copos;j++)S.agua.push({id:id(),data:d,ml:250});
   if(i%7!=2&&i%7!=5)S.andar.push({id:id(),data:d,min:28+i%4*7,km:+(2.4+i%4*.5).toFixed(1),kcal:180+i%4*40});
   S.comer.push({id:id(),data:d,ref:'Café',desc:'Ovos, pão integral e café',kcal:360+i%3*30},{id:id(),data:d,ref:'Almoço',desc:'Arroz, feijão, frango e salada',kcal:690+i%4*35});
   if(i)S.comer.push({id:id(),data:d,ref:'Lanche',desc:'Iogurte e fruta',kcal:220},{id:id(),data:d,ref:'Jantar',desc:'Peixe e legumes',kcal:520+i%5*30})}
  S.exames=exames(id,dia);
  S.eco=[];S.gas=[];S.rec=[];
  for(const [i,g] of [[110,700],[80,900],[50,850],[20,1200],[0,1000]])S.eco.push({id:id(),data:dia(i),v:g});
  for(const i of [115,85,55,25,0]){S.rec.push({id:id(),data:dia(i),v:6500,desc:'Salário'});
   [['Moradia',1500],['Alimentação',i?980:220],['Transporte',i?420:90],['Saúde',i?260:80],['Lazer',i?350:120]].forEach(([cat,v])=>{if(i||cat!='Moradia')S.gas.push({id:id(),data:dia(i),v:v+(i%7)*10,cat})})}
  S.bkp=today();S.demo={v:2,real:Object.fromEntries(K.map(k=>[k,real[k]]))};
  await save();render();
 }
 async function apagar(){const r=S.demo.real;for(const k of K){if(r[k]===undefined)delete S[k];else S[k]=r[k]}delete S.demo;S.semDemo=1;await save();render()}
 const b=document.createElement('button');b.type='button';
 b.style.cssText='position:fixed;left:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:5;border:0;border-radius:99px;padding:12px 16px;font:600 14px system-ui;background:#fff;color:#3b2619;box-shadow:0 4px 16px #0004';
 const rotulo=()=>b.textContent=S.demo?'Dados fictícios · Apagar':'Carregar exemplo';
 b.onclick=async()=>{b.disabled=true;S.demo?await apagar():await exemplo();rotulo();b.disabled=false};
 if(S.demo&&S.demo.v!==2){ // atualiza só os exames fictícios, sem mexer no resto
  let n=0;const dia=i=>{const x=new Date();x.setHours(12,0,0,0);x.setDate(x.getDate()-i);return iso(x)};
  S.exames=S.exames.filter(x=>!x.id.startsWith('demo')).concat(exames(()=>'demoex'+(++n),dia));S.demo.v=2;await save();render()}
 if(window.DEMO_AUTO&&!S.demo&&!S.semDemo)await exemplo();
 rotulo();document.body.append(b);
})();
