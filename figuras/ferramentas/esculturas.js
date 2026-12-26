// Modela os três monstros e a versão leve da Noiva. Corre-se com `npm run monstros`, que guarda o resultado em public/jogo/monstros.
import * as THREE from 'three';
import { unir, tirar, bola, ovo, osso, cadeia, esculpir } from '../mundo/esculpir.js';
import { fbm, R, semear } from '../mundo/util.js';
const som=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k), nrm=(a)=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)}, cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const T=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k), ss=(a,b,x)=>{const k=T((x-a)/(b-a));return k*k*(3-2*k)};
// lista de ossos com caixas para avaliar depressa
const conjunto=(l,k)=>(p)=>{let d=1e9;for(const [a,b,ra,rb,kk] of l)d=unir(d,osso(p,a,b,ra,rb),kk??k);return d};
const cad=(pts,rs,k)=>pts.slice(1).map((p,i)=>[pts[i],p,rs[i],rs[i+1],k]);
// mão: pulso, direção, normal das costas, comprimento, curvatura, lado do polegar
const maoL=(w,dir,cima,e=1,curva=.5,lado=1,fino=1,abre=1)=>{const d=nrm(dir),s=nrm(cr(d,cima)),u=cr(s,d),l=[];
 [[-.03,.085,.095],[-.01,.094,.11],[.011,.09,.102],[.031,.08,.08]].forEach(([q,pal,c],i)=>{const o=som(som(w,d,pal*Math.min(e,1.35)*.85),s,q*lado*1.05),esp=q*lado*7*abre;let a=0;const pts=[o];let c0=o;for(const [f,g] of [[.45,.35],[.32,.8],[.26,.7]]){a+=curva*g;const v=nrm(som(som(d.map(x=>x*Math.cos(a)),u,-Math.sin(a)),s,esp*.55));c0=som(c0,v,c*e*f);pts.push(c0)}
 l.push([w,o,.017*fino,.0115*fino,.012]);l.push(...cad(pts,[.0105,.0088,.0078,.0035].map(r=>r*fino),.004));l.push([pts[1],som(pts[1],d,.001),.0115*fino,.0115*fino,.004])});
 const t0=som(som(w,d,.025),s,-.022*lado),t1=som(som(som(w,d,.06*e),s,-.055*lado),u,-.012),t2=som(som(som(w,d,.1*e),s,-.07*lado),u,-.035),t3=som(som(som(w,d,.135*e),s,-.068*lado),u,-.062);l.push(...cad([t0,t1,t2,t3],[.014,.011,.009,.0038].map(r=>r*fino),.007));return l};
const malha=(g,m,osso)=>{const o=new THREE.Mesh(g);o.userData={mat:m,osso};return o};
const olho=(r,cor='#9db3b8',pup=.35)=>{const o=new THREE.Object3D();o.userData={olho:{r,cor,pup}};return o};
const dente=(r,l,cor)=>{const g=new THREE.SphereGeometry(1,7,5);const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),k=.62+.38*T((y+1)*.7);p.setXYZ(i,p.getX(i)*k*r,y*l,p.getZ(i)*k*r*.7)}g.computeVertexNormals();return g};
const M_dente='molhado';
// arco de dentes à volta de uma boca (cx,cy,cz, rx, ry), n em cima e em baixo
const dentes=(gr,c,rx,ry,n,l,{afia=0,raio=.0058,recuo=.022,abre=.8}={})=>{for(const s of [1,-1])for(let i=0;i<n;i++){const a=((i+.5)/n-.5)*Math.PI*abre,x=Math.sin(a)*rx,y=s*Math.cos(a)*ry,m=malha(dente(raio*R(.8,1.15),l*R(.75,1.25),0),M_dente);m.position.set(c[0]+x,c[1]+y-s*l*.4,c[2]-(1-Math.cos(a))*recuo);m.rotation.set(R(-.15,.15),a*.7,(s>0?0:Math.PI)+R(-.16,.16)-s*a*.25);if(afia)m.scale.set(.75,1.3,.75);gr.add(m)}};
const pele=(base,o={})=>(p,n,ao)=>{const f=fbm(p[0]*22+9,p[1]*22+p[2]*17,4),v=Math.abs(fbm(p[0]*13+31,p[1]*13-p[2]*13+5,4)-.47);let c=base.map(x=>x*(.55+f*.85));if(v<.018)c=mix(c,[.12,.1,.17],.55*(1-v/.018));c=mix(c,[.2,.03,.02],ss(.62,.8,fbm(p[0]*8+3,p[1]*8+p[2]*8,4))*.55);if(o.extra)c=o.extra(p,n,c);return c.map(x=>x*(.08+.92*ao*ao))};
const rugas=(g,fr=130,am=.35)=>{const p=g.attributes.position,n=g.attributes.normal,h=.35/fr;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),N=(a,b,c)=>fbm(a*fr+c*fr*.7,b*fr-c*fr*.6,3),o=N(x,y,z);let a=n.getX(i)-(N(x+h,y,z)-o)*am*6,b=n.getY(i)-(N(x,y+h,z)-o)*am*6,c=n.getZ(i)-(N(x,y,z+h)-o)*am*6,l=Math.hypot(a,b,c);n.setXYZ(i,a/l,b/l,c/l)}return g};
const M_pele=(r=.42)=>r<.31?'molhado':'pele';
const grupo=(pai,osso)=>{const g=new THREE.Group();g.userData.osso=osso;pai.add(g);return g};

/* 1. A Noiva de Loiça: porcelana pintada, a cara aberta ao meio como uma concha */
// k > 1: versão leve, para as cópias que enchem a casa. A cara fica quase igual.
export const noiva=(k=1)=>{const kc=k>1?1.3:1,kb=k>1?1.5:1;semear(5);const G=new THREE.Group(),brL_=[[-.15,1.46,0],[-.3,1.2,.06],[-.27,.98,.3]],brR_=[[.15,1.46,0],[.33,1.24,.1],[.21,1.22,.4]];
 const loica=(p,n,ao)=>{let c=[.82,.83,.8];const s=fbm(p[0]*9+2,p[1]*9+p[2]*7,4);c=c.map(x=>x*(.72+s*.45));
  const an=Math.atan2(p[0],p[2]);if(p[1]<1.02){const fila=(p[1]*3.6)%1,u=an*8/6.2832+Math.floor(p[1]*3.6)*.5,x=((u%1)+1)%1-.5,y=fila-.5,r=Math.hypot(x,y),t=Math.atan2(y,x);const flor=Math.abs(r-.26-.1*Math.cos(t*6))<.045||r<.09||Math.abs(y+.44)<.035;if(flor)c=mix(c,[.03,.13,.72],.93)}else if(p[1]<1.42&&Math.abs(p[0])<.16){const w=Math.abs(Math.sin(p[1]*60+Math.cos(an*5)*3));if(w<.2)c=mix(c,[.03,.13,.72],.9)}
  const q=Math.abs(fbm(p[0]*7+11,p[1]*7+p[2]*9,3)-.5);if(q<.0045)c=[.05,.035,.03];if(n[1]<-.3||ao<.5)c=mix(c,[.09,.05,.04],.6);return c.map(x=>x*(.1+.9*ao*ao))};
 const M='loica';
 const BR=[['bracoE',brL_[0],brL_[1],.04],['anteE',brL_[1],brL_[2],.028],['maoE',brL_[2],[-.24,.9,.45],.03],['bracoD',brR_[0],brR_[1],.04],['anteD',brR_[1],brR_[2],.028],['maoD',brR_[2],[.18,1.25,.58],.03]];
 const brL=[[-.15,1.46,0],[-.3,1.2,.06],[-.27,.98,.3]],brR=[[.15,1.46,0],[.33,1.24,.1],[.21,1.22,.4]];
 const l=[...cad(brL,[.043,.03,.021],.02),...cad(brR,[.043,.03,.021],.02),...maoL(brL[2],[.1,-.35,.9],[0,.9,.35],1.45,.55,1,.95),...maoL(brR[2],[-.15,.25,1],[0,1,-.2],1.45,.5,-1,.95)];const bra=conjunto(l,.012);
 const corpo=(p)=>{const y=p[1],an=Math.atan2(p[0],p[2]);let d=ovo(p,[0,1.3,0],[.155,.24,.1]);d=unir(d,osso(p,[-.14,1.47,0],[.14,1.47,0],.045,.045),.06);d=unir(d,osso(p,[0,1.45,0],[0,1.64,.015],.042,.033),.03);d=unir(d,ovo(p,[-.06,1.33,.07],[.058,.06,.05]),.03);d=unir(d,ovo(p,[.06,1.33,.07],[.058,.06,.05]),.03);
  // saia: um sino oco e partido
  if(y<1.2){const h=T((1.12-y)/1.1),r=.105+.43*Math.pow(h,.8)+.022*Math.sin(an*11)*h+.008*Math.sin(an*27)*h,q=Math.hypot(p[0],p[2]*1.12);let s=Math.abs(q-r)*.72-.009;s=Math.max(s,y-1.14);const bico=.2+.17*Math.abs(((an*2.1+9)%1)-.5)*2+.13*Math.sin(an*3+1)+.05*Math.sin(an*13);s=Math.max(s,(bico-y)*.6);const bur=bola(p,[.27,.62,.27],.13+.03*Math.sin(an*31));s=Math.max(s,-bur*.8);d=unir(d,s,.02)}
  return d};
 G.add(malha(esculpir(corpo,[-.62,.0,-.6],[.62,1.72,.6],.0085*k,loica),M,[['raiz',[0,.1,0],[0,.95,0],.2],['tronco',[0,1.2,0],[0,1.5,0],.1]]));
 G.add(malha(esculpir(bra,[-.45,.6,-.1],[.45,1.56,.75],.0055*kb,loica),M,BR));
 // dentro da saia: pernas de osso e sombra
 const pern=conjunto([...cad([[-.09,1,0],[-.12,.55,.05],[-.1,.06,-.02],[-.11,.02,.12]],[.045,.024,.018,.014],.02),...cad([[.09,1,0],[.1,.56,.0],[.14,.06,.04],[.17,.02,.17]],[.045,.024,.018,.014],.02)],.02);G.add(malha(esculpir(pern,[-.2,-.01,-.1],[.24,1.08,.26],.011*k,pele([.33,.13,.1])),M_pele(.3,.8),'raiz'));
 // cabeça: duas metades que se afastam e, no meio, o que lá estava
 const cab=new THREE.Group();cab.position.set(0,1.74,.03);cab.userData.osso='cabeca';cab.rotation.set(.04,0,0);cab.scale.setScalar(1.22);G.add(cab);
 const inteira=(p)=>{let d=ovo(p,[0,.01,-.005],[.074,.1,.086]);d=unir(d,ovo(p,[0,-.06,.02],[.046,.052,.055]),.04);d=unir(d,osso(p,[0,.02,.08],[0,-.022,.098],.006,.0105),.014);for(const s of [-1,1]){d=tirar(d,ovo(p,[s*.03,.014,.088],[.019,.0125,.02]),.008);d=unir(d,ovo(p,[s*.037,-.024,.062],[.021,.018,.02]),.018)}d=unir(d,ovo(p,[0,-.052,.079],[.02,.0085,.009]),.006);return d};
 const pint=(p,n,ao)=>{let c=[.86,.85,.81].map(x=>x*(.78+.35*fbm(p[0]*30,p[1]*30,3)));const ex=Math.abs(p[0])-.03,ey=p[1]-.014;if(p[2]>.03){const r=Math.hypot(ex/1.5,ey);if(r<.0115)c=[.012,.012,.02];if(Math.abs(ey-.027+ex*ex*9)<.0022&&Math.abs(ex)<.02)c=[.04,.09,.36];if(Math.hypot(p[0]*.55,p[1]+.052)<.0105)c=[.3,.018,.02];if(Math.abs(ex+.002)<.0022&&ey<-.01&&ey>-.075)c=mix(c,[.03,.06,.3],.85)}const q=Math.abs(fbm(p[0]*22+4,p[1]*22+p[2]*20,3)-.5);if(q<.006)c=[.05,.03,.03];const lag=Math.abs(Math.abs(p[0])-.031-.003*Math.sin(p[1]*120));if(p[1]<.004&&p[1]>-.1&&p[2]>.03&&lag<.0042)c=[.012,.01,.016];return c.map(x=>x*(.12+.88*ao))};
 const fenda=(y,z)=>.004*Math.sin(y*160)+.005*Math.sin(y*71+z*40);
 for(const s of [-1,1]){const f=(p)=>{let d=Math.abs(inteira(p)+.0045)-.0045;d=Math.max(d,-(s*p[0])+s*fenda(p[1],p[2])+.0015);if(s>0)d=Math.max(d,-(bola(p,[.06,.07,.04],.036)+.005*Math.sin(p[1]*210+p[2]*160)));return d};const g=esculpir(f,[-.09,-.13,-.11],[.09,.13,.12],.0031*kc,pint),m=malha(g,M),e=new THREE.Group();e.userData.osso=s<0?'metadeE':'metadeD';m.position.set(0,0,.08);e.position.set(s*.002,0,-.08);e.add(m);cab.add(e)}
 const carne=(p)=>{let d=ovo(p,[0,0,.0],[.044,.09,.072]);d+=Math.sin(p[1]*190+Math.sin(p[0]*90)*2)*.0022+(fbm(p[0]*50,p[1]*50+p[2]*30,3)-.5)*.011;d=tirar(d,ovo(p,[0,-.026,.07],[.0165,.052,.045]),.008);d=tirar(d,bola(p,[.001,.05,.062],.0135),.004);return d};
 cab.add(malha(esculpir(carne,[-.07,-.11,-.09],[.07,.11,.09],.003*kb,pele([.42,.05,.04],{extra:(p,n,c)=>mix(c,[.012,.002,.002],ss(.056,.03,p[2]))})),M_pele(.16,1)));
 const o=olho(.0145,'#7f98a8',.3);o.position.set(.001,.05,.06);cab.add(o);dentes(cab,[0,-.026,.073],.0155,.048,11,.0085,{abre:1.2,raio:.003,recuo:.006,afia:1});
 for(let i=0;i<5;i++){const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([-1,-.4,.3,1].map((x,k)=>new THREE.Vector3(x*.05+.0,-.075+i*.034+R(-.008,.008),.062+(k%3?.018:.0)+R(-.004,.004)))),6,.0013,4);cab.add(malha(g,M_pele(.2,1)));g.setAttribute('color',new THREE.Float32BufferAttribute(new Array(g.attributes.position.count*3).fill(0).map((_,i)=>i%3?.02:.22),3))}
 G.userData={esqueleto:{raiz:[null,[0,0,0]],tronco:['raiz',[0,1.1,0]],cabeca:['tronco',[0,1.64,.015]],metadeE:['cabeca',[0,1.74,-.068]],metadeD:['cabeca',[0,1.74,-.068]],bracoE:['tronco',brL_[0]],anteE:['bracoE',brL_[1]],maoE:['anteE',brL_[2]],bracoD:['tronco',brR_[0]],anteD:['bracoD',brR_[1]],maoD:['anteD',brR_[2]]}};return G};

/* 2. O Avesso: anda de costas dobradas, com a cabeça pendurada ao contrário */
export const avesso=()=>{semear(8);const G=new THREE.Group();
 // z para a frente. ombros à frente, ancas atrás, barriga para cima
 const omb=[0,.74,.26],anc=[0,.82,-.42];
 const bE=[[-.17,.74,.27],[-.47,1.02,.4],[-.5,.1,.62]],bD=[[.17,.74,.27],[.5,.9,.24],[.42,.09,.74]],pE=[[-.1,.82,-.42],[-.42,1.22,-.5],[-.52,.08,-.78]],pD=[[.1,.82,-.42],[.4,1.28,-.36],[.62,.08,-.52]];
 const l=[...cad(bE,[.042,.031,.021],.02),...cad(bD,[.042,.031,.021],.02),...cad(pE,[.062,.042,.025],.03),...cad(pD,[.062,.042,.025],.03),...maoL(bE[2],[-.3,-.42,.85],[0,1,.4],1.5,.16,1,1,1.6),...maoL(bD[2],[.35,-.42,.85],[0,1,.4],1.5,.16,-1,1,1.6),...maoL(pE[2],[-.4,-.4,-.7],[0,1,-.4],1.25,.1,1,1.1,1.4),...maoL(pD[2],[.55,-.4,-.5],[0,1,-.4],1.25,.1,-1,1.1,1.4)];
 for(const j of [bE[1],bD[1],pE[1],pD[1]])l.push([j,som(j,[0,.012,0]),.036,.03,.015]);
 l.push([som(bE[0],[-.05,.05,.02]),som(bE[0],[-.17,.16,.07]),.034,.03,.03],[som(bD[0],[.06,.03,0]),som(bD[0],[.19,.09,-.02]),.034,.03,.03],[som(bE[1],[-.004,-.14,.03]),som(bE[1],[-.01,-.36,.08]),.032,.018,.03],[som(bD[1],[-.012,-.12,.09]),som(bD[1],[-.035,-.34,.2]),.032,.018,.03],[som(pE[0],[-.07,.09,-.02]),som(pE[0],[-.2,.26,-.05]),.06,.045,.03],[som(pD[0],[.07,.11,0]),som(pD[0],[.18,.27,.03]),.06,.045,.03],[som(pE[1],[-.02,-.2,-.09]),som(pE[1],[-.05,-.5,-.18]),.044,.024,.03],[som(pD[1],[.045,-.2,-.07]),som(pD[1],[.1,-.5,-.12]),.044,.024,.03]);const mem=conjunto(l,.014);
 const eixo=[[0,.8,-.44],[0,.99,-.2],[0,.98,.08],[0,.78,.28]];
 const corpo=(p)=>{let d=cadeia(p,eixo,[.1,.078,.12,.1],.09);d=unir(d,osso(p,[-.15,.75,.27],[.15,.75,.27],.05,.05),.05);d=unir(d,osso(p,[-.09,.82,-.42],[.09,.82,-.42],.066,.066),.05);
  // barriga colada às costas e costelas a romper
  d=tirar(d,ovo(p,[0,1.13,-.2],[.11,.1,.14]),.05);
  const zz=p[2]+Math.abs(p[0])*.35;if(p[2]>-.12&&p[2]<.27&&p[1]>.7){const m=ss(-.12,-.03,p[2])*ss(.27,.16,p[2]);d-=.02*m*(Math.max(0,Math.sin(zz*92))-.35)*ss(.0,.03,Math.abs(p[0]))}
  d=unir(d,mem(p),.028);
  // pescoço partido: cai da frente dos ombros até à cabeça
  d=unir(d,cadeia(p,[[0,.76,.3],[.015,.7,.44],[0,.58,.475]],[.056,.04,.036],.03),.035);for(const q of [-1,1])d=unir(d,osso(p,[q*.05,.77,.33],[q*.02,.6,.5],.009,.007),.012);
  return d};
 const co=pele([.4,.43,.44],{extra:(p,n,c)=>{const k=ss(.35,.02,p[1]);c=mix(c,[.05,.03,.025],k*.75);return c}});
 G.add(malha(rugas(esculpir(corpo,[-.95,-.02,-1.12],[.98,1.38,1.08],.0105,co),70,.45),M_pele(.42,.5),[['tronco',[0,.84,-.44],[0,.95,.1],.1],['tronco',[0,.95,.1],[0,.78,.26],.09],['pescoco',[0,.74,.34],[0,.6,.47],.035],...[['E',bE],['D',bD]].flatMap(([q,b])=>[['braco'+q,b[0],b[1],.036],['ante'+q,b[1],b[2],.026],['mao'+q,b[2],som(b[2],[0,-.05,.2]),.02]]),...[['E',pE],['D',pD]].flatMap(([q,b])=>[['coxa'+q,b[0],b[1],.05],['perna'+q,b[1],b[2],.033],['pe'+q,b[2],som(b[2],[q==='E'?-.05:.05,-.04,-.15]),.02]])]));
 const cab=new THREE.Group();cab.position.set(0,.47,.5);cab.userData.osso='cabeca';cab.rotation.set(.1,0,Math.PI);cab.scale.setScalar(1.18);G.add(cab);
 const cr_=(p)=>{let d=ovo(p,[0,.03,-.02],[.078,.09,.098]);d=unir(d,ovo(p,[0,-.035,.025],[.056,.055,.055]),.035);
  for(const s of [-1,1]){d=unir(d,osso(p,[s*.05,-.0,.052],[s*.066,.0,-.01],.0135,.009),.014);d=unir(d,osso(p,[s*.012,.034,.082],[s*.05,.038,.062],.0095,.008),.012);d=tirar(d,ovo(p,[s*.031,.012,.084],[.0205,.0195,.032]),.008);d=unir(d,cadeia(p,[[s*.062,-.02,.0],[s*.056,-.095,.02],[s*.022,-.142,.056],[0,-.147,.062]],[.013,.012,.0125,.013],.012),.016);d=unir(d,osso(p,[s*.05,-.02,.045],[s*.042,-.115,.05],.0042,.0036),.012);d=unir(d,osso(p,[s*.057,-.02,.02],[s*.053,-.1,.03],.004,.004),.012)}
  d=unir(d,osso(p,[0,.022,.086],[0,-.006,.1],.006,.0085),.012);d=tirar(d,ovo(p,[0,-.012,.103],[.0085,.0065,.012]),.003);
  d=tirar(d,ovo(p,[0,-.079,.06],[.038,.052,.075]),.012);return d-.0012*Math.sin(p[1]*330+Math.sin(p[0]*70)*2)*ss(.03,.07,p[1])};
 const cc=pele([.46,.48,.48],{extra:(p,n,c)=>{const b=ovo(p,[0,-.079,.06],[.038,.052,.075]);c=mix(c,[.16,.012,.01],ss(.02,.0,b)*.9);if(b<.004&&p[2]<.05)c=[.012,.002,.002];for(const s of [-1,1])c=mix(c,[.06,.012,.02],ss(.035,.012,bola(p,[s*.031,.012,.08],0))*.85);return c}});
 cab.add(malha(rugas(esculpir(cr_,[-.1,-.18,-.14],[.1,.14,.13],.003,cc),260,.3),M_pele(.36,.6)));
 for(const s of [-1,1]){const o=olho(.0185,'#3c4038',.42);o.position.set(s*.031,.012,.071);o.rotation.set(s*.1,s*-.12,0);cab.add(o)}
 dentes(cab,[0,-.079,.075],.034,.05,12,.0105,{raio:.0052,recuo:.03,abre:.95});
 // língua comprida, a cair para a testa
 const lin=(p)=>cadeia(p,[[0,-.1,.02],[0,-.085,.09],[.03,-.055,.118],[.052,-.02,.112],[.06,.02,.104]],[.015,.014,.0115,.0085,.0035],.012);cab.add(malha(esculpir(lin,[-.05,-.14,-.02],[.08,.15,.17],.003,pele([.2,.03,.035])),M_pele(.12,1)));
 // cabelo ralo e molhado, até ao chão
 const cab_='cabelo';for(let i=0;i<130;i++){const a=R(6.28),r=R(.02,.08),x=Math.cos(a)*r,z=.5+Math.sin(a)*r*1.1-.02,y0=.4-Math.sqrt(Math.max(0,.0075-r*r))*.9,L=R(.12,.36);if(z>.55&&R()<.75)continue;const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[x,y0+.02,z],[x*1.1+R(-.02,.02),y0-L*.45,z+R(-.02,.02)],[x*1.25+R(-.04,.04),Math.max(.012,y0-L),z+R(-.04,.04)]].map(q=>new THREE.Vector3(...q))),5,R(.0009,.0024),3);G.add(malha(g,cab_,'cabeca'))}
 G.userData={esqueleto:{raiz:[null,[0,0,0]],tronco:['raiz',[0,.85,-.05]],pescoco:['tronco',[0,.76,.3]],cabeca:['pescoco',[0,.58,.475]],...Object.fromEntries([['E',bE],['D',bD]].flatMap(([q,b])=>[['braco'+q,['tronco',b[0]]],['ante'+q,['braco'+q,b[1]]],['mao'+q,['ante'+q,b[2]]]])),...Object.fromEntries([['E',pE],['D',pD]].flatMap(([q,b])=>[['coxa'+q,['tronco',b[0]]],['perna'+q,['coxa'+q,b[1]]],['pe'+q,['perna'+q,b[2]]]]))}};return G};

/* 3. A Viúva: dois metros e meio, o véu negro e o queixo até ao peito */
export const viuva=()=>{semear(11);const G=new THREE.Group();
 const bE=[[-.17,1.98,0],[-.36,1.5,.1],[-.3,1.02,.34]],bD=[[.17,1.98,0],[.4,1.62,.16],[.27,1.55,.6]];
 const l=[...cad(bE,[.036,.024,.018],.02),...cad(bD,[.036,.024,.018],.02),...maoL(bE[2],[.05,-1,.3],[-.3,.2,.9],2.5,.3,1,.98,1.1),...maoL(bD[2],[-.12,-.1,1],[0,1,.1],2.5,.42,-1,.98,1.1)];
 for(const j of [bE[1],bD[1]])l.push([j,som(j,[0,.01,0]),.029,.027,.012]);const mem=conjunto(l,.012);
 const corpo=(p)=>{let d=ovo(p,[0,1.8,-.01],[.135,.24,.085]);d=unir(d,osso(p,[-.16,1.98,0],[.16,1.98,0],.034,.034),.05);for(const s of [-1,1])d=unir(d,osso(p,[s*.02,1.955,.07],[s*.17,1.99,.03],.0095,.0085),.012);d=unir(d,osso(p,[0,1.98,0],[0,2.18,.05],.036,.032),.03);const y=p[1]-Math.abs(p[0])*.6;if(p[1]<1.95&&p[1]>1.5&&p[2]>-.02)d-=.0085*Math.max(0,Math.sin(y*112))*ss(.008,.03,Math.abs(p[0]))*ss(1.5,1.6,p[1])*ss(1.95,1.9,p[1]);return unir(d,mem(p),.02)};
 const co=pele([.52,.5,.47],{extra:(p,n,c)=>{const ponta=Math.max(ss(.88,.5,p[1])*(p[0]<0?1:0),ss(.78,.95,p[2]));return mix(c,[.015,.012,.014],ponta*.92)}});
 G.add(malha(rugas(esculpir(corpo,[-.5,.42,-.14],[.5,2.24,1.12],.0095,co),80,.4),M_pele(.5,.3),[['tronco',[0,1.62,0],[0,1.95,0],.09],['cabeca',[0,2.12,.04],[0,2.2,.06],.03],...[['E',bE],['D',bD]].flatMap(([q,b])=>[['braco'+q,b[0],b[1],.03],['ante'+q,b[1],b[2],.02],['mao'+q,b[2],som(b[2],q==='E'?[.02,-.3,.1]:[-.04,-.05,.3]),.03]])]));
 // vestido: farrapos negros
 const saia=(p)=>{const an=Math.atan2(p[0],p[2]),y=p[1],h=T((1.72-y)/1.72);const r=.118+.36*Math.pow(h,1.5)+.03*Math.sin(an*9+y*2)*h+.014*Math.sin(an*23-y*3)*h,q=Math.hypot(p[0],p[2]*1.12);let s=Math.abs(q-r)*.75-.007;s=Math.max(s,y-1.74+.05*Math.sin(an*7));const bico=.02+.24*Math.pow(Math.abs(Math.sin(an*4.5+Math.sin(an*2)*2)),3);return Math.max(s,(bico-y)*.5)};
 const Mpano='pano',preto=(p,n,ao)=>{const f=.5+fbm(p[0]*40,p[1]*12+p[2]*40,3);return [.014*f*ao,.014*f*ao,.02*f*ao]};
 G.add(malha(esculpir(saia,[-.56,0,-.52],[.56,1.82,.52],.015,preto),Mpano,[['raiz',[0,0,0],[0,1.1,0],.3],['tronco',[0,1.45,0],[0,1.75,0],.1]]));
 const cab=new THREE.Group();cab.position.set(0,2.27,.09);cab.userData.osso='cabeca';cab.rotation.set(.3,0,0);cab.scale.setScalar(1.3);G.add(cab);
 const f=(p)=>{let d=ovo(p,[0,.03,-.02],[.068,.095,.088]);d=unir(d,ovo(p,[0,-.03,.025],[.046,.05,.05]),.035);
  for(const s of [-1,1]){d=unir(d,osso(p,[s*.044,-.004,.052],[s*.058,.0,-.01],.0115,.008),.013);d=tirar(d,ovo(p,[s*.0275,.02,.082],[.0185,.026,.038]),.009);
   d=unir(d,cadeia(p,[[s*.056,-.01,.0],[s*.05,-.13,.022],[s*.03,-.225,.05],[0,-.24,.058]],[.011,.0095,.0095,.0105],.012),.014);
   for(const [a,b] of [[.047,.05],[.036,.062],[.053,.03]])d=unir(d,osso(p,[s*a,-.03,b],[s*(a-.004),-.185,b-.006],.0024,.002),.013)}
  d=unir(d,osso(p,[0,.03,.084],[0,-.018,.092],.0042,.0058),.011);d=tirar(d,ovo(p,[0,-.125,.055],[.031,.098,.07]),.01);return d};
 const cc=pele([.68,.66,.62],{extra:(p,n,c)=>{const b=ovo(p,[0,-.125,.055],[.031,.098,.07]);c=mix(c,[.02,.012,.014],ss(.018,.0,b));if(b<.004)c=[.006,.002,.003];for(const s of [-1,1]){const e=ovo(p,[s*.0275,.02,.082],[.0185,.026,.038]);c=mix(c,[.004,.004,.006],ss(.007,-.002,e));if(p[1]<.0&&p[1]>-.09&&p[2]>.02&&Math.abs(Math.abs(p[0])-.029-.004*Math.sin(p[1]*90))<.0055)c=mix(c,[.006,.006,.008],.88)}return c}});
 cab.add(malha(rugas(esculpir(f,[-.09,-.27,-.13],[.09,.15,.12],.0033,cc),240,.28),M_pele(.45,.4)));
 cab.add(malha(esculpir((p)=>{const e=ovo(p,[0,.03,-.02],[.078,.106,.099])+Math.sin(p[0]*140+p[1]*40)*.0016;return Math.max(Math.abs(e)-.004,-(p[1]*.62-p[2]*.78+.012+.004*Math.sin(p[0]*170)))},[-.1,-.12,-.14],[.1,.15,.1],.0045,preto),Mpano));
 for(const s of [-1,1]){const o=new THREE.Object3D();o.userData={luz:.0027};o.position.set(s*.0275,.017,.06);cab.add(o)}
 dentes(cab,[0,-.125,.076],.029,.093,9,.0125,{afia:1,raio:.0045,recuo:.03,abre:.75});
 const fio='cabelo';for(let i=0;i<150;i++){const s=i%2?1:-1,a=R(.78,1.6)*s,r=.092,x=Math.sin(a)*r,z=.09+Math.cos(a)*r*.75,L=R(.5,1.25);const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[x*.5,2.4,z*.8],[x*1.12,2.29,z],[x*1.3+R(-.02,.02),2.05,z+.02+R(-.02,.03)],[x*1.5+R(-.05,.05),2.3-L*.8,z+R(-.03,.05)],[x*1.6+R(-.08,.08),2.3-L,z+R(-.04,.06)]].map(k=>new THREE.Vector3(...k))),9,R(.001,.0028),3);G.add(malha(g,fio,'cabelo'))}
 G.userData={esqueleto:{raiz:[null,[0,0,0]],tronco:['raiz',[0,1.4,0]],cabeca:['tronco',[0,2.12,.04]],cabelo:['tronco',[0,2.3,.05]],...Object.fromEntries([['E',bE],['D',bD]].flatMap(([q,b])=>[['braco'+q,['tronco',b[0]]],['ante'+q,['braco'+q,b[1]]],['mao'+q,['ante'+q,b[2]]]]))}};return G};

