(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Ed=["Driver","3-wood","5-wood","4-iron","5-iron","6-iron","7-iron","8-iron","9-iron","Pitching wedge","Gap wedge","Sand wedge","Lob wedge"],qt=(n,e,t,i)=>({long:n,short:e,left:t,right:i}),Yt=(n,e,t)=>({woods:n,irons:e,wedges:t}),Ad=["bomber","surgeon","shaper","scrambler","veteran"],cn={bomber:{id:"bomber",name:"Ingrid Halloran",first:"Ingrid",age:29,title:"Bomber",facts:["Driver carries 310","Big high draw, clears tall trees","Misses go long or wide, almost never short"],quote:"The trees are only in the way if you're under them.",background:"Former javelin thrower who took up golf at 22. Impatient, cheerful after disasters.",look:"Tall, sleeveless top, bright visor.",strength:"Over the top: her full shots clear trees nobody else can.",weakness:"Wedges and delicate shots. Her woods always draw.",carry:[310,278,255,232,218,205,191,176,161,146,130,113,95],run:Yt(.04,.02,.01),peak:Yt(42,40,34),flight:"Woods always draw, high. Irons and wedges fly straight.",miss:Yt({text:"Ingrid's woods miss long or wide",arrows:qt(3,0,2,2)},{text:"Ingrid's irons miss long, sometimes wide",arrows:qt(3,0,1,1)},{text:"Ingrid's wedges miss long",arrows:qt(3,1,1,1)})},surgeon:{id:"surgeon",name:"Desmond Clarke-Achebe",first:"Desmond",age:41,title:"Surgeon",facts:["Driver carries 260, dead straight","Deadly with irons","Misses are small and a little short"],quote:"I don't need the shortest way. I need my number.",background:"Piano tuner who still works mornings. Quiet and exact.",look:"Neat knitwear, glasses, one glove folded in a pocket.",strength:"Dead aim: irons finish closer to the target than anyone else's.",weakness:"Shortest hitter, and bad lies cost him more.",carry:[260,236,218,202,190,179,167,155,142,129,115,100,82],run:Yt(.05,.03,.015),peak:Yt(30,30,28),flight:"Always straight, medium height.",miss:Yt({text:"Desmond's woods miss a little short",arrows:qt(1,3,1,1)},{text:"Desmond's irons miss a little short",arrows:qt(0,3,1,1)},{text:"Desmond's wedges miss a little short",arrows:qt(1,3,1,1)})},shaper:{id:"shaper",name:"Lucia Varga",first:"Lucia",age:33,title:"Shaper",facts:["Driver carries 280","Bends it left or right, always","Misses curve too far"],quote:"Straight is just a curve with no imagination.",background:"Builds and flies competition kites, so she reads wind for fun. Playful, a show-off.",look:"Patterned shirt, wide trousers.",strength:"Both ways: choose the curve. Bend it into a crosswind and the wind stops mattering.",weakness:"A curve needs room. Riding the wind makes her wild.",carry:[280,252,232,212,200,188,176,163,149,135,120,104,86],run:Yt(.055,.03,.02),peak:Yt(30,30,27),flight:"Every full shot curves, either way by choice. Only punches fly straight.",miss:Yt({text:"Lucia's woods curve too far",arrows:qt(1,1,2,2)},{text:"Lucia's irons curve too far",arrows:qt(1,1,2,2)},{text:"Lucia's wedges miss any side",arrows:qt(1,1,1,1)})},scrambler:{id:"scrambler",name:"Arjun Kowalski",first:"Arjun",age:26,title:"Scrambler",facts:["Driver carries 275","Sand, rough and trees barely bother him","Misses go wide, either side"],quote:"Find it, hit it, sort it out from there.",background:"Learned on an overgrown nine-hole course where nobody mowed. Never worried.",look:"Scuffed shoes, bucket hat, odd clubs.",strength:"Great escape: bad lies cost him far less, and nobody is better around the green.",weakness:"Wild with woods, on either side.",carry:[275,246,226,207,195,183,171,158,145,131,117,101,84],run:Yt(.055,.04,.02),peak:Yt(29,29,27),flight:"Straight on average, wide spread.",miss:Yt({text:"Arjun's woods miss wide, either side",arrows:qt(1,1,3,3)},{text:"Arjun's irons miss wide, either side",arrows:qt(1,1,2,2)},{text:"Arjun's wedges miss any side",arrows:qt(1,1,1,1)})},veteran:{id:"veteran",name:"Mei-Lin Foster",first:"Mei-Lin",age:58,title:"Veteran",facts:["Driver carries 265, low, and runs 30 more","Wind barely touches it","Cannot stop the ball quickly"],quote:"The ground never lied to me. The wind has.",background:"Retired ferry captain who has played in sea wind for forty years. Calm, dry humour.",look:"Windproof jacket, silver hair, flat cap.",strength:"Under the wind: only a third of it reaches her ball. Calm long putter.",weakness:"Low ball cannot clear trees, and cannot stop short of trouble.",carry:[265,240,222,203,191,179,167,154,141,127,113,97,80],run:Yt(.115,.09,.05),peak:Yt(17,16,16),flight:"Always straight, low, with a long run.",miss:Yt({text:"Mei-Lin's woods come up short or run through",arrows:qt(2,2,1,1)},{text:"Mei-Lin's irons come up short or run through",arrows:qt(3,3,1,1)},{text:"Mei-Lin's wedges run through or come up short",arrows:qt(3,2,1,1)})}},pt={x0:-280,x1:120,y0:-40,y1:610},co=Math.PI/180,zr=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){const a=n[s],l=n[r];a[1]>t!=l[1]>t&&e<(l[0]-a[0])*(t-a[1])/(l[1]-a[1])+a[0]&&(i=!i)}return i},ho=(n,e,t,i,s,r)=>{const a=s-t,l=r-i,o=((n-t)*a+(e-i)*l)/(a*a+l*l);return o<0?0:o>1?1:o},ul=(n,e,t,i,s,r)=>{const a=ho(n,e,t,i,s,r);return Math.hypot(n-t-a*(s-t),e-i-a*(r-i))},Dh=(n,e,t)=>{let i=1/0;for(let s=0,r=n.length-1;s<n.length;r=s++)i=Math.min(i,ul(e,t,n[s][0],n[s][1],n[r][0],n[r][1]));return i},Sa=(n,e,t)=>(zr(n,e,t)?-1:1)*Dh(n,e,t),ba=(n,e,t)=>{let i=1/0;for(let s=1;s<n.length;s++)i=Math.min(i,ul(e,t,n[s-1][0],n[s-1][1],n[s][0],n[s][1]));return i},jl=(n,e,t,i)=>(Math.hypot(n/t,e/i)-1)*Math.min(t,i),Td=["water","green","sand","fringe","trees","fairway","rough"],Dn=1,ec=.7072;function Ih(n){const e=n.green,t=Math.cos(e.rot*co),i=Math.sin(e.rot*co),s=(C,D,L)=>{const N=C-e.c[0],B=D-e.c[1];return jl(B*t+N*i,N*t-B*i,e.a+L,e.b+L)},r=(C,D)=>{let L=1/0;for(const N of n.water)L=Math.min(L,N.w?ba(N.p,C,D)-N.w:Sa(N.p,C,D));return L},a=(C,D)=>{let L=1/0;for(const N of n.bunkers)L=Math.min(L,jl(C-N[0],D-N[1],N[2],N[3]));return L},l=(C,D)=>{let L=1/0;for(const N of n.trees)L=Math.min(L,Sa(N.p,C,D));return L},o=n.fairway,c=(C,D)=>{let L=1/0;for(let N=1;N<o.length;N++){const B=o[N-1],G=o[N],k=ho(C,D,B[0],B[1],G[0],G[1]),X=Math.hypot(G[0]-B[0],G[1]-B[1]),W=Math.hypot(C-B[0]-k*(G[0]-B[0]),D-B[1]-k*(G[1]-B[1]))-(B[2]+k*(G[2]-B[2]));L=Math.min(L,W/(1+Math.abs(G[2]-B[2])/X))}return L},u=[r,(C,D)=>s(C,D,0),a,(C,D)=>s(C,D,3),l,c],d=(C,D)=>{for(const L of n.water)if(L.w?ba(L.p,C,D)<=L.w:zr(L.p,C,D))return 0;if(s(C,D,0)<=0)return 1;if(a(C,D)<=0)return 2;if(s(C,D,3)<=0)return 3;for(const L of n.trees)if(zr(L.p,C,D))return 4;return c(C,D)<=0?5:6},h=(pt.x1-pt.x0)/Dn,p=(pt.y1-pt.y0)/Dn,g=new Uint8Array(h*p),x=(C,D)=>{const L=pt.x0+(C+.5)*Dn,N=pt.y0+(D+.5)*Dn;let B=7;for(let G=0;G<6;G++){const k=u[G](L,N);if(Math.abs(k)<ec){B=9;break}if(k<0){B=G+1;break}}return g[D*h+C]=B},m=(C,D)=>{if(!(C>=pt.x0&&C<pt.x1&&D>=pt.y0&&D<pt.y1))return"trees";const L=Math.floor((C-pt.x0)/Dn),N=Math.floor((D-pt.y0)/Dn),B=g[N*h+L]||x(L,N);return Td[B===9?d(C,D):B-1]},f=(C,D)=>{let L=0;for(const N of n.trees)N.h>L&&zr(N.p,C,D)&&(L=N.h);return L},_=new Int16Array(h*p).fill(-1),y=[0,...new Set(n.trees.map(C=>C.h))],b=(C,D)=>{if(!(C>=pt.x0&&C<pt.x1&&D>=pt.y0&&D<pt.y1))return 0;const L=Math.floor((C-pt.x0)/Dn),N=Math.floor((D-pt.y0)/Dn),B=N*h+L;if(_[B]===-1){const G=pt.x0+(L+.5)*Dn,k=pt.y0+(N+.5)*Dn;_[B]=n.trees.some(X=>Dh(X.p,G,k)<ec)?-2:y.indexOf(f(G,k))}return _[B]===-2?f(C,D):y[_[B]]},A=n.centreline,M=[0];for(let C=1;C<A.length;C++)M.push(M[C-1]+Math.hypot(A[C][0]-A[C-1][0],A[C][1]-A[C-1][1]));const v=(C,D,L)=>{if(L<=C[0].s)return D(0);for(let N=1;N<C.length;N++)if(L<=C[N].s)return D(N-1)+(L-C[N-1].s)/(C[N].s-C[N-1].s)*(D(N)-D(N-1));return D(C.length-1)};return{hole:n,lieAt:m,treeTop:b,heightAt:(C,D)=>{let L=1/0,N=0,B=0;for(let G=1;G<A.length;G++){const k=A[G-1],X=A[G],W=M[G]-M[G-1],J=ho(C,D,k[0],k[1],X[0],X[1]),de=C-k[0]-J*(X[0]-k[0]),ve=D-k[1]-J*(X[1]-k[1]),He=Math.hypot(de,ve);He<L&&(L=He,N=M[G-1]+J*W,B=(de*(X[1]-k[1])-ve*(X[0]-k[0]))/W)}return v(n.elevation,G=>n.elevation[G].z,N)+v(n.crossfall,G=>n.crossfall[G].pct,N)/100*B},lineAt:(C,D)=>{let L=1/0,N=0,B=0;for(let G=1;G<A.length;G++){const k=A[G-1],X=A[G],W=ul(C,D,k[0],k[1],X[0],X[1]);W<L-1e-9&&(L=W,N=Cd(k,X),B=((C-k[0])*(X[1]-k[1])-(D-k[1])*(X[0]-k[0]))/Math.hypot(X[0]-k[0],X[1]-k[1]))}return{heading:N,off:B}},waterNoun:(C,D)=>{let L=1/0,N="water";for(const B of n.water){const G=B.w?ba(B.p,C,D)-B.w:Sa(B.p,C,D);G<L&&(L=G,N=B.w?"creek":"pond")}return N}}}const Rd=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]),Cd=(n,e)=>Math.atan2(e[0]-n[0],e[1]-n[1])/co,tc=n=>n.centreline.reduce((e,t,i,s)=>i?e+Rd(s[i-1],t):0,0),Us=n=>typeof n=="number"&&Number.isFinite(n),yn=(n,e=2)=>Array.isArray(n)&&n.length===e&&n.every(Us);function Pd(n){const e=[],t=(a,l)=>(a||e.push(l),a);t(typeof n.id=="string"&&!!n.id,"id"),t(typeof n.name=="string"&&!!n.name,"name"),t([3,4,5].includes(n.par),"par must be 3, 4 or 5"),t(Us(n.yards)&&n.yards>0,"yards"),t(yn(n.tee?.p)&&n.tee.p[0]===0&&n.tee.p[1]===0,"tee must be at 0,0");const i=[t(Array.isArray(n.centreline)&&n.centreline.length>1&&n.centreline.every(a=>yn(a)),"centreline"),t(Array.isArray(n.fairway)&&n.fairway.length>1&&n.fairway.every(a=>yn(a,3)&&a[2]>0),"fairway"),t(yn(n.green?.c)&&n.green.a>0&&n.green.b>0&&Us(n.green.rot)&&yn(n.green.tilt),"green"),t(Array.isArray(n.pins)&&n.pins.length===4&&n.pins.every(a=>yn(a)),"four pins needed"),t(yn(n.bail),"bail"),t(Array.isArray(n.bunkers)&&n.bunkers.every(a=>yn(a,4)&&a[2]>0&&a[3]>0),"bunkers"),t(Array.isArray(n.water)&&n.water.every(a=>Array.isArray(a.p)&&a.p.length>=(a.w?2:3)&&a.p.every(l=>yn(l))&&(a.w===void 0||a.w>0)),"water"),t(Array.isArray(n.trees)&&n.trees.every(a=>Us(a.h)&&a.h>0&&Array.isArray(a.p)&&a.p.length>=3&&a.p.every(l=>yn(l))&&["pine","broadleaf"].includes(a.species)&&Us(a.density)),"trees")];for(const[a,l]of[["elevation",n.elevation?.map(o=>[o.s,o.z])],["crossfall",n.crossfall?.map(o=>[o.s,o.pct])]])i.push(t(!!l&&l.length>0&&l.every(o=>yn(o))&&l.every((o,c)=>!c||o[0]>l[c-1][0]),`${a} must rise in s`));if(i.includes(!1))return e;t(n.centreline[0][0]===0&&n.centreline[0][1]===0,"centreline must start at the tee"),t(Math.abs(tc(n)-n.yards)<=2,`centreline is ${tc(n).toFixed(1)}, yards says ${n.yards}`);const s=Ih(n);n.pins.forEach((a,l)=>{t(s.lieAt(a[0],a[1])==="green",`pin ${l} is not on the green`);for(let o=0;o<36;o++){const c=a[0]+2.5*Math.sin(o*Math.PI/18),u=a[1]+2.5*Math.cos(o*Math.PI/18);if(s.lieAt(c,u)!=="green"){e.push(`pin ${l} is within 2.5 yd of the green edge`);break}}}),t(["green","fringe","fairway","rough"].includes(s.lieAt(n.bail[0],n.bail[1])),"bail must be dry and clear"),t(s.lieAt(0,0)!=="water"&&s.lieAt(0,0)!=="trees","tee is in trouble");const r=a=>a[0]>=pt.x0&&a[0]<pt.x1&&a[1]>=pt.y0&&a[1]<pt.y1;return t([...n.centreline,...n.pins,n.bail,...n.trees.flatMap(a=>a.p),...n.water.flatMap(a=>a.p)].every(r),"points outside the data box"),e}const Ld="slide",Dd="The Slide",Id=5,Nd=575,Ud={p:[0,0],heading:0},Fd=[[0,0],[0,250],[-30,330],[-75,440],[-107,556]],Od=[[0,120,18],[0,205,17],[0,230,21],[0,250,18],[-11,278,20],[-19,301,13],[-30,330,13],[-75,440,20],[-101,530,16]],Bd={c:[-107,556],a:12,b:18,rot:15,tilt:[2,30]},kd=[[-118,556],[-107,557],[-97,561],[-107,549]],zd=[-107,530],Hd=[[22,305,6,9],[-124,540,8,5],[-88,541,8,5],[-11,286,6,8],[10,210,4,6],[-9,322,4,6]],Gd=[],$d=[{h:26,p:[[-200,40],[-36,40],[-34,250],[-62,320],[-110,420],[-146,520],[-150,584],[-200,584]],species:"pine",density:.6},{h:26,p:[[36,40],[115,40],[115,584],[-64,584],[-62,530],[-40,480],[30,320]],species:"pine",density:.6},{h:26,p:[[-200,584],[115,584],[115,608],[-200,608]],species:"pine",density:.6}],Vd=[{s:0,z:0},{s:120,z:-10},{s:240,z:-17},{s:340,z:-17},{s:480,z:-22},{s:575,z:-24}],Wd=[{s:0,pct:0},{s:230,pct:0},{s:290,pct:-2},{s:400,pct:-2},{s:460,pct:0}],Xd={id:Ld,name:Dd,par:Id,yards:Nd,tee:Ud,centreline:Fd,fairway:Od,green:Bd,pins:kd,bail:zd,bunkers:Hd,water:Gd,trees:$d,elevation:Vd,crossfall:Wd},qd="fuse",Yd="Short Fuse",Zd=4,Kd=350,Qd={p:[0,0],heading:0},Jd=[[0,0],[0,180],[4,260],[14,350]],jd=[[0,110,17],[0,180,18],[1,205,19],[2,230,21],[4,260,15],[6,280,12],[11,325,12]],ef={c:[14,350],a:13,b:10,rot:0,tilt:[3,-84]},tf=[[8,349],[14,342],[19,354],[14,358]],nf=[22,332],sf=[[-19,232,4,6],[-23,246,4,6],[-17,257,4,5],[-24,264,4,5],[2,336,5,4],[22,244,4,8],[27,296,6,4],[1,305,6,8]],rf=[],af=[{h:26,p:[[-115,10],[-34,10],[-40,384],[-115,384]],species:"pine",density:.6},{h:26,p:[[34,10],[115,10],[115,384],[46,384]],species:"pine",density:.6},{h:26,p:[[-115,384],[115,384],[115,424],[-115,424]],species:"pine",density:.6}],of=[{s:0,z:0},{s:100,z:-7},{s:220,z:-12},{s:300,z:-10},{s:350,z:-7}],lf=[{s:0,pct:0}],cf={id:qd,name:Yd,par:Zd,yards:Kd,tee:Qd,centreline:Jd,fairway:jd,green:ef,pins:tf,bail:nf,bunkers:sf,water:rf,trees:af,elevation:of,crossfall:lf},hf="drop",uf="The Drop",df=3,ff=180,pf={p:[0,0],heading:0},mf=[[0,0],[0,180]],gf=[[0,145,10],[2,160,12]],vf={c:[0,180],a:14,b:14,rot:0,tilt:[2.5,-180]},xf=[[-7,175],[6,174],[6,187],[-6,187]],_f=[7,166],Mf=[[-9,163,8,4],[16,189,6,4]],yf=[],Sf=[{h:26,p:[[-115,10],[-30,10],[-32,214],[-115,214]],species:"pine",density:.6},{h:26,p:[[30,10],[115,10],[115,214],[32,214]],species:"pine",density:.6},{h:26,p:[[-115,214],[115,214],[115,250],[-115,250]],species:"pine",density:.6}],bf=[{s:0,z:0},{s:60,z:-8},{s:180,z:-14}],wf=[{s:0,pct:0}],Ef={id:hf,name:uf,par:df,yards:ff,tee:pf,centreline:mf,fairway:gf,green:vf,pins:xf,bail:_f,bunkers:Mf,water:yf,trees:Sf,elevation:bf,crossfall:wf},Af="elbow",Tf="The Elbow",Rf=5,Cf=510,Pf={p:[0,0],heading:0},Lf=[[0,0],[0,210],[-25,275],[-95,340],[-205,417]],Df=[[0,120,15],[0,210,16],[-7,229,22],[-16,252,22],[-25,275,11],[-44,292,19],[-62,309,14],[-95,340,17],[-172,394,12]],If={c:[-205,417],a:15,b:14,rot:-55,tilt:[2,125]},Nf=[[-200,413],[-211,413],[-206,424],[-198,423]],Uf=[-222,440],Ff=[[-222,404,5,4],[-226,424,4,6],[-210,438,6,4],[-190,436,4,4]],Of=[{w:3.5,p:[[-100,-40],[-92,30],[-80,95],[-72,150],[-92,250],[-109,301],[-152,343],[-200,381],[-187,404],[-174,424],[-160,448],[-148,480],[-140,540],[-136,609]]}],Bf=[{h:26,p:[[-66,110],[-24,110],[-24,225],[-50,262],[-88,262]],species:"pine",density:.6},{h:28,p:[[-78,0],[-104,252],[-126,306],[-160,352],[-205,388],[-238,398],[-244,456],[-278,456],[-278,0]],species:"pine",density:.6},{h:28,p:[[-278,456],[-150,456],[-100,445],[-60,470],[-60,520],[-278,520]],species:"pine",density:.6},{h:28,p:[[30,10],[115,10],[115,470],[-60,470],[-100,440],[-90,359],[25,280]],species:"pine",density:.6}],kf=[{s:0,z:0},{s:90,z:-8},{s:200,z:-14},{s:320,z:-14},{s:420,z:-12},{s:510,z:-8}],zf=[{s:0,pct:0},{s:180,pct:0},{s:230,pct:4},{s:345,pct:4},{s:400,pct:0}],Hf={id:Af,name:Tf,par:Rf,yards:Cf,tee:Pf,centreline:Lf,fairway:Df,green:If,pins:Nf,bail:Uf,bunkers:Ff,water:Of,trees:Bf,elevation:kf,crossfall:zf},Gf="knoll",$f="Bald Knoll",Vf=4,Wf=440,Xf={p:[0,0],heading:0},qf=[[0,0],[0,240],[-10,340],[-14,440]],Yf=[[0,120,16],[0,205,20],[0,230,11],[0,240,15],[-1,255,21],[-4,280,11],[-6,305,16],[-9,330,11],[-13,415,14]],Zf={c:[-14,440],a:14,b:16,rot:0,tilt:[3,88]},Kf=[[-23,441],[-14,434],[-5,442],[-14,448]],Qf=[-22,424],Jf=[],jf=[],ep=[{h:27,p:[[-115,10],[-29,10],[-21,200],[-34,340],[-50,474],[-115,474]],species:"pine",density:.6},{h:27,p:[[28,10],[115,10],[115,474],[24,474],[26,340],[30,320]],species:"pine",density:.6},{h:27,p:[[-115,474],[115,474],[115,512],[-115,512]],species:"pine",density:.6}],tp=[{s:0,z:0},{s:120,z:-8},{s:240,z:-9},{s:340,z:-4},{s:440,z:5}],np=[{s:0,pct:-2}],ip={id:Gf,name:$f,par:Vf,yards:Wf,tee:Xf,centreline:qf,fairway:Yf,green:Zf,pins:Kf,bail:Qf,bunkers:Jf,water:jf,trees:ep,elevation:tp,crossfall:np},sp="chime",rp="Wind Chime",ap=3,op=155,lp={p:[0,0],heading:0},cp=[[0,0],[0,155]],hp=[[0,122,10],[0,129,12]],up={c:[0,155],a:9,b:17,rot:12,tilt:[1.5,-180]},dp=[[-10,154],[0,155],[9,158],[3,151]],fp=[-10,152],pp=[[1,143.5,6,2.2],[-8,169,6,3],[10,172,6,3]],mp=[{w:4.5,p:[[-280,110],[-200,118],[-130,121],[-70,128],[-20,133],[10,137],[40,141],[80,150],[119,155]]}],gp=[{h:24,p:[[-115,0],[-34,0],[-40,178],[-115,178]],species:"pine",density:.6},{h:24,p:[[34,0],[115,0],[115,186],[42,186]],species:"pine",density:.6},{h:24,p:[[-115,178],[-40,178],[42,186],[115,186],[115,230],[-115,230]],species:"pine",density:.6}],vp=[{s:0,z:0},{s:30,z:-2},{s:137,z:-10},{s:155,z:-8}],xp=[{s:0,pct:0}],_p={id:sp,name:rp,par:ap,yards:op,tee:lp,centreline:cp,fairway:hp,green:up,pins:dp,bail:fp,bunkers:pp,water:mp,trees:gp,elevation:vp,crossfall:xp},Mp="skip",yp="Skipping Stone",Sp=5,bp=530,wp={p:[0,0],heading:0},Ep=[[0,0],[0,300],[-8,400],[-10,530]],Ap=[[0,120,18],[0,205,18],[0,230,11],[0,255,21],[0,280,14],[0,300,18],[-2,330,11],[-8,400,18],[-9,476,15]],Tp={c:[-10,530],a:12,b:15,rot:0,tilt:[2,179]},Rp=[[-18,529],[-10,524],[-3,532],[-10,536]],Cp=[17,532],Pp=[[12,526,4,7],[-14,311,6,5]],Lp=[{p:[[-58,491],[-46,485],[-30,483],[-14,485],[2,484],[18,483],[32,485],[42,491],[45,500],[40,508],[26,512],[8,512],[-10,513],[-28,512],[-46,511],[-58,503]]},{p:[[-48,562],[-38,557],[-22,556],[-8,557],[6,556],[20,558],[30,564],[32,572],[24,579],[8,581],[-10,580],[-28,581],[-44,577],[-51,570]]}],Dp=[{h:26,p:[[-16,297],[-8,297],[-8,341],[-16,341]],species:"pine",density:.6},{h:26,p:[[-115,20],[-36,20],[-36,470],[-115,470]],species:"pine",density:.6},{h:26,p:[[36,20],[115,20],[115,470],[36,470]],species:"pine",density:.6},{h:26,p:[[-115,516],[-46,516],[-46,552],[-115,552]],species:"pine",density:.6},{h:26,p:[[46,516],[115,516],[115,552],[46,552]],species:"pine",density:.6},{h:26,p:[[-115,584],[115,584],[115,608],[-115,608]],species:"pine",density:.6}],Ip=[{s:0,z:0},{s:120,z:-8},{s:240,z:-13},{s:330,z:-12},{s:420,z:-14},{s:480,z:-19},{s:530,z:-20}],Np=[{s:0,pct:0}],Up={id:Mp,name:yp,par:Sp,yards:bp,tee:wp,centreline:Ep,fairway:Ap,green:Tp,pins:Rp,bail:Cp,bunkers:Pp,water:Lp,trees:Dp,elevation:Ip,crossfall:Np},Fp="mirror",Op="The Mirror",Bp=3,kp=170,zp={p:[0,0],heading:0},Hp=[[0,0],[3,170]],Gp=[[2,135,9],[3,148,10]],$p={c:[3,170],a:16,b:13,rot:-15,tilt:[3,-90]},Vp=[[-4,176],[-3,164],[10,176],[8,162]],Wp=[3,155],Xp=[[20,164,4,6],[18,180,5,4],[-9,184,4,4]],qp=[{p:[[-60,45],[-36,43],[-20,45],[-12,56],[-12,78],[-15,102],[-14,126],[-12,148],[-13,170],[-14,184],[-24,193],[-42,196],[-60,190],[-70,170],[-73,120],[-70,66]]}],Yp=[{h:26,p:[[34,10],[115,10],[115,208],[42,208]],species:"pine",density:.6},{h:26,p:[[-115,10],[-74,10],[-74,208],[-115,208]],species:"pine",density:.6},{h:26,p:[[-115,208],[115,208],[115,244],[-115,244]],species:"pine",density:.6}],Zp=[{s:0,z:0},{s:120,z:-11},{s:170,z:-9}],Kp=[{s:0,pct:0}],Qp={id:Fp,name:Op,par:Bp,yards:kp,tee:zp,centreline:Hp,fairway:Gp,green:$p,pins:Vp,bail:Wp,bunkers:Xp,water:qp,trees:Yp,elevation:Zp,crossfall:Kp},Jp="chute",jp="The Chute",em=4,tm=465,nm={p:[0,0],heading:0},im=[[0,0],[0,250],[22,330],[62,455]],sm=[[0,150,15],[0,250,13],[22,330,10],[53,427,22]],rm={c:[62,455],a:16,b:11,rot:18,tilt:[3,-162]},am=[[58,444],[63,455],[68,464],[59,460]],om=[58,434],lm=[[-12,285,6,7],[-8,340,6,7],[50,443,5,5],[78,452,4,7]],cm=[],hm=[{h:28,p:[[-115,10],[-17,10],[-19,215],[-52,300],[-42,350],[-3,486],[-115,486]],species:"pine",density:.6},{h:28,p:[[17,10],[115,10],[115,486],[104,486],[114,430],[84,316],[63,310],[22,235]],species:"pine",density:.6},{h:28,p:[[-115,486],[115,486],[115,524],[-115,524]],species:"pine",density:.6}],um=[{s:0,z:0},{s:120,z:-4},{s:465,z:20}],dm=[{s:0,pct:1}],fm={id:Jp,name:jp,par:em,yards:tm,tee:nm,centreline:im,fairway:sm,green:rm,pins:am,bail:om,bunkers:lm,water:cm,trees:hm,elevation:um,crossfall:dm},Nh=n=>(n&&typeof n=="object"&&!Object.isFrozen(n)&&(Object.freeze(n),Object.values(n).forEach(Nh)),n),Uh="Larkspur Hollow",Jt=Nh({slide:Xd,fuse:cf,drop:Ef,elbow:Hf,knoll:ip,chime:_p,skip:Up,mirror:Qp,chute:fm}),nc=new Map,ms=n=>{let e=nc.get(n);if(!e){const t=Pd(Jt[n]);if(t.length)throw new Error(`Hole ${n} is invalid: ${t.join("; ")}`);nc.set(n,e=Ih(Jt[n]))}return e};let uo=null,fo=!1;const pm=new URLSearchParams(location.search).get("mute")==="1",po=n=>{fo=n&&!pm,fo?uo?.resume():uo?.suspend()};function Ai(n,e,t,i,s,r,a=i){const l=Math.ceil(n.sampleRate*t),o=n.createBuffer(1,l,n.sampleRate),c=o.getChannelData(0);for(let p=0;p<l;p++)c[p]=Math.random()*2-1;const u=n.createBufferSource(),d=n.createBiquadFilter(),h=n.createGain();u.buffer=o,d.type="bandpass",d.frequency.setValueAtTime(i,e),d.frequency.exponentialRampToValueAtTime(a,e+t),d.Q.value=s,h.gain.setValueAtTime(r,e),h.gain.exponentialRampToValueAtTime(8e-4,e+t),u.connect(d).connect(h).connect(n.destination),u.start(e)}function tn(n,e,t,i,s,r=t){const a=n.createOscillator(),l=n.createGain();a.type="sine",a.frequency.setValueAtTime(t,e),a.frequency.exponentialRampToValueAtTime(r,e+i),l.gain.setValueAtTime(s,e),l.gain.exponentialRampToValueAtTime(8e-4,e+i),a.connect(l).connect(n.destination),a.start(e),a.stop(e+i)}function os(n){if(!fo)return;const e=uo??=new AudioContext,t=e.currentTime+.005;switch(e.state==="suspended"&&e.resume(),n){case"tick":tn(e,t,900,.04,.05);break;case"last5":tn(e,t,660,.07,.07);break;case"card":tn(e,t,420,.06,.04);break;case"wood":Ai(e,t,.09,2400,1.2,.5,900),tn(e,t,210,.09,.3,120);break;case"iron":Ai(e,t,.07,3400,1.6,.45,1500),tn(e,t,320,.06,.18,200);break;case"wedge":Ai(e,t,.1,1900,1,.35,700);break;case"putter":tn(e,t,1250,.05,.12,900);break;case"turf":tn(e,t,120,.12,.35,60),Ai(e,t,.08,500,.8,.15);break;case"sand":Ai(e,t,.28,1500,.6,.3,600);break;case"trees":Ai(e,t,.4,3200,.6,.22,1800),tn(e,t,260,.07,.25,180);break;case"water":tn(e,t,240,.22,.3,720),Ai(e,t+.03,.45,900,.6,.25,400);break;case"holed":[0,.07,.13,.18].forEach((i,s)=>tn(e,t+i,520-s*40,.05,.16));break;case"big":[523,659,784].forEach((i,s)=>tn(e,t+s*.09,i,.35,.12));break;case"win":[523,659,784,1046].forEach((i,s)=>tn(e,t+s*.12,i,.5,.13));break;case"loss":[440,392].forEach((i,s)=>tn(e,t+s*.18,i,.4,.1));break}}const dl="188",mm=0,ic=1,gm=2,ks=1,vm=2,Fs=3,Oi=0,$t=1,bt=2,rs=0,zs=1,sc=2,rc=3,ac=4,Fh=5,is=100,xm=101,_m=102,Mm=103,ym=104,mo=200,go=201,Sm=202,bm=203,Oh=204,Bh=205,wm=206,Em=207,Am=208,Tm=209,Rm=210,Cm=211,Pm=212,Lm=213,Dm=214,vo=0,xo=1,_o=2,Xs=3,Mo=4,yo=5,So=6,bo=7,fl=0,Im=1,Nm=2,Bn=0,kh=1,zh=2,Hh=3,Gh=4,pl=5,$h=6,Vh=7,Wh=300,_i=301,Bi=302,Hr=303,Gr=304,qs=1e3,Kn=1001,wo=1002,vt=1003,wa=1004,oc=1005,It=1006,Um=1007,Mi=1008,an=1009,Xh=1010,qh=1011,Ys=1012,ml=1013,zn=1014,vn=1015,Pn=1016,gl=1017,vl=1018,ls=1020,Yh=35902,Zh=35899,Kh=1021,Qh=1022,Tn=1023,ti=1026,Xn=1027,xl=1028,_l=1029,ki=1030,Ml=1031,yl=1033,$r=33776,Vr=33777,Wr=33778,Xr=33779,Eo=35840,Ao=35841,To=35842,Ro=35843,Co=36196,Po=37492,Lo=37496,Do=37488,Io=37489,Kr=37490,No=37491,Uo=37808,Fo=37809,Oo=37810,Bo=37811,ko=37812,zo=37813,Ho=37814,Go=37815,$o=37816,Vo=37817,Wo=37818,Xo=37819,qo=37820,Yo=37821,Zo=36492,Ko=36494,Qo=36495,Jo=36283,jo=36284,Qr=36285,el=36286,Fm=3200,Jr=0,Om=1,qn="",rn="srgb",jr="srgb-linear",ea="linear",nt="srgb",Ea=7680,Bm=519,km=512,zm=513,Hm=514,Jh=515,Gm=516,$m=517,jh=518,eu=519,Vm=35044,lc="300 es",Rn=2e3,Zs=2001;function Wm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xm(){const n=ta("canvas");return n.style.display="block",n}const cc={};function hc(...n){const e="THREE."+n.shift();console.log(e,...n)}function tu(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function De(...n){n=tu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function et(...n){n=tu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Qn(...n){const e=n.join(" ");e in cc||(cc[e]=!0,De(...n))}function qm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Ym={[vo]:vo,[_o]:So,[Mo]:Mo,[Xs]:yo,[xo]:xo,[So]:_o,[bo]:bo,[yo]:Xs};class Gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Aa=Math.PI/180,tl=180/Math.PI;function nr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function Zm(n,e){return(n%e+e)%e}function Ta(n,e,t){return(1-t)*n+t*e}function nl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Sl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Km(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Qm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class Ue{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let o=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||o!==h||c!==p||u!==g){let m=o*h+c*p+u*g+d*x;m<0&&(h=-h,p=-p,g=-g,x=-x,m=-m);let f=1-l;if(m<.9995){const _=Math.acos(m),y=Math.sin(_);f=Math.sin(f*_)/y,l=Math.sin(l*_)/y,o=o*f+h*l,c=c*f+p*l,u=u*f+g*l,d=d*f+x*l}else{o=o*f+h*l,c=c*f+p*l,u=u*f+g*l,d=d*f+x*l;const _=1/Math.sqrt(o*o+c*c+u*u+d*d);o*=_,c*=_,u*=_,d*=_}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const l=i[s],o=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],p=r[a+2],g=r[a+3];return e[t]=l*g+u*d+o*p-c*h,e[t+1]=o*g+u*h+c*d-l*p,e[t+2]=c*g+u*p+l*h-o*d,e[t+3]=u*g-l*d-o*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(i/2),u=l(s/2),d=l(r/2),h=o(i/2),p=o(s/2),g=o(r/2);switch(a){case"XYZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"YZX":this._x=h*u*d+c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d-h*p*g;break;case"XZY":this._x=h*u*d-c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d+h*p*g;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],u=t[6],d=t[10],h=i+l+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-o)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>l&&i>d){const p=2*Math.sqrt(1+i-l-d);this._w=(u-o)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(l>d){const p=2*Math.sqrt(1+l-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(o+u)/p}else{const p=2*Math.sqrt(1+d-i-l);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(o+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=i*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-i*c,this._z=r*u+a*c+i*o-s*l,this._w=a*u-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){const c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*i),u=2*(l*t-r*s),d=2*(r*i-a*t);return this.x=t+o*c+a*d-l*u,this.y=i+o*u+l*c-r*d,this.z=s+o*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ra.copy(this).projectOnVector(e),this.sub(Ra)}reflect(e){return this.sub(Ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ra=new F,uc=new gs;class Oe{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c)}set(e,t,i,s,r,a,l,o,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=o,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],g=i[8],x=s[0],m=s[3],f=s[6],_=s[1],y=s[4],b=s[7],A=s[2],M=s[5],v=s[8];return r[0]=a*x+l*_+o*A,r[3]=a*m+l*y+o*M,r[6]=a*f+l*b+o*v,r[1]=c*x+u*_+d*A,r[4]=c*m+u*y+d*M,r[7]=c*f+u*b+d*v,r[2]=h*x+p*_+g*A,r[5]=h*m+p*y+g*M,r[8]=h*f+p*b+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*a*u-t*l*c-i*r*u+i*l*o+s*r*c-s*a*o}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],d=u*a-l*c,h=l*o-u*r,p=c*r-a*o,g=t*d+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=d*x,e[1]=(s*c-u*i)*x,e[2]=(l*i-s*a)*x,e[3]=h*x,e[4]=(u*t-s*o)*x,e[5]=(s*r-l*t)*x,e[6]=p*x,e[7]=(i*o-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){const o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ca.makeScale(e,t)),this}rotate(e){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ca.makeRotation(-e)),this}translate(e,t){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ca=new Oe,dc=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fc=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jm(){const n={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===nt&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[jr]:{primaries:e,whitePoint:i,transfer:ea,toXYZ:dc,fromXYZ:fc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:i,transfer:nt,toXYZ:dc,fromXYZ:fc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}const Ke=Jm();function jn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function as(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Vi;class jm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vi===void 0&&(Vi=ta("canvas")),Vi.width=e.width,Vi.height=e.height;const s=Vi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Vi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ta("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(jn(t[i]/255)*255):t[i]=jn(t[i]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let e0=0;class bl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Pa(s[a].image)):r.push(Pa(s[a]))}else r=Pa(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Pa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}let t0=0;const La=new F;class Qt extends Gi{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,i=Kn,s=Kn,r=It,a=Mi,l=Tn,o=an,c=Qt.DEFAULT_ANISOTROPY,u=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=nr(),this.name="",this.source=new bl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(La).x}get height(){return this.source.getSize(La).y}get depth(){return this.source.getSize(La).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qs:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qs:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Wh;Qt.DEFAULT_ANISOTROPY=1;class it{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=$e(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const o=e.elements,c=o[0],u=o[4],d=o[8],h=o[1],p=o[5],g=o[9],x=o[2],m=o[6],f=o[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,b=(p+1)/2,A=(f+1)/2,M=(u+h)/4,v=(d+x)/4,S=(g+m)/4;return y>b&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=v/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=S/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=v/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-x)/_,this.z=(h-u)/_,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class n0 extends Gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new bl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends n0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class nu extends Qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class i0 extends Qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class at{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,l,o,c,u,d,h,p,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c,u,d,h,p,g,x,m)}set(e,t,i,s,r,a,l,o,c,u,d,h,p,g,x,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=l,f[13]=o,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new at().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Wi.setFromMatrixColumn(e,0).length(),r=1/Wi.setFromMatrixColumn(e,1).length(),a=1/Wi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,p=a*d,g=l*u,x=l*d;t[0]=o*u,t[4]=-o*d,t[8]=c,t[1]=p+g*c,t[5]=h-x*c,t[9]=-l*o,t[2]=x-h*c,t[6]=g+p*c,t[10]=a*o}else if(e.order==="YXZ"){const h=o*u,p=o*d,g=c*u,x=c*d;t[0]=h+x*l,t[4]=g*l-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-l,t[2]=p*l-g,t[6]=x+h*l,t[10]=a*o}else if(e.order==="ZXY"){const h=o*u,p=o*d,g=c*u,x=c*d;t[0]=h-x*l,t[4]=-a*d,t[8]=g+p*l,t[1]=p+g*l,t[5]=a*u,t[9]=x-h*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){const h=a*u,p=a*d,g=l*u,x=l*d;t[0]=o*u,t[4]=g*c-p,t[8]=h*c+x,t[1]=o*d,t[5]=x*c+h,t[9]=p*c-g,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){const h=a*o,p=a*c,g=l*o,x=l*c;t[0]=o*u,t[4]=x-h*d,t[8]=g*d+p,t[1]=d,t[5]=a*u,t[9]=-l*u,t[2]=-c*u,t[6]=p*d+g,t[10]=h-x*d}else if(e.order==="XZY"){const h=a*o,p=a*c,g=l*o,x=l*c;t[0]=o*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=a*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=l*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s0,e,r0)}lookAt(e,t,i){const s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),oi.crossVectors(i,nn),oi.lengthSq()===0&&(Math.abs(i.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),oi.crossVectors(i,nn)),oi.normalize(),lr.crossVectors(nn,oi),s[0]=oi.x,s[4]=lr.x,s[8]=nn.x,s[1]=oi.y,s[5]=lr.y,s[9]=nn.y,s[2]=oi.z,s[6]=lr.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],_=i[3],y=i[7],b=i[11],A=i[15],M=s[0],v=s[4],S=s[8],P=s[12],T=s[1],C=s[5],D=s[9],L=s[13],N=s[2],B=s[6],G=s[10],k=s[14],X=s[3],W=s[7],J=s[11],de=s[15];return r[0]=a*M+l*T+o*N+c*X,r[4]=a*v+l*C+o*B+c*W,r[8]=a*S+l*D+o*G+c*J,r[12]=a*P+l*L+o*k+c*de,r[1]=u*M+d*T+h*N+p*X,r[5]=u*v+d*C+h*B+p*W,r[9]=u*S+d*D+h*G+p*J,r[13]=u*P+d*L+h*k+p*de,r[2]=g*M+x*T+m*N+f*X,r[6]=g*v+x*C+m*B+f*W,r[10]=g*S+x*D+m*G+f*J,r[14]=g*P+x*L+m*k+f*de,r[3]=_*M+y*T+b*N+A*X,r[7]=_*v+y*C+b*B+A*W,r[11]=_*S+y*D+b*G+A*J,r[15]=_*P+y*L+b*k+A*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15],_=o*p-c*h,y=l*p-c*d,b=l*h-o*d,A=a*p-c*u,M=a*h-o*u,v=a*d-l*u;return t*(x*_-m*y+f*b)-i*(g*_-m*A+f*M)+s*(g*y-x*A+f*v)-r*(g*b-x*M+m*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(a*u-l*c)-i*(r*u-l*o)+s*(r*c-a*o)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],_=t*l-i*a,y=t*o-s*a,b=t*c-r*a,A=i*o-s*l,M=i*c-r*l,v=s*c-r*o,S=u*x-d*g,P=u*m-h*g,T=u*f-p*g,C=d*m-h*x,D=d*f-p*x,L=h*f-p*m,N=_*L-y*D+b*C+A*T-M*P+v*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/N;return e[0]=(l*L-o*D+c*C)*B,e[1]=(s*D-i*L-r*C)*B,e[2]=(x*v-m*M+f*A)*B,e[3]=(h*M-d*v-p*A)*B,e[4]=(o*T-a*L-c*P)*B,e[5]=(t*L-s*T+r*P)*B,e[6]=(m*b-g*v-f*y)*B,e[7]=(u*v-h*b+p*y)*B,e[8]=(a*D-l*T+c*S)*B,e[9]=(i*T-t*D-r*S)*B,e[10]=(g*M-x*b+f*_)*B,e[11]=(d*b-u*M-p*_)*B,e[12]=(l*P-a*C-o*S)*B,e[13]=(t*C-i*P+s*S)*B,e[14]=(x*y-g*A-m*_)*B,e[15]=(u*A-d*y+h*_)*B,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,o=e.z,c=r*a,u=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+i,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,u=a+a,d=l+l,h=r*c,p=r*u,g=r*d,x=a*u,m=a*d,f=l*d,_=o*c,y=o*u,b=o*d,A=i.x,M=i.y,v=i.z;return s[0]=(1-(x+f))*A,s[1]=(p+b)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(p-b)*M,s[5]=(1-(h+f))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(g+y)*v,s[9]=(m-_)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Wi.set(s[0],s[1],s[2]).length();const l=Wi.set(s[4],s[5],s[6]).length(),o=Wi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);const c=1/a,u=1/l,d=1/o;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,t.setFromRotationMatrix(Sn),i.x=a,i.y=l,i.z=o,this}makePerspective(e,t,i,s,r,a,l=Rn,o=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s);let g,x;if(o)g=r/(a-r),x=a*r/(a-r);else if(l===Rn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Zs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=Rn,o=!1){const c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,x;if(o)g=1/(a-r),x=a/(a-r);else if(l===Rn)g=-2/(a-r),x=-(a+r)/(a-r);else if(l===Zs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Wi=new F,Sn=new at,s0=new F(0,0,0),r0=new F(1,1,1),oi=new F,lr=new F,nn=new F,pc=new at,mc=new gs;class ni{constructor(e=0,t=0,i=0,s=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return pc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mc.setFromEuler(this),this.setFromQuaternion(mc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class iu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let a0=0;const gc=new F,Xi=new gs,Hn=new at,cr=new F,Ss=new F,o0=new F,l0=new gs,vc=new F(1,0,0),xc=new F(0,1,0),_c=new F(0,0,1),Mc={type:"added"},c0={type:"removed"},qi={type:"childadded",child:null},Da={type:"childremoved",child:null};let Ia=!0,Na=!0;class Vt extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new F,t=new ni,i=new gs,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Oe}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=Ia,this.matrixWorldAutoUpdate=Na,this.matrixWorldNeedsUpdate=!1,this.layers=new iu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.premultiply(Xi),this}rotateX(e){return this.rotateOnAxis(vc,e)}rotateY(e){return this.rotateOnAxis(xc,e)}rotateZ(e){return this.rotateOnAxis(_c,e)}translateOnAxis(e,t){return gc.copy(e).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vc,e)}translateY(e){return this.translateOnAxis(xc,e)}translateZ(e){return this.translateOnAxis(_c,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cr.copy(e):cr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Ss,cr,this.up):Hn.lookAt(cr,Ss,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Xi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mc),qi.child=e,this.dispatchEvent(qi),qi.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c0),Da.child=e,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mc),qi.child=e,this.dispatchEvent(qi),qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,o0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,l0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){const d=o[c];r(e.shapes,d)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){const l=a(e.geometries),o=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(l){const o=[];for(const c in l){const u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ia}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ia=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Na}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Na=e}}Vt.DEFAULT_UP=new F(0,1,0);class An extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const h0={type:"move"};class Ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new An;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function Fa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ie{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ke.workingColorSpace){if(e=Zm(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Fa(a,r,e+1/3),this.g=Fa(a,r,e),this.b=Fa(a,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function i(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){const i=su[e.toLowerCase()];return i!==void 0?this.setHex(i,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return Ke.workingToColorSpace(Bt.copy(this),e),Math.round($e(Bt.r*255,0,255))*65536+Math.round($e(Bt.g*255,0,255))*256+Math.round($e(Bt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Bt.copy(this),t);const i=Bt.r,s=Bt.g,r=Bt.b,a=Math.max(i,s,r),l=Math.min(i,s,r);let o,c;const u=(l+a)/2;if(l===a)o=0,c=0;else{const d=a-l;switch(c=u<=.5?d/(a+l):d/(2-a-l),a){case i:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-i)/d+2;break;case r:o=(i-s)/d+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=rn){Ke.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,i=Bt.g,s=Bt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bn),this.setHSL(bn.h+e,bn.s+t,bn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bn),e.getHSL(Ti),bn.s===0&&(bn.h=Ti.h),Ti.s===0&&(Ti.h=bn.h);const i=Ta(bn.h,Ti.h,t),s=Ta(bn.s,Ti.s,t),r=Ta(bn.l,Ti.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new Ie;Ie.NAMES=su;class ru extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wn=new F,Gn=new F,Oa=new F,$n=new F,Yi=new F,Zi=new F,yc=new F,Ba=new F,ka=new F,za=new F,Ha=new it,Ga=new it,$a=new it;class xi{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),wn.subVectors(e,t),s.cross(wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){wn.subVectors(s,t),Gn.subVectors(i,t),Oa.subVectors(e,t);const a=wn.dot(wn),l=wn.dot(Gn),o=wn.dot(Oa),c=Gn.dot(Gn),u=Gn.dot(Oa),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;const h=1/d,p=(c*o-l*u)*h,g=(a*u-l*o)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,i,s,r,a,l,o){return this.getBarycoord(e,t,i,s,$n)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,$n.x),o.addScaledVector(a,$n.y),o.addScaledVector(l,$n.z),o)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ha.setScalar(0),Ga.setScalar(0),$a.setScalar(0),Ha.fromBufferAttribute(e,t),Ga.fromBufferAttribute(e,i),$a.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ha,r.x),a.addScaledVector(Ga,r.y),a.addScaledVector($a,r.z),a}static isFrontFacing(e,t,i,s){return wn.subVectors(i,t),Gn.subVectors(e,t),wn.cross(Gn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),wn.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return xi.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return xi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,l;Yi.subVectors(s,i),Zi.subVectors(r,i),Ba.subVectors(e,i);const o=Yi.dot(Ba),c=Zi.dot(Ba);if(o<=0&&c<=0)return t.copy(i);ka.subVectors(e,s);const u=Yi.dot(ka),d=Zi.dot(ka);if(u>=0&&d<=u)return t.copy(s);const h=o*d-u*c;if(h<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(i).addScaledVector(Yi,a);za.subVectors(e,r);const p=Yi.dot(za),g=Zi.dot(za);if(g>=0&&p<=g)return t.copy(r);const x=p*c-o*g;if(x<=0&&c>=0&&g<=0)return l=c/(c-g),t.copy(i).addScaledVector(Zi,l);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return yc.subVectors(r,s),l=(d-u)/(d-u+(p-g)),t.copy(s).addScaledVector(yc,l);const f=1/(m+x+h);return a=x*f,l=h*f,t.copy(i).addScaledVector(Yi,a).addScaledVector(Zi,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Si{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hr.copy(i.boundingBox)),hr.applyMatrix4(e.matrixWorld),this.union(hr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(bs),ur.subVectors(this.max,bs),Ki.subVectors(e.a,bs),Qi.subVectors(e.b,bs),Ji.subVectors(e.c,bs),!Va(u0,Ki,Qi,Ji,ur)))return!1;li.subVectors(Qi,Ki),ci.subVectors(Ji,Qi),Ri.subVectors(Ki,Ji);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ri.z,Ri.y,li.z,0,-li.x,ci.z,0,-ci.x,Ri.z,0,-Ri.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ri.y,Ri.x,0];return Va(t,Ki,Qi,Ji,ur)?(dr.crossVectors(li,ci),t=[dr.x,dr.y,dr.z],Va(t,Ki,Qi,Ji,ur)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Vn=[new F,new F,new F,new F,new F,new F,new F,new F],En=new F,hr=new Si,Ki=new F,Qi=new F,Ji=new F,li=new F,ci=new F,Ri=new F,bs=new F,ur=new F,dr=new F,Ci=new F,u0=[1,0,0,0,1,0,0,0,1];function Va(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ci.fromArray(n,r);const l=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),o=e.dot(Ci),c=t.dot(Ci),u=i.dot(Ci);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}const yt=new F,fr=new Ue;let d0=0;class on extends Gi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vm,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?Sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Km(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qm(e,this.array)}}class au extends on{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ou extends on{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class st extends on{constructor(e,t,i){super(new Float32Array(e),t,i)}}const f0=new Si,ws=new F,Wa=new F;class ir{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):f0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);const t=ws.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ws,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(Wa)),this.expandByPoint(ws.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let p0=0;const pn=new at,Xa=new Vt,ji=new F,sn=new Si,Es=new Si,In=new F,pr=new F,mr=new F;class Nt extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wm(e)?ou:au)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Oe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,i){return pn.makeTranslation(e,t,i),this.applyMatrix4(pn),this}scale(e,t,i){return pn.makeScale(e,t,i),this.applyMatrix4(pn),this}lookAt(e){return Xa.lookAt(e),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(pr.addVectors(this.boundingBox.min,sn.min),mr.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(pr),this.boundingBox.expandByPoint(mr)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];Es.setFromBufferAttribute(l),this.morphTargetsRelative?(pr.addVectors(sn.min,Es.min),mr.addVectors(sn.max,Es.max),sn.expandByPoint(pr),sn.expandByPoint(mr)):(sn.expandByPoint(Es.min),sn.expandByPoint(Es.max))}sn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)In.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(In));if(t)for(let r=0,a=t.length;r<a;r++){const l=t[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)In.fromBufferAttribute(l,c),o&&(ji.fromBufferAttribute(e,c),In.add(ji)),s=Math.max(s,i.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new on(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const l=[],o=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)l[P]=new F,o[P]=new F;const u=new F,d=new F,h=new F,p=new Ue,g=new Ue,x=new Ue,m=new F,f=new F;function _(P,T,C){c[P]=c[T]=c[C]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,T),h.fromBufferAttribute(i,C),p.fromBufferAttribute(r,P),g.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),d.sub(u),h.sub(u),g.sub(p),x.sub(p);const D=1/(g.x*x.y-x.x*g.y);isFinite(D)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(D),f.copy(h).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(D),l[P].add(m),l[T].add(m),l[C].add(m),o[P].add(f),o[T].add(f),o[C].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,T=y.length;P<T;++P){const C=y[P],D=C.start,L=C.count;for(let N=D,B=Math.min(e.count,D+L);N<B;N+=3)_(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const b=new F,A=new F,M=new F,v=new F;function S(P){M.fromBufferAttribute(s,P),v.copy(M);const T=l[P];b.copy(T),b.sub(M.multiplyScalar(M.dot(T))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),A.crossVectors(v,T);const D=A.dot(o[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,D)}for(let P=0,T=i.count;P<T;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const s=new F,r=new F,a=new F,l=new F,o=new F,c=new F,u=new F,d=new F;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),l.fromBufferAttribute(i,g),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),l.add(u),o.add(u),c.add(u),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(l,o){const c=l.array,u=l.itemSize,d=l.normalized,h=new c.constructor(o.length*u);let p=0,g=0;for(let x=0,m=o.length;x<m;x++){l.isInterleavedBufferAttribute?p=o[x]*l.data.stride+l.offset:p=o[x]*u;for(let f=0;f<u;f++)h[g++]=c[p++]}return new on(h,u,d)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,i=this.index.array,s=this.attributes;for(const l in s){const o=s[l],c=e(o,i);t.setAttribute(l,c)}const r=this.morphAttributes;for(const l in r){const o=[],c=r[l];for(let u=0,d=c.length;u<d;u++){const h=c[u],p=e(h,i);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,o=a.length;l<o;l++){const c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const o=this.parameters;for(const c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const o in i){const c=i[o];e.data.attributes[o]=c.toJSON(e.data)}const s={};let r=!1;for(const o in this.morphAttributes){const c=this.morphAttributes[o],u=[];for(let d=0,h=c.length;d<h;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qa=new F,m0=new F,g0=new Oe;class mi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=qa.subVectors(i,t).cross(m0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(qa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||g0.getNormalMatrix(e),s=this.coplanarPoint(qa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let v0=0;class vs extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=zs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=Bh,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const l in r){const o=r[l];delete o.metadata,a.push(o)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Wn=new F,Ya=new F,gr=new F,vr=new F;class x0{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ya.copy(e).add(t).multiplyScalar(.5),gr.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(Ya);const r=e.distanceTo(t)*.5,a=-this.direction.dot(gr),l=vr.dot(this.direction),o=-vr.dot(gr),c=vr.lengthSq(),u=Math.abs(1-a*a);let d,h,p,g;if(u>0)if(d=a*o-l,h=a*l-o,g=r*u,d>=0)if(h>=-g)if(h<=g){const x=1/u;d*=x,h*=x,p=d*(d+a*h+2*l)+h*(a*d+h+2*o)+c}else h=r,d=Math.max(0,-(a*h+l)),p=-d*d+h*(h+2*o)+c;else h=-r,d=Math.max(0,-(a*h+l)),p=-d*d+h*(h+2*o)+c;else h<=-g?(d=Math.max(0,-(-a*r+l)),h=d>0?-r:Math.min(Math.max(-r,-o),r),p=-d*d+h*(h+2*o)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-o),r),p=h*(h+2*o)+c):(d=Math.max(0,-(a*r+l)),h=d>0?r:Math.min(Math.max(-r,-o),r),p=-d*d+h*(h+2*o)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+l)),p=-d*d+h*(h+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ya).addScaledVector(gr,h),p}intersectSphere(e,t){if(e.radius<0)return null;Wn.subVectors(e.center,this.origin);const i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,o;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(e.min.z-h.z)*d,o=(e.max.z-h.z)*d):(l=(e.max.z-h.z)*d,o=(e.min.z-h.z)*d),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,d=e.x-a.x,h=e.y-a.y,p=e.z-a.z,g=t.x-a.x,x=t.y-a.y,m=t.z-a.z,f=i.x-a.x,_=i.y-a.y,y=i.z-a.z,b=Math.abs(o),A=Math.abs(c),M=Math.abs(u);let v,S,P,T,C,D,L,N,B,G,k,X;if(b>=A&&b>=M?(P=o,D=d,B=g,X=f,o>=0?(v=c,S=u,T=h,C=p,L=x,N=m,G=_,k=y):(v=u,S=c,T=p,C=h,L=m,N=x,G=y,k=_)):A>=M?(P=c,D=h,B=x,X=_,c>=0?(v=u,S=o,T=p,C=d,L=m,N=g,G=y,k=f):(v=o,S=u,T=d,C=p,L=g,N=m,G=f,k=y)):(P=u,D=p,B=m,X=y,u>=0?(v=o,S=c,T=d,C=h,L=g,N=x,G=f,k=_):(v=c,S=o,T=h,C=d,L=x,N=g,G=_,k=f)),P===0)return null;const W=v/P,J=S/P,de=1/P,ve=T-W*D,He=C-J*D,K=L-W*B,pe=N-J*B,_e=G-W*X,Te=k-J*X,me=_e*pe-Te*K,Fe=ve*Te-He*_e,_t=K*He-pe*ve;if(s){if(me<0||Fe<0||_t<0)return null}else if((me<0||Fe<0||_t<0)&&(me>0||Fe>0||_t>0))return null;const Re=me+Fe+_t;if(Re===0)return null;const tt=de*(me*D+Fe*B+_t*X);return(Re>0?tt<0:tt>0)?null:this.at(tt/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ss extends vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sc=new at,Pi=new x0,xr=new ir,bc=new F,_r=new F,Mr=new F,yr=new F,wc=new F,Ec=new F,Ac=new F,Sr=new Ue,br=new Ue,wr=new Ue,Za=new it,Er=new it,Tc=new F,Ar=new F;class rt extends Vt{constructor(e=new Nt,t=new ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(a&&o){Er.setScalar(0);for(let c=0,u=a.length;c<u;c++){const d=o[c];d!==0&&(Za.fromBufferAttribute(a[c],t),l?Er.addScaledVector(Za,d):Er.addScaledVector(Za.sub(i),d))}i.add(Er)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xr.copy(i.boundingSphere),xr.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!(xr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(xr,bc)===null||Pi.origin.distanceToSquared(bc)>(e.far-e.near)**2))&&(Sc.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(Sc),!(i.boundingBox!==null&&Pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const m=h[g],f=a[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,A=y;b<A;b+=3){const M=l.getX(b),v=l.getX(b+1),S=l.getX(b+2);s=Tr(this,f,e,i,c,u,d,M,v,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const _=l.getX(m),y=l.getX(m+1),b=l.getX(m+2);s=Tr(this,a,e,i,c,u,d,_,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const m=h[g],f=a[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,A=y;b<A;b+=3){const M=b,v=b+1,S=b+2;s=Tr(this,f,e,i,c,u,d,M,v,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const _=m,y=m+1,b=m+2;s=Tr(this,a,e,i,c,u,d,_,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function _0(n,e,t,i,s,r,a,l){let o;if(e.side===$t?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,e.side===Oi,l),o===null)return null;Ar.copy(l),Ar.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ar);return c<t.near||c>t.far?null:{distance:c,point:Ar.clone(),object:n}}function Tr(n,e,t,i,s,r,a,l,o,c){n.getVertexAttribute("position",l,_r),n.getVertexAttribute("position",o,Mr),n.getVertexAttribute("position",c,yr);const u=_0(n,e,t,i,_r,Mr,yr,Tc);if(u){const d=new F;xi.getBarycoord(Tc,_r,Mr,yr,d),s&&(n.getVertexAttribute("uv",l,Sr),n.getVertexAttribute("uv",o,br),n.getVertexAttribute("uv",c,wr),u.uv=new Ue().addScaledVector(Sr,d.x).addScaledVector(br,d.y).addScaledVector(wr,d.z)),r&&(n.getVertexAttribute("uv1",l,Sr),n.getVertexAttribute("uv1",o,br),n.getVertexAttribute("uv1",c,wr),u.uv1=new Ue().addScaledVector(Sr,d.x).addScaledVector(br,d.y).addScaledVector(wr,d.z)),a&&(n.getVertexAttribute("normal",l,wc),n.getVertexAttribute("normal",o,Ec),n.getVertexAttribute("normal",c,Ac),u.normal=new F().addScaledVector(wc,d.x).addScaledVector(Ec,d.y).addScaledVector(Ac,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:l,b:o,c,normal:new F,materialIndex:0};xi.getNormal(_r,Mr,yr,h.normal),u.face=h,u.barycoord=d}return u}class xs extends Qt{constructor(e=null,t=1,i=1,s,r,a,l,o,c=vt,u=vt,d,h){super(null,a,l,o,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yn extends on{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const es=new at,Rc=new at,Rr=[],Cc=new Si,M0=new at,As=new rt,Ts=new ir;class Cr extends rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,M0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,es),Cc.copy(e.boundingBox).applyMatrix4(es),this.boundingBox.union(Cc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ir),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,es),Ts.copy(e.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Ts)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(i),e.ray.intersectsSphere(Ts)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,es),Rc.multiplyMatrices(i,es),As.matrixWorld=Rc,As.raycast(e,Rr);for(let a=0,l=Rr.length;a<l;a++){const o=Rr[a];o.instanceId=r,o.object=this,t.push(o)}Rr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new xs(new Float32Array(s*this.count),s,this.count,xl,vn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Li=new ir,y0=new Ue(.5,.5),Pr=new F;class Ks{constructor(e=new mi,t=new mi,i=new mi,s=new mi,r=new mi,a=new mi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Rn,i=!1){const s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],_=r[12],y=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,p-u,f-g,A-_).normalize(),s[1].setComponents(c+a,p+u,f+g,A+_).normalize(),s[2].setComponents(c+l,p+d,f+x,A+y).normalize(),s[3].setComponents(c-l,p-d,f-x,A-y).normalize(),i)s[4].setComponents(o,h,m,b).normalize(),s[5].setComponents(c-o,p-h,f-m,A-b).normalize();else if(s[4].setComponents(c-o,p-h,f-m,A-b).normalize(),t===Rn)s[5].setComponents(c+o,p+h,f+m,A+b).normalize();else if(t===Zs)s[5].setComponents(o,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){Li.center.set(0,0,0);const t=y0.distanceTo(e.center);return Li.radius=.7071067811865476+t,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Pr.x=s.normal.x>0?e.max.x:e.min.x,Pr.y=s.normal.y>0?e.max.y:e.min.y,Pr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Pc=new at;class wl{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Pc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ks),i[s].setFromProjectionMatrix(Pc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ks),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new wl().copy(this)}}class lu extends Qt{constructor(e=[],t=_i,i,s,r,a,l,o,c,u){super(e,t,i,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cs extends Qt{constructor(e,t,i=zn,s,r,a,l=vt,o=vt,c,u=ti,d=1){if(u!==ti&&u!==Xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,l,o,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class cu extends cs{constructor(e,t=zn,i=_i,s,r,a=vt,l=vt,o,c=ti){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class hu extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class sr extends Nt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const o=[],c=[],u=[],d=[];let h=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2));function g(x,m,f,_,y,b,A,M,v,S,P){const T=b/v,C=A/S,D=b/2,L=A/2,N=M/2,B=v+1,G=S+1;let k=0,X=0;const W=new F;for(let J=0;J<G;J++){const de=J*C-L;for(let ve=0;ve<B;ve++){const He=ve*T-D;W[x]=He*_,W[m]=de*y,W[f]=N,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[f]=M>0?1:-1,u.push(W.x,W.y,W.z),d.push(ve/v),d.push(1-J/S),k+=1}}for(let J=0;J<S;J++)for(let de=0;de<v;de++){const ve=h+de+B*J,He=h+de+B*(J+1),K=h+(de+1)+B*(J+1),pe=h+(de+1)+B*J;o.push(ve,He,pe),o.push(He,K,pe),X+=6}l.addGroup(p,X,P),p+=X,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class na extends Nt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],l=[],o=[],c=new F,u=new Ue;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const p=i+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,o.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new na(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Hs extends Nt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],p=[];let g=0;const x=[],m=i/2;let f=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(p,2));function _(){const b=new F,A=new F;let M=0;const v=(t-e)/i;for(let S=0;S<=r;S++){const P=[],T=S/r,C=T*(t-e)+e;for(let D=0;D<=s;D++){const L=D/s,N=L*o+l,B=Math.sin(N),G=Math.cos(N);A.x=C*B,A.y=-T*i+m,A.z=C*G,d.push(A.x,A.y,A.z),b.set(B,v,G).normalize(),h.push(b.x,b.y,b.z),p.push(L,1-T),P.push(g++)}x.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){const T=x[P][S],C=x[P+1][S],D=x[P+1][S+1],L=x[P][S+1];(e>0||P!==0)&&(u.push(T,C,L),M+=3),(t>0||P!==r-1)&&(u.push(C,D,L),M+=3)}c.addGroup(f,M,0),f+=M}function y(b){const A=g,M=new Ue,v=new F;let S=0;const P=b===!0?e:t,T=b===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,m*T,0),h.push(0,T,0),p.push(.5,.5),g++;const C=g;for(let D=0;D<=s;D++){const N=D/s*o+l,B=Math.cos(N),G=Math.sin(N);v.x=P*G,v.y=m*T,v.z=P*B,d.push(v.x,v.y,v.z),h.push(0,T,0),M.x=B*.5+.5,M.y=G*.5*T+.5,p.push(M.x,M.y),g++}for(let D=0;D<s;D++){const L=A+D,N=C+D;b===!0?u.push(N,N+1,L):u.push(N+1,N,L),S+=3}c.addGroup(f,S,b===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class El extends Nt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];l(s),c(i),u(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(_){const y=new F,b=new F,A=new F;for(let M=0;M<t.length;M+=3)p(t[M+0],y),p(t[M+1],b),p(t[M+2],A),o(y,b,A,_)}function o(_,y,b,A){const M=A+1,v=[];for(let S=0;S<=M;S++){v[S]=[];const P=_.clone().lerp(b,S/M),T=y.clone().lerp(b,S/M),C=M-S;for(let D=0;D<=C;D++)D===0&&S===M?v[S][D]=P:v[S][D]=P.clone().lerp(T,D/C)}for(let S=0;S<M;S++)for(let P=0;P<2*(M-S)-1;P++){const T=Math.floor(P/2);P%2===0?(h(v[S][T+1]),h(v[S+1][T]),h(v[S][T])):(h(v[S][T+1]),h(v[S+1][T+1]),h(v[S+1][T]))}}function c(_){const y=new F;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(_),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function u(){const _=new F;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const b=m(_)/2/Math.PI+.5,A=f(_)/Math.PI+.5;a.push(b,1-A)}g(),d()}function d(){for(let _=0;_<a.length;_+=6){const y=a[_+0],b=a[_+2],A=a[_+4],M=Math.max(y,b,A),v=Math.min(y,b,A);M>.9&&v<.1&&(y<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function p(_,y){const b=_*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){const _=new F,y=new F,b=new F,A=new F,M=new Ue,v=new Ue,S=new Ue;for(let P=0,T=0;P<r.length;P+=9,T+=6){_.set(r[P+0],r[P+1],r[P+2]),y.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),M.set(a[T+0],a[T+1]),v.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),A.copy(_).add(y).add(b).divideScalar(3);const C=m(A);x(M,T+0,_,C),x(v,T+2,y,C),x(S,T+4,b,C)}}function x(_,y,b,A){A<0&&_.x===1&&(a[y]=_.x-1),b.x===0&&b.z===0&&(a[y]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new El(e.vertices,e.indices,e.radius,e.detail)}}class S0{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){De("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=i[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,i[s]===a)return s/(r-1);const u=i[s],h=i[s+1]-u,p=(a-u)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new Ue:new F);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new F,s=[],r=[],a=[],l=new F,o=new at;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();const g=Math.acos($e(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(o.makeRotationAxis(l,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos($e(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(o.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}function Al(){let n=0,e=0,t=0,i=0;function s(r,a,l,o){n=r,e=l,t=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,u,d){let h=(a-r)/c-(l-r)/(c+u)+(l-a)/u,p=(l-a)/u-(o-a)/(u+d)+(o-l)/d;h*=u,p*=u,s(a,l,h,p)},calc:function(r){const a=r*r,l=a*r;return n+e*r+t*a+i*l}}}const Lc=new F,Dc=new F,Ka=new Al,Qa=new Al,Ja=new Al;class b0 extends S0{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(Dc.subVectors(s[0],s[1]).add(s[0]),c=Dc);const d=s[l%r],h=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(Lc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Lc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ka.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,x,m),Qa.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,x,m),Ja.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Ka.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Qa.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Ja.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(Ka.calc(o),Qa.calc(o),Ja.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class Tl extends El{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Tl(e.radius,e.detail)}}class hs extends Nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,l=Math.floor(i),o=Math.floor(s),c=l+1,u=o+1,d=e/l,h=t/o,p=[],g=[],x=[],m=[];for(let f=0;f<u;f++){const _=f*h-a;for(let y=0;y<c;y++){const b=y*d-r;g.push(b,-_,0),x.push(0,0,1),m.push(y/l),m.push(1-f/o)}}for(let f=0;f<o;f++)for(let _=0;_<l;_++){const y=_+c*f,b=_+c*(f+1),A=_+1+c*(f+1),M=_+1+c*f;p.push(y,b,M),p.push(b,A,M)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.width,e.height,e.widthSegments,e.heightSegments)}}class Gs extends Nt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const o=Math.min(a+l,Math.PI);let c=0;const u=[],d=new F,h=new F,p=[],g=[],x=[],m=[];for(let f=0;f<=i;f++){const _=[],y=f/i,b=a+y*l,A=e*Math.cos(b),M=Math.sqrt(e*e-A*A);let v=0;f===0&&a===0?v=.5/t:f===i&&o===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const P=S/t,T=s+P*r;d.x=-M*Math.cos(T),d.y=A,d.z=M*Math.sin(T),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(P+v,1-y),_.push(c++)}u.push(_)}for(let f=0;f<i;f++)for(let _=0;_<t;_++){const y=u[f][_+1],b=u[f][_],A=u[f+1][_],M=u[f+1][_+1];(f!==0||a>0)&&p.push(y,b,M),(f!==i-1||o<Math.PI)&&p.push(b,A,M)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function us(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Ic(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ic(s[0])){const r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Zt(n){const e={};for(let t=0;t<n.length;t++){const i=us(n[t]);for(const s in i)e[s]=i[s]}return e}function Ic(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function w0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function uu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const E0={clone:us,merge:Zt};var A0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wt extends vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A0,this.fragmentShader=T0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=w0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new it().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new at().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class R0 extends Wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Nc extends vs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rl extends vs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=fl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class du extends vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class C0 extends vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class fu extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class P0 extends fu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ja=new at,Uc=new F,Fc=new F;class L0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Uc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uc),Fc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ja,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Zs||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Lr=new F,Dr=new gs,Nn=new F;class pu extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lr,Dr,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Nn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Lr,Dr,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Nn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const hi=new F,Oc=new Ue,Bc=new Ue;class jt extends pu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=tl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,Oc,Bc),t.subVectors(Bc,Oc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Aa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Qs extends pu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class D0 extends L0{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class I0 extends fu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new D0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class mu extends Nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const ts=-90,ns=1;class Cl extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jt(ts,ns,e,t);s.layers=this.layers,this.add(s);const r=new jt(ts,ns,e,t);r.layers=this.layers,this.add(r);const a=new jt(ts,ns,e,t);a.layers=this.layers,this.add(a);const l=new jt(ts,ns,e,t);l.layers=this.layers,this.add(l);const o=new jt(ts,ns,e,t);o.layers=this.layers,this.add(o);const c=new jt(ts,ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,o]=t;for(const c of t)this.remove(c);if(e===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,o,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class N0 extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Zn=U0();function U0(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){const c=o-127;c<-27?(i[o]=0,i[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(i[o]=1024>>-c-14,i[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(i[o]=c+15<<10,i[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(i[o]=31744,i[o|256]=64512,s[o]=24,s[o|256]=24):(i[o]=31744,i[o|256]=64512,s[o]=13,s[o|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[o]=c|u}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function F0(n){Math.abs(n)>65504&&De("DataUtils.toHalfFloat(): Value out of range."),n=$e(n,-65504,65504),Zn.floatView[0]=n;const e=Zn.uint32View[0],t=e>>23&511;return Zn.baseTable[t]+((e&8388607)>>Zn.shiftTable[t])}function O0(n){const e=n>>10;return Zn.uint32View[0]=Zn.mantissaTable[Zn.offsetTable[e]+(n&1023)]+Zn.exponentTable[e],Zn.floatView[0]}class B0{static toHalfFloat(e){return F0(e)}static fromHalfFloat(e){return O0(e)}}function kc(n,e,t,i){const s=k0(i);switch(t){case Kh:return n*e;case xl:return n*e/s.components*s.byteLength;case _l:return n*e/s.components*s.byteLength;case ki:return n*e*2/s.components*s.byteLength;case Ml:return n*e*2/s.components*s.byteLength;case Qh:return n*e*3/s.components*s.byteLength;case Tn:return n*e*4/s.components*s.byteLength;case yl:return n*e*4/s.components*s.byteLength;case $r:case Vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wr:case Xr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ao:case Ro:return Math.max(n,16)*Math.max(e,8)/4;case Eo:case To:return Math.max(n,8)*Math.max(e,8)/2;case Co:case Po:case Do:case Io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Kr:case No:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ko:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case zo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Go:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $o:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case qo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zo:case Ko:case Qo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Jo:case jo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Qr:case el:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function k0(n){switch(n){case an:case Xh:return{byteLength:1,components:1};case Ys:case qh:case Pn:return{byteLength:2,components:1};case gl:case vl:return{byteLength:2,components:4};case zn:case ml:case vn:return{byteLength:4,components:1};case Yh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dl}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dl);function gu(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function z0(n){const e=new WeakMap;function t(o,c){const u=o.array,d=o.usage,h=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,d),o.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,u){const d=c.array,h=c.updateRanges;if(n.bindBuffer(u,o),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let p=0;for(let g=1;g<h.length;g++){const x=h[p],m=h[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,h[p]=m)}h.length=p+1;for(let g=0,x=h.length;g<x;g++){const m=h[g];n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,K0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,eg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,tg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,hg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ug=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Dg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ng=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Bg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,kg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Kg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,i1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,r1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,h1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,g1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,w1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,E1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,A1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,R1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,P1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,N1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,U1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,k1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,q1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Y1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Z1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,j1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ev=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,av=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ov=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,uv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_v=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ke={alphahash_fragment:H0,alphahash_pars_fragment:G0,alphamap_fragment:$0,alphamap_pars_fragment:V0,alphatest_fragment:W0,alphatest_pars_fragment:X0,aomap_fragment:q0,aomap_pars_fragment:Y0,batching_pars_vertex:Z0,batching_vertex:K0,begin_vertex:Q0,beginnormal_vertex:J0,bsdfs:j0,iridescence_fragment:eg,bumpmap_pars_fragment:tg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:sg,clipping_planes_vertex:rg,color_fragment:ag,color_pars_fragment:og,color_pars_vertex:lg,color_vertex:cg,common:hg,defaultnormal_vertex:ug,displacementmap_pars_vertex:dg,displacementmap_vertex:fg,emissivemap_fragment:pg,emissivemap_pars_fragment:mg,colorspace_fragment:gg,colorspace_pars_fragment:vg,envmap_fragment:xg,envmap_common_pars_fragment:_g,envmap_pars_fragment:Mg,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Dg,envmap_vertex:Sg,fog_vertex:bg,fog_pars_vertex:wg,fog_fragment:Eg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:Rg,lights_lambert_fragment:Cg,lights_lambert_pars_fragment:Pg,lights_pars_begin:Lg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Ng,lights_phong_fragment:Ug,lights_phong_pars_fragment:Fg,lights_physical_fragment:Og,lights_physical_pars_fragment:Bg,lights_fragment_begin:kg,lights_fragment_maps:zg,lights_fragment_end:Hg,lightprobes_pars_fragment:Gg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:Vg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:Xg,map_fragment:qg,map_pars_fragment:Yg,map_particle_fragment:Zg,map_particle_pars_fragment:Kg,metalnessmap_fragment:Qg,metalnessmap_pars_fragment:Jg,morphinstance_vertex:jg,morphcolor_vertex:e1,morphnormal_vertex:t1,morphtarget_pars_vertex:n1,morphtarget_vertex:i1,normal_fragment_begin:s1,normal_fragment_maps:r1,normal_pars_fragment:a1,normal_pars_vertex:o1,normal_vertex:l1,normalmap_pars_fragment:c1,clearcoat_normal_fragment_begin:h1,clearcoat_normal_fragment_maps:u1,clearcoat_pars_fragment:d1,iridescence_pars_fragment:f1,opaque_fragment:p1,packing:m1,premultiplied_alpha_fragment:g1,project_vertex:v1,dithering_fragment:x1,dithering_pars_fragment:_1,roughnessmap_fragment:M1,roughnessmap_pars_fragment:y1,shadowmap_pars_fragment:S1,shadowmap_pars_vertex:b1,shadowmap_vertex:w1,shadowmask_pars_fragment:E1,skinbase_vertex:A1,skinning_pars_vertex:T1,skinning_vertex:R1,skinnormal_vertex:C1,specularmap_fragment:P1,specularmap_pars_fragment:L1,tonemapping_fragment:D1,tonemapping_pars_fragment:I1,transmission_fragment:N1,transmission_pars_fragment:U1,uv_pars_fragment:F1,uv_pars_vertex:O1,uv_vertex:B1,worldpos_vertex:k1,background_vert:z1,background_frag:H1,backgroundCube_vert:G1,backgroundCube_frag:$1,cube_vert:V1,cube_frag:W1,depth_vert:X1,depth_frag:q1,distance_vert:Y1,distance_frag:Z1,equirect_vert:K1,equirect_frag:Q1,linedashed_vert:J1,linedashed_frag:j1,meshbasic_vert:ev,meshbasic_frag:tv,meshlambert_vert:nv,meshlambert_frag:iv,meshmatcap_vert:sv,meshmatcap_frag:rv,meshnormal_vert:av,meshnormal_frag:ov,meshphong_vert:lv,meshphong_frag:cv,meshphysical_vert:hv,meshphysical_frag:uv,meshtoon_vert:dv,meshtoon_frag:fv,points_vert:pv,points_frag:mv,shadow_vert:gv,shadow_frag:vv,sprite_vert:xv,sprite_frag:_v};class Pl extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new lu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new sr(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:rs});r.uniforms.tEquirect.value=t;const a=new rt(s,r),l=t.minFilter;return t.minFilter===Mi&&(t.minFilter=It),new Cl(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class vu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cl(1,10,null),this._boxMesh=new rt(new sr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===_i||e.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ia(n,e,t){return new Pl(n,{minFilter:Mi,generateMipmaps:e,type:Pn,colorSpace:jr,depthBuffer:t})}function _s(n,e,t){return new Wt({name:n,uniforms:e,vertexShader:ke.cube_vert,fragmentShader:t,side:$t,blending:rs,depthTest:!1,depthWrite:!1})}function zc(n){return _s(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Hc(n){return _s(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Mv=256,Gc=256,yv=512;class Sv{constructor(e){this._cubeMapGenerator=new vu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(nl(6/r),16),Mv),l=Math.min(2*a,Gc),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ia(a,!1,!1),i.texture.minFilter=It);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bv());const h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/l),h.sourceSize.value=l,h.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===_i||e.mapping===Bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nl(s),Gc),yv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ia(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function bv(){return _s("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const fe={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},On={basic:{uniforms:Zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Zt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Zt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Zt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Zt([fe.points,fe.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Zt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Zt([fe.common,fe.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Zt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Zt([fe.sprite,fe.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:Zt([fe.common,fe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:Zt([fe.lights,fe.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};On.physical={uniforms:Zt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const Ir={r:0,b:0,g:0},wv=new at,xu=new Oe;xu.set(-1,0,0,0,1,0,0,0,1);function Ev(n,e,t,i,s,r){const a=new Ie(0);let l=s===!0?0:1,o,c,u=null,d=0,h=null,p=new WeakMap,g=null;function x(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){const v=M.mapping;(v===_i||v===Bi||v===Hr||v===Gr)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(A):M=e.get(M)}return M}function m(A){const M=A.background;let v=p.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(A,v));const S=A.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==S){const P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Sv(n)),v.renderTarget=g.fromTexture(M,S,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function f(A){let M=!1;const v=x(A);v===null?y(a,l):v&&v.isColor&&(y(v,1),M=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,M){const v=x(M);v&&v.isCubeTexture?(c===void 0&&(c=new rt(new sr(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:us(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xu),c.material.toneMapped=Ke.getTransfer(v.colorSpace)!==nt,(u!==v||d!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,h=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(o===void 0&&(o=new rt(new hs(2,2),new Wt({name:"BackgroundMaterial",uniforms:us(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=v,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=Ke.getTransfer(v.colorSpace)!==nt,v.matrixAutoUpdate===!0&&v.updateMatrix(),o.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||h!==n.toneMapping)&&(o.material.needsUpdate=!0,u=v,d=v.version,h=n.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null))}function y(A,M){A.getRGB(Ir,uu(n)),t.buffers.color.setClear(Ir.r,Ir.g,Ir.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),l=M,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,y(a,l)},render:f,addToRenderList:_,dispose:b}}function Av(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function l(C,D,L,N,B){let G=!1;const k=d(C,N,L,D);r!==k&&(r=k,c(r.object)),G=p(C,N,L,B),G&&g(C,N,L,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,b(C,D,L,N),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function o(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function d(C,D,L,N){const B=N.wireframe===!0;let G=i[D.id];G===void 0&&(G={},i[D.id]=G);const k=C.isInstancedMesh===!0?C.id:0;let X=G[k];X===void 0&&(X={},G[k]=X);let W=X[L.id];W===void 0&&(W={},X[L.id]=W);let J=W[B];return J===void 0&&(J=h(o()),W[B]=J),J}function h(C){const D=[],L=[],N=[];for(let B=0;B<t;B++)D[B]=0,L[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:N,object:C,attributes:{},index:null}}function p(C,D,L,N){const B=r.attributes,G=D.attributes;let k=0;const X=L.getAttributes();for(const W in X)if(X[W].location>=0){const de=B[W];let ve=G[W];if(ve===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(ve=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(ve=C.instanceColor)),de===void 0||de.attribute!==ve||ve&&de.data!==ve.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function g(C,D,L,N){const B={},G=D.attributes;let k=0;const X=L.getAttributes();for(const W in X)if(X[W].location>=0){let de=G[W];de===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(de=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(de=C.instanceColor));const ve={};ve.attribute=de,de&&de.data&&(ve.data=de.data),B[W]=ve,k++}r.attributes=B,r.attributesNum=k,r.index=N}function x(){const C=r.newAttributes;for(let D=0,L=C.length;D<L;D++)C[D]=0}function m(C){f(C,0)}function f(C,D){const L=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;L[C]=1,N[C]===0&&(n.enableVertexAttribArray(C),N[C]=1),B[C]!==D&&(n.vertexAttribDivisor(C,D),B[C]=D)}function _(){const C=r.newAttributes,D=r.enabledAttributes;for(let L=0,N=D.length;L<N;L++)D[L]!==C[L]&&(n.disableVertexAttribArray(L),D[L]=0)}function y(C,D,L,N,B,G,k){k===!0?n.vertexAttribIPointer(C,D,L,B,G):n.vertexAttribPointer(C,D,L,N,B,G)}function b(C,D,L,N){x();const B=N.attributes,G=L.getAttributes(),k=D.defaultAttributeValues;for(const X in G){const W=G[X];if(W.location>=0){let J=B[X];if(J===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),J!==void 0){const de=J.normalized,ve=J.itemSize,He=e.get(J);if(He===void 0)continue;const K=He.buffer,pe=He.type,_e=He.bytesPerElement,Te=pe===n.INT||pe===n.UNSIGNED_INT||J.gpuType===ml;if(J.isInterleavedBufferAttribute){const me=J.data,Fe=me.isInterleavedBuffer===!0?me.stride:me.itemSize,_t=J.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Re=0;Re<W.locationSize;Re++)f(W.location+Re,me.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Re=0;Re<W.locationSize;Re++)m(W.location+Re);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Re=0;Re<W.locationSize;Re++)y(W.location+Re,ve/W.locationSize,pe,de,Fe*_e,(_t+ve/W.locationSize*Re)*_e,Te)}else{if(J.isInstancedBufferAttribute){for(let me=0;me<W.locationSize;me++)f(W.location+me,J.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let me=0;me<W.locationSize;me++)m(W.location+me);n.bindBuffer(n.ARRAY_BUFFER,K);for(let me=0;me<W.locationSize;me++)y(W.location+me,ve/W.locationSize,pe,de,ve*_e,ve/W.locationSize*me*_e,Te)}}else if(k!==void 0){const de=k[X];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(W.location,de);break;case 3:n.vertexAttrib3fv(W.location,de);break;case 4:n.vertexAttrib4fv(W.location,de);break;default:n.vertexAttrib1fv(W.location,de)}}}}_()}function A(){P();for(const C in i){const D=i[C];for(const L in D){const N=D[L];for(const B in N){const G=N[B];for(const k in G)u(G[k].object),delete G[k];delete N[B]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;const D=i[C.id];for(const L in D){const N=D[L];for(const B in N){const G=N[B];for(const k in G)u(G[k].object),delete G[k];delete N[B]}}delete i[C.id]}function v(C){for(const D in i){const L=i[D];for(const N in L){const B=L[N];if(B[C.id]===void 0)continue;const G=B[C.id];for(const k in G)u(G[k].object),delete G[k];delete B[C.id]}}}function S(C){for(const D in i){const L=i[D],N=C.isInstancedMesh===!0?C.id:0,B=L[N];if(B!==void 0){for(const G in B){const k=B[G];for(const X in k)u(k[X].object),delete k[X];delete B[G]}delete L[N],Object.keys(L).length===0&&delete i[D]}}}function P(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:P,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Tv(n,e,t){let i;function s(o){i=o}function r(o,c){n.drawArrays(i,o,c),t.update(c,i,1)}function a(o,c,u){u!==0&&(n.drawArraysInstanced(i,o,c,u),t.update(c,i,u))}function l(o,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Rv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Tn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){const S=v===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==an&&v!==vn&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=o(c);u!==c&&(De("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:b,maxSamples:A,samples:M}}function Cv(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new mi,l=new Oe,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||i!==0||s;return s=h,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const _=r?0:i,y=_*4;let b=f.clippingState||null;o.value=b,b=u(g,h,y,p);for(let A=0;A!==y;++A)b[A]=t[A];f.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=o.value,g!==!0||m===null){const f=p+x*4,_=h.matrixWorldInverse;l.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,b=p;y!==x;++y,b+=4)a.copy(d[y]).applyMatrix4(_,l),a.normal.toArray(m,b),m[b+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}const $c=256,Pv=3,Lv=20,_u=256,Mu=16,Dv=3,Iv=new F,Nv=new Ie;class sa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:l=Iv}=r,o=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=o.autoClear,h=o.autoClearColor,p=o.autoClearDepth,g=o.autoClearStencil,x=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(e.background=o.getClearColor(Nv));const m=new Cl(i,s,u);return m.position.copy(l),m.update(o,e),o.autoClear=d,o.autoClearColor=h,o.autoClearDepth=p,o.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($c,nl(e))}_fromTexture(e,t){e.mapping===_i||e.mapping===Bi?this._setSize(e.image.length===0?$c:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=ia(e,!1,!1),i=Math.log2(e)-Pv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ia(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Uv(),this._integrationMaterial=Fv());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Mu);for(let a=0;a<=i;a++){const l=sa.lodToRoughness(a,i);if(a>i-Dv)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const o=l>0?Math.log2(t)+.5*Math.log2(6/(_u*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ov());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function Uv(){return _s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_u}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Fv(){return _s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ov(){return _s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Bv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){const p=h.mapping;if(p===Hr||p===Gr)if(e.has(h)){const g=e.get(h).texture;return l(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const x=new Pl(g.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),l(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,g=p===Hr||p===Gr,x=p===_i||p===Bi;if(g||x){let m=t.get(h);const f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new sa(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const _=h.image;return g&&_&&_.height>0||x&&_&&o(_)?(i===null&&(i=new sa(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function l(h,p){return p===Hr?h.mapping=_i:p===Gr&&(h.mapping=Bi),h}function o(h){let p=0;const g=6;for(let x=0;x<g;x++)h[x]!==void 0&&p++;return p===g}function c(h){const p=h.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function kv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Qn("WebGLRenderer: "+i+" extension not supported."),s}}}function zv(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function l(g){o(g.target)}function o(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",l),delete s[g.id],a.unregister(g);const x=r.get(g);x&&(e.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){const x=g.attributes;for(const m in x)e.update(x[m],n.ARRAY_BUFFER)}function d(g){const x=g.index,m=g.attributes.position;let f=0;if(m===void 0)return;const _=x!==null?x.count:m.count-1,y=m.count>=65535?ou:au,b=new y(Math.ceil(_/3)*6,1),A=b.array;if(x!==null){const v=x.array;f=x.version;for(let S=0,P=0;S<_;S+=3){const T=v[S+0],C=v[S+1],D=v[S+2];A[P++]=T,A[P++]=C,A[P++]=C,A[P++]=D,A[P++]=D,A[P++]=T}}else{f=m.version;for(let v=0,S=0;v<_;v+=3){const P=v+0,T=v+1,C=v+2;A[S++]=P,A[S++]=T,A[S++]=T,A[S++]=C,A[S++]=C,A[S++]=P}}b.version=f;const M=r.get(g);M&&e.remove(M),r.set(g,b)}function h(g){const x=r.get(g);if(x){const m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function p(){for(const g in s){const x=s[g].deref();x!==void 0&&o(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function Hv(n,e,t){let i;function s(d){i=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,p){p!==0&&(n.drawElementsInstanced(i,h,r,d*a,p),t.update(h,i,p))}function u(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=h[m];t.update(x,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function Gv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $v(n,e,t){const i=new WeakMap,s=new it;function r(a,l,o){const c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(l);if(h===void 0||h.count!==d){let P=function(){v.dispose(),i.delete(l),l.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();const p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],_=l.morphAttributes.color||[];let y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let b=l.attributes.position.count*y,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const M=new Float32Array(b*A*4*d),v=new nu(M,b,A,d);v.type=vn,v.needsUpdate=!0;const S=y*4;for(let T=0;T<d;T++){const C=m[T],D=f[T],L=_[T],N=b*A*4*T;for(let B=0;B<C.count;B++){const G=B*S;p===!0&&(s.fromBufferAttribute(C,B),M[N+G+0]=s.x,M[N+G+1]=s.y,M[N+G+2]=s.z,M[N+G+3]=0),g===!0&&(s.fromBufferAttribute(D,B),M[N+G+4]=s.x,M[N+G+5]=s.y,M[N+G+6]=s.z,M[N+G+7]=0),x===!0&&(s.fromBufferAttribute(L,B),M[N+G+8]=s.x,M[N+G+9]=s.y,M[N+G+10]=s.z,M[N+G+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:v,size:new Ue(b,A)},i.set(l,h),l.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];const g=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(n,"morphTargetBaseInfluence",g),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Vv(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function l(){r=new WeakMap}function o(c){const u=c.target;u.removeEventListener("dispose",o),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}const Wv={[kh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[Hh]:"CINEON_TONE_MAPPING",[Gh]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[Vh]:"NEUTRAL_TONE_MAPPING",[pl]:"CUSTOM_TONE_MAPPING"};function Xv(n,e,t,i,s,r){const a=new Cn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,o=null,c=null;const u=new Nt;u.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new st([0,2,0,0,2,0],2));const d=new R0({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new rt(u,d),p=new Qs(-1,1,1,-1,0,1);let g=null,x=null,m=!1,f,_=null,y=[],b=!1,A=performance.now();this.setSize=function(M,v){a.setSize(M,v),l!==null&&l.setSize(M,v),o!==null&&o.setSize(M,v);for(let S=0;S<y.length;S++){const P=y[S];P.setSize&&P.setSize(M,v)}},this.setEffects=function(M){y=M,b=y.length>0&&y[0].isRenderPass===!0;const v=a.width,S=a.height;y.length>0&&l===null&&(l=new Cn(v,S,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),o=new Cn(v,S,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));const P=s===!0&&y.some(T=>T.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new cs(v,S),r===!0&&(c.format=Xn,c.type=ls)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let T=0;T<y.length;T++){const C=y[T];C.setSize&&C.setSize(v,S),P&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,v){if(m||M.toneMapping===Bn&&y.length===0)return!1;if(_=v,v!==null){const S=v.width,P=v.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return b===!1&&M.setRenderTarget(a),f=M.toneMapping,M.toneMapping=Bn,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=f,m=!0;const v=performance.now(),S=(v-A)/1e3;A=v;let P=a,T=l;for(let C=0;C<y.length;C++){const D=y[C];D.enabled!==!1&&(D.render(M,T,P,S),D.needsSwap!==!1&&(P=T,T=T===l?o:l))}if(g!==M.outputColorSpace||x!==M.toneMapping){g=M.outputColorSpace,x=M.toneMapping,d.defines={},Ke.getTransfer(g)===nt&&(d.defines.SRGB_TRANSFER="");const C=Wv[x];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(_),M.render(h,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const yu=new Qt,Su=new cs(1,1),bu=new cu(1),wu=new nu,Eu=new i0,Au=new lu,Vc=[],Wc=[],Xc=new Float32Array(16),qc=new Float32Array(9),Yc=new Float32Array(4);function Ms(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Vc[s];if(r===void 0&&(r=new Float32Array(s),Vc[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function At(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pa(n,e){let t=Wc[e];t===void 0&&(t=new Int32Array(e),Wc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2fv(this.addr,e),Tt(t,e)}}function Zv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;n.uniform3fv(this.addr,e),Tt(t,e)}}function Kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4fv(this.addr,e),Tt(t,e)}}function Qv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(At(t,i))return;Yc.set(i),n.uniformMatrix2fv(this.addr,!1,Yc),Tt(t,i)}}function Jv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(At(t,i))return;qc.set(i),n.uniformMatrix3fv(this.addr,!1,qc),Tt(t,i)}}function jv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(At(t,i))return;Xc.set(i),n.uniformMatrix4fv(this.addr,!1,Xc),Tt(t,i)}}function ex(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function tx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2iv(this.addr,e),Tt(t,e)}}function nx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3iv(this.addr,e),Tt(t,e)}}function ix(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4iv(this.addr,e),Tt(t,e)}}function sx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function rx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2uiv(this.addr,e),Tt(t,e)}}function ax(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3uiv(this.addr,e),Tt(t,e)}}function ox(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4uiv(this.addr,e),Tt(t,e)}}function ma(n){return n.version===0&&(n.compareFunction=eu,n.needsUpdate=!0),n}function lx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ma(Su):r=yu,t.setTexture2D(e||r,s)}function cx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Eu,s)}function hx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ma(bu):r=Au,t.setTextureCube(e||r,s)}function ux(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||wu,s)}function dx(n){switch(n){case 5126:return qv;case 35664:return Yv;case 35665:return Zv;case 35666:return Kv;case 35674:return Qv;case 35675:return Jv;case 35676:return jv;case 5124:case 35670:return ex;case 35667:case 35671:return tx;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ax;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}function fx(n,e){n.uniform1fv(this.addr,e)}function px(n,e){const t=Ms(e,this.size,2);n.uniform2fv(this.addr,t)}function mx(n,e){const t=Ms(e,this.size,3);n.uniform3fv(this.addr,t)}function gx(n,e){const t=Ms(e,this.size,4);n.uniform4fv(this.addr,t)}function vx(n,e){const t=Ms(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xx(n,e){const t=Ms(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _x(n,e){const t=Ms(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Mx(n,e){n.uniform1iv(this.addr,e)}function yx(n,e){n.uniform2iv(this.addr,e)}function Sx(n,e){n.uniform3iv(this.addr,e)}function bx(n,e){n.uniform4iv(this.addr,e)}function wx(n,e){n.uniform1uiv(this.addr,e)}function Ex(n,e){n.uniform2uiv(this.addr,e)}function Ax(n,e){n.uniform3uiv(this.addr,e)}function Tx(n,e){n.uniform4uiv(this.addr,e)}function Rx(n,e,t){const i=this.cache,s=e.length,r=pa(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Tt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ma(Su):a=yu;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Cx(n,e,t){const i=this.cache,s=e.length,r=pa(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Tt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Eu,r[a])}function Px(n,e,t){const i=this.cache,s=e.length,r=pa(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Tt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ma(bu):a=Au;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Lx(n,e,t){const i=this.cache,s=e.length,r=pa(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Tt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wu,r[a])}function Dx(n){switch(n){case 5126:return fx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return vx;case 35675:return xx;case 35676:return _x;case 5124:case 35670:return Mx;case 35667:case 35671:return yx;case 35668:case 35672:return Sx;case 35669:case 35673:return bx;case 5125:return wx;case 36294:return Ex;case 36295:return Ax;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Lx}}class Ix{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=dx(t.type)}}class Nx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dx(t.type)}}class Ux{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(e,t[l.id],i)}}}const eo=/(\w+)(\])?(\[|\.)?/g;function Zc(n,e){n.seq.push(e),n.map[e.id]=e}function Fx(n,e,t){const i=n.name,s=i.length;for(eo.lastIndex=0;;){const r=eo.exec(i),a=eo.lastIndex;let l=r[1];const o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Zc(t,c===void 0?new Ix(l,n,e):new Nx(l,n,e));break}else{let d=t.map[l];d===void 0&&(d=new Ux(l),Zc(t,d)),t=d}}}class qr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);Fx(l,o,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const l=t[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Kc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ox=37297;let Bx=0;function kx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}const Qc=new Oe;function zx(n){Ke._getMatrix(Qc,Ke.workingColorSpace,n);const e=`mat3( ${Qc.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case ea:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Jc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+kx(n.getShaderSource(e),l)}else return r}function Hx(n,e){const t=zx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Gx={[kh]:"Linear",[zh]:"Reinhard",[Hh]:"Cineon",[Gh]:"ACESFilmic",[$h]:"AgX",[Vh]:"Neutral",[pl]:"Custom"};function $x(n,e){const t=Gx[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Nr=new F;function Vx(){Ke.getLuminanceCoefficients(Nr);const n=Nr.x.toFixed(4),e=Nr.y.toFixed(4),t=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function Xx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Os(n){return n!==""}function jc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function eh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(n){return n.replace(Yx,Zx)}function Zx(n,e){const t=ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return il(t)}const Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function th(n){return n.replace(Kx,Qx)}function Qx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Jx={[ks]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function jx(n){return Jx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const e_={[Bi]:"ENVMAP_MODE_REFRACTION"};function t_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":e_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const n_={[fl]:"ENVMAP_BLENDING_MULTIPLY",[Im]:"ENVMAP_BLENDING_MIX",[Nm]:"ENVMAP_BLENDING_ADD"};function i_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":n_[n.combine]||"ENVMAP_BLENDING_NONE"}function s_(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,l=t.fragmentShader;const o=jx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=t_(t),d=i_(t),h=Wx(t),p=Xx(r),g=s.createProgram();let x,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Os).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Os).join(`
`),m.length>0&&(m+=`
`)):(x=[nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),m=[nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?ke.tonemapping_pars_fragment:"",t.toneMapping!==Bn?$x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Hx("linearToOutputTexel",t.outputColorSpace),Vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Os).join(`
`)),a=il(a),a=jc(a,t),a=eh(a,t),l=il(l),l=jc(l,t),l=eh(l,t),a=th(a),l=th(l),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=f+x+a,y=f+m+l,b=Kc(s,s.VERTEX_SHADER,_),A=Kc(s,s.FRAGMENT_SHADER,y);s.attachShader(g,b),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(T){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(A)||"",N=C.trim(),B=D.trim(),G=L.trim();let k=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,A);else{const W=Jc(s,b,"vertex"),J=Jc(s,A,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+W+`
`+J)}else N!==""?De("WebGLProgram: Program Info Log:",N):(B===""||G==="")&&(X=!1);X&&(T.diagnostics={runnable:k,programLog:N,vertexShader:{log:B,prefix:x},fragmentShader:{log:G,prefix:m}})}s.deleteShader(b),s.deleteShader(A),v=new qr(s,g),S=qx(s,g)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,Ox)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=A,this}let r_=0;class a_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new o_(e),t.set(e,i)),i}}class o_{constructor(e){this.id=r_++,this.code=e,this.usedTimes=0}}function l_(n){return n===ki||n===Kr||n===Qr}function c_(n,e,t,i,s,r){const a=new iu,l=new a_,o=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return o.add(v),v===0?"uv":`uv${v}`}function g(v,S,P,T,C,D){const L=T.fog,N=C.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=e.get(v.envMap||B,G),X=h[v.type];let W=i.precision;v.precision!==null&&(W=i.getMaxPrecision(v.precision),W!==v.precision&&De("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));const J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,de=J!==void 0?J.length:0;let ve=0;N.morphAttributes.position!==void 0&&(ve=1),N.morphAttributes.normal!==void 0&&(ve=2),N.morphAttributes.color!==void 0&&(ve=3);let He,K,pe,_e;if(X){const ue=On[X];He=ue.vertexShader,K=ue.fragmentShader}else{He=v.vertexShader,K=v.fragmentShader;const ue=l.getVertexShaderStage(v),Ge=l.getFragmentShaderStage(v);l.update(v,ue,Ge),pe=ue.id,_e=Ge.id}const Te=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Fe=C.isInstancedMesh===!0,_t=C.isBatchedMesh===!0,Re=!!v.map,tt=!!v.matcap,ht=!!k,Xe=ht&&k.isPMREMTexture===!0,Ct=!!v.aoMap,mt=!!v.lightMap,hn=!!v.bumpMap&&v.wireframe===!1,ut=!!v.normalMap,xn=!!v.displacementMap,Pt=!!v.emissiveMap,en=!!v.metalnessMap,un=!!v.roughnessMap,dn=v.anisotropy>0,O=v.clearcoat>0,fn=v.diffuseRoughness>0,dt=v.dispersion>0,ft=v.retroreflectivity>0,re=v.iridescence>0,wt=v.sheen>0,Ce=v.transmission>0,Ne=dn&&!!v.anisotropyMap,R=O&&!!v.clearcoatMap,w=O&&!!v.clearcoatNormalMap,z=O&&!!v.clearcoatRoughnessMap,j=fn&&!!v.diffuseRoughnessMap,Q=re&&!!v.iridescenceMap,ie=re&&!!v.iridescenceThicknessMap,ae=wt&&!!v.sheenColorMap,Y=wt&&!!v.sheenRoughnessMap,Z=!!v.specularMap,se=!!v.specularColorMap,xe=!!v.specularIntensityMap,I=Ce&&!!v.transmissionMap,q=Ce&&!!v.thicknessMap,ee=!!v.gradientMap,ne=!!v.alphaMap,ce=v.alphaTest>0,he=!!v.alphaHash,Pe=!!v.extensions;let te=Bn;v.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(te=n.toneMapping);const Be=Xe?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,we={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:He,fragmentShader:K,defines:v.defines,customVertexShaderID:pe,customFragmentShaderID:_e,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:_t,batchingColor:_t&&C._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&C.instanceColor!==null,instancingMorph:Fe&&C.morphTexture!==null,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Re,matcap:tt,envMap:ht,envMapMode:ht&&k.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Be.length-1:null,envMapSize:Xe?Be[0].width:null,aoMap:Ct,lightMap:mt,bumpMap:hn,normalMap:ut,displacementMap:xn,emissiveMap:Pt,normalMapObjectSpace:ut&&v.normalMapType===Om,normalMapTangentSpace:ut&&v.normalMapType===Jr,packedNormalMap:ut&&v.normalMapType===Jr&&l_(v.normalMap.format),metalnessMap:en,roughnessMap:un,anisotropy:dn,anisotropyMap:Ne,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:z,diffuseRoughness:fn,diffuseRoughnessMap:j,dispersion:dt,retroreflection:ft,iridescence:re,iridescenceMap:Q,iridescenceThicknessMap:ie,sheen:wt,sheenColorMap:ae,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:se,specularIntensityMap:xe,transmission:Ce,transmissionMap:I,thicknessMap:q,gradientMap:ee,opaque:v.transparent===!1&&v.blending===zs&&v.alphaToCoverage===!1,alphaMap:ne,alphaTest:ce,alphaHash:he,combine:v.combine,mapUv:Re&&p(v.map.channel),aoMapUv:Ct&&p(v.aoMap.channel),lightMapUv:mt&&p(v.lightMap.channel),bumpMapUv:hn&&p(v.bumpMap.channel),normalMapUv:ut&&p(v.normalMap.channel),displacementMapUv:xn&&p(v.displacementMap.channel),emissiveMapUv:Pt&&p(v.emissiveMap.channel),metalnessMapUv:en&&p(v.metalnessMap.channel),roughnessMapUv:un&&p(v.roughnessMap.channel),anisotropyMapUv:Ne&&p(v.anisotropyMap.channel),clearcoatMapUv:R&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(v.sheenRoughnessMap.channel),specularMapUv:Z&&p(v.specularMap.channel),specularColorMapUv:se&&p(v.specularColorMap.channel),specularIntensityMapUv:xe&&p(v.specularIntensityMap.channel),transmissionMapUv:I&&p(v.transmissionMap.channel),thicknessMapUv:q&&p(v.thicknessMap.channel),alphaMapUv:ne&&p(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ut||dn),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(Re||ne),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&ut===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:ve,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ue=>ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,decodeVideoTexture:Re&&v.map.isVideoTexture===!0&&Ke.getTransfer(v.map.colorSpace)===nt,decodeVideoTextureEmissive:Pt&&v.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(v.emissiveMap.colorSpace)===nt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===bt,flipSided:v.side===$t,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Pe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&v.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return we.vertexUv1s=o.has(1),we.vertexUv2s=o.has(2),we.vertexUv3s=o.has(3),o.clear(),we}function x(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(S,v),f(S,v)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function f(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){const S=h[v.type];let P;if(S){const T=On[S];P=E0.clone(T.uniforms)}else P=v.uniforms;return P}function y(v,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new s_(n,S,v,s),c.push(P),u.set(S,P)),P}function b(v){if(--v.usedTimes===0){const S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function A(v){l.remove(v)}function M(){l.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:M}}function h_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function u_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ih(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function l(h,p,g,x,m,f){let _=n[e];return _===void 0?(_={id:h.id,object:h,geometry:p,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:f},n[e]=_):(_.id=h.id,_.object=h,_.geometry=p,_.material=g,_.materialVariant=a(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=m,_.group=f),e++,_}function o(h,p,g,x,m,f,_){_.reversedDepth===!0&&(m=-m);const y=l(h,p,g,x,m,f);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):t.push(y)}function c(h,p,g,x,m,f){const _=l(h,p,g,x,m,f);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,p){t.length>1&&t.sort(h||u_),i.length>1&&i.sort(p||ih),s.length>1&&s.sort(p||ih)}function d(){for(let h=e,p=n.length;h<p;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:d,sort:u}}function d_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new sh,n.set(i,[a])):s>=r.length?(a=new sh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function f_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ie};break;case"SpotLight":t={position:new F,direction:new F,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function p_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let m_=0;function g_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function v_(n){const e=new f_,t=p_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new at,a=new at;function l(c){let u=0,d=0,h=0,p=0,g=0,x=0,m=0,f=0,_=0,y=0,b=0,A=0,M=0,v=0,S=0,P=0;c.sort(g_);for(let C=0,D=c.length;C<D;C++){const L=c[C],N=L.color,B=L.intensity,G=L.distance;let k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ki?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=N.r*B,d+=N.g*B,h+=N.b*B;else if(L.isSunLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,J=t.get(L);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=k;const de=W.getViewportCount();for(let ve=0;ve<de;ve++)i.sunShadowMatrix[x+ve]=W.getMatrix(ve),i.sunShadowCascade[x+ve]=W._cascadeData[ve];x+=de,g++}i.sun[p]=X,p++}else if(L.isDirectionalLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,J=t.get(L);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.directionalShadow[m]=J,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=L.shadow.matrix,A++}i.directional[m]=X,m++}else if(L.isSpotLight){const X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(N).multiplyScalar(B),X.distance=G,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[_]=X;const W=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,W.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[_]=W.matrix,L.castShadow){const J=t.get(L);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.spotShadow[_]=J,i.spotShadowMap[_]=k,v++}_++}else if(L.isRectAreaLight){const X=e.get(L);X.color.copy(N).multiplyScalar(B),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=X,y++}else if(L.isPointLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const W=L.shadow,J=t.get(L);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,i.pointShadow[f]=J,i.pointShadowMap[f]=k,i.pointShadowMatrix[f]=L.shadow.matrix,M++}i.point[f]=X,f++}else if(L.isHemisphereLight){const X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(B),X.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[b]=X,b++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const T=i.hash;(T.sunLength!==p||T.directionalLength!==m||T.pointLength!==f||T.spotLength!==_||T.rectAreaLength!==y||T.hemiLength!==b||T.numSunShadows!==g||T.numDirectionalShadows!==A||T.numPointShadows!==M||T.numSpotShadows!==v||T.numSpotMaps!==S)&&(i.sun.length=p,i.directional.length=m,i.spot.length=_,i.rectArea.length=y,i.point.length=f,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,T.sunLength=p,T.directionalLength=m,T.pointLength=f,T.spotLength=_,T.rectAreaLength=y,T.hemiLength=b,T.numSunShadows=g,T.numDirectionalShadows=A,T.numPointShadows=M,T.numSpotShadows=v,T.numSpotMaps=S,i.version=m_++)}function o(c,u){let d=0,h=0,p=0,g=0,x=0,m=0;const f=u.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){const b=c[_];if(b.isSunLight){const A=i.sun[d];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(f),d++}else if(b.isDirectionalLight){const A=i.directional[h];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),h++}else if(b.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),g++}else if(b.isRectAreaLight){const A=i.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(f),a.identity(),r.copy(b.matrixWorld),r.premultiply(f),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){const A=i.point[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(f),p++}else if(b.isHemisphereLight){const A=i.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(f),m++}}}return{setup:l,setupView:o,state:i}}function rh(n){const e=new v_(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function l(d){i.push(d)}function o(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function x_(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let l;return a===void 0?(l=new rh(n),e.set(s,[l])):r>=a.length?(l=new rh(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const __=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,y_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],S_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ah=new at,Rs=new F,to=new F;function b_(n,e,t){let i=new Ks;const s=new Ue,r=new Ue,a=new it,l=new du,o=new C0,c={},u=t.maxTextureSize,d={[Oi]:$t,[$t]:Oi,[bt]:bt},h=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:__,fragmentShader:M_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Nt;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new rt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let f=this.type;this.render=function(M,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===vm&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);const P=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(rs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=f!==this.type;L&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=M.length;N<B;N++){const G=M[N],k=G.shadow;if(k===void 0){De("WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const X=k.getFrameExtents();s.multiply(X),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,k.mapSize.y=r.y));const W=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Fs){if(G.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Cn(s.x,s.y,{format:ki,type:Pn,minFilter:It,magFilter:It,generateMipmaps:!1}),k.map.texture.name=G.name+".shadowMap",k.map.depthTexture=new cs(s.x,s.y,vn),k.map.depthTexture.name=G.name+".shadowMapDepth",k.map.depthTexture.format=ti,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=vt,k.map.depthTexture.magFilter=vt}else G.isPointLight?(k.map=new Pl(s.x),k.map.depthTexture=new cu(s.x,zn)):(k.map=new Cn(s.x,s.y),k.map.depthTexture=new cs(s.x,s.y,zn)),k.map.depthTexture.name=G.name+".shadowMap",k.map.depthTexture.format=ti,this.type===ks?(k.map.depthTexture.compareFunction=W?jh:Jh,k.map.depthTexture.minFilter=It,k.map.depthTexture.magFilter=It):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=vt,k.map.depthTexture.magFilter=vt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();G.isPointLight!==!0&&k.updateMatrices(G,S);const de=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let ve=0;ve<J;ve++){const He=k.getCamera(ve);if(G.isPointLight){const K=k.camera,pe=k.matrix,_e=G.distance||K.far;_e!==K.far&&(K.far=_e,K.updateProjectionMatrix()),Rs.setFromMatrixPosition(G.matrixWorld),K.position.copy(Rs),to.copy(K.position),to.add(y_[ve]),K.up.copy(S_[ve]),K.lookAt(to),K.updateMatrixWorld(),pe.makeTranslation(-Rs.x,-Rs.y,-Rs.z),ah.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ah,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,ve),n.clear();else{ve===0&&(n.setRenderTarget(k.map),n.clear());const K=k.getViewport(ve);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(a)}i=k.getFrustum(ve),b(v,S,He,G,de,this.type)}k.isPointLightShadow!==!0&&this.type===Fs&&_(k,S),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(P,T,C)};function _(M,v){const S=e.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Cn(s.x,s.y,{format:ki,type:Pn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(v,null,S,h,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(v,null,S,p,x,null)}function y(M,v,S,P){let T=null;const C=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)T=C;else if(T=S.isPointLight===!0?o:l,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const D=T.uuid,L=v.uuid;let N=c[D];N===void 0&&(N={},c[D]=N);let B=N[L];B===void 0&&(B=T.clone(),N[L]=B,v.addEventListener("dispose",A)),T=B}if(T.visible=v.visible,T.wireframe=v.wireframe,P===Fs?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:d[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const D=n.properties.get(T);D.light=S}return T}function b(M,v,S,P,T,C){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Fs)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);const N=e.update(M),B=M.material;if(Array.isArray(B)){const G=N.groups;for(let k=0,X=G.length;k<X;k++){const W=G[k],J=B[W.materialIndex];if(J&&J.visible){const de=y(M,J,P,C);M.onBeforeShadow(n,M,v,S,N,de,W),n.renderBufferDirect(S,null,N,de,M,W),M.onAfterShadow(n,M,v,S,N,de,W)}}}else if(B.visible){const G=y(M,B,P,C);M.onBeforeShadow(n,M,v,S,N,G,null),n.renderBufferDirect(S,null,N,G,M,null),M.onAfterShadow(n,M,v,S,N,G,null)}}const L=M.children;for(let N=0,B=L.length;N<B;N++)b(L[N],v,S,P,T,C)}function A(M){M.target.removeEventListener("dispose",A);for(const S in c){const P=c[S],T=M.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function w_(n,e){function t(){let I=!1;const q=new it;let ee=null;const ne=new it(0,0,0,0);return{setMask:function(ce){ee!==ce&&!I&&(n.colorMask(ce,ce,ce,ce),ee=ce)},setLocked:function(ce){I=ce},setClear:function(ce,he,Pe,te,Be){Be===!0&&(ce*=te,he*=te,Pe*=te),q.set(ce,he,Pe,te),ne.equals(q)===!1&&(n.clearColor(ce,he,Pe,te),ne.copy(q))},reset:function(){I=!1,ee=null,ne.set(-1,0,0,0)}}}function i(){let I=!1,q=!1,ee=null,ne=null,ce=null;return{setReversed:function(he){if(q!==he){const Pe=e.get("EXT_clip_control");he?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),q=he;const te=ce;ce=null,this.setClear(te)}},getReversed:function(){return q},setTest:function(he){he?me(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(he){ee!==he&&!I&&(n.depthMask(he),ee=he)},setFunc:function(he){if(q&&(he=Ym[he]),ne!==he){switch(he){case vo:n.depthFunc(n.NEVER);break;case xo:n.depthFunc(n.ALWAYS);break;case _o:n.depthFunc(n.LESS);break;case Xs:n.depthFunc(n.LEQUAL);break;case Mo:n.depthFunc(n.EQUAL);break;case yo:n.depthFunc(n.GEQUAL);break;case So:n.depthFunc(n.GREATER);break;case bo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ne=he}},setLocked:function(he){I=he},setClear:function(he){ce!==he&&(ce=he,q&&(he=1-he),n.clearDepth(he))},reset:function(){I=!1,ee=null,ne=null,ce=null,q=!1}}}function s(){let I=!1,q=null,ee=null,ne=null,ce=null,he=null,Pe=null,te=null,Be=null;return{setTest:function(we){I||(we?me(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(we){q!==we&&!I&&(n.stencilMask(we),q=we)},setFunc:function(we,ue,Ge){(ee!==we||ne!==ue||ce!==Ge)&&(n.stencilFunc(we,ue,Ge),ee=we,ne=ue,ce=Ge)},setOp:function(we,ue,Ge){(he!==we||Pe!==ue||te!==Ge)&&(n.stencilOp(we,ue,Ge),he=we,Pe=ue,te=Ge)},setLocked:function(we){I=we},setClear:function(we){Be!==we&&(n.clearStencil(we),Be=we)},reset:function(){I=!1,q=null,ee=null,ne=null,ce=null,he=null,Pe=null,te=null,Be=null}}}const r=new t,a=new i,l=new s;let o={};const c=new WeakMap;let u={},d={},h={},p=new WeakMap,g=[],x=null,m=!1,f=null,_=null,y=null,b=null,A=null,M=null,v=null,S=new Ie(0,0,0),P=0,T=!1,C=null,D=null,L=null,N=null,B=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,X=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=X>=2);let J=null,de={};const ve=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),K=new it().fromArray(ve),pe=new it().fromArray(He);function _e(I,q,ee,ne){const ce=new Uint8Array(4),he=n.createTexture();n.bindTexture(I,he),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<ee;Pe++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(q,0,n.RGBA,1,1,ne,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(q+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return he}const Te={};Te[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),Te[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Te[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),me(n.DEPTH_TEST),a.setFunc(Xs),ut(!1),xn(ic),me(n.CULL_FACE),mt(rs);function me(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function Fe(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function _t(I,q){return I===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===q&&h[n.READ_FRAMEBUFFER]===q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,q),h[n.DRAW_FRAMEBUFFER]=q,h[n.READ_FRAMEBUFFER]=q,!0):h[I]===q?!1:(n.bindFramebuffer(I,q),h[I]=q,!0)}function Re(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),h[I]||null}function tt(I,q){let ee=g,ne=!1;if(I){ee=p.get(q),ee===void 0&&(ee=[],p.set(q,ee));const ce=I.textures;if(ee.length!==ce.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Pe=ce.length;he<Pe;he++)ee[he]=n.COLOR_ATTACHMENT0+he;ee.length=ce.length,ne=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,ne=!0);ne&&n.drawBuffers(ee)}function ht(I){return x!==I?(n.useProgram(I),x=I,!0):!1}const Xe={[is]:n.FUNC_ADD,[xm]:n.FUNC_SUBTRACT,[_m]:n.FUNC_REVERSE_SUBTRACT};Xe[Mm]=n.MIN,Xe[ym]=n.MAX;const Ct={[mo]:n.ZERO,[go]:n.ONE,[Sm]:n.SRC_COLOR,[Oh]:n.SRC_ALPHA,[Rm]:n.SRC_ALPHA_SATURATE,[Am]:n.DST_COLOR,[wm]:n.DST_ALPHA,[bm]:n.ONE_MINUS_SRC_COLOR,[Bh]:n.ONE_MINUS_SRC_ALPHA,[Tm]:n.ONE_MINUS_DST_COLOR,[Em]:n.ONE_MINUS_DST_ALPHA,[Cm]:n.CONSTANT_COLOR,[Pm]:n.ONE_MINUS_CONSTANT_COLOR,[Lm]:n.CONSTANT_ALPHA,[Dm]:n.ONE_MINUS_CONSTANT_ALPHA};function mt(I,q,ee,ne,ce,he,Pe,te,Be,we){if(I===rs){m===!0&&(Fe(n.BLEND),m=!1);return}if(m===!1&&(me(n.BLEND),m=!0),I!==Fh){if(I!==f||we!==T){if((_!==is||A!==is)&&(n.blendEquation(n.FUNC_ADD),_=is,A=is),we)switch(I){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sc:n.blendFunc(n.ONE,n.ONE);break;case rc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ac:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:et("WebGLState: Invalid blending: ",I);break}else switch(I){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rc:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",I);break}y=null,b=null,M=null,v=null,S.set(0,0,0),P=0,f=I,T=we}return}ce=ce||q,he=he||ee,Pe=Pe||ne,(q!==_||ce!==A)&&(n.blendEquationSeparate(Xe[q],Xe[ce]),_=q,A=ce),(ee!==y||ne!==b||he!==M||Pe!==v)&&(n.blendFuncSeparate(Ct[ee],Ct[ne],Ct[he],Ct[Pe]),y=ee,b=ne,M=he,v=Pe),(te.equals(S)===!1||Be!==P)&&(n.blendColor(te.r,te.g,te.b,Be),S.copy(te),P=Be),f=I,T=!1}function hn(I,q){I.side===bt?Fe(n.CULL_FACE):me(n.CULL_FACE);let ee=I.side===$t;q&&(ee=!ee),ut(ee),I.blending===zs&&I.transparent===!1?mt(rs):mt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const ne=I.stencilWrite;l.setTest(ne),ne&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),en(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(I){C!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),C=I)}function xn(I){I!==mm?(me(n.CULL_FACE),I!==D&&(I===ic?n.cullFace(n.BACK):I===gm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),D=I}function Pt(I){I!==L&&(k&&n.lineWidth(I),L=I)}function en(I,q,ee){I?(me(n.POLYGON_OFFSET_FILL),(N!==q||B!==ee)&&(N=q,B=ee,a.getReversed()&&(q=-q,ee=-ee),n.polygonOffset(q,ee))):Fe(n.POLYGON_OFFSET_FILL)}function un(I){I?me(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function dn(I){I===void 0&&(I=n.TEXTURE0+G-1),J!==I&&(n.activeTexture(I),J=I)}function O(I,q,ee){ee===void 0&&(J===null?ee=n.TEXTURE0+G-1:ee=J);let ne=de[ee];ne===void 0&&(ne={type:void 0,texture:void 0},de[ee]=ne),(ne.type!==I||ne.texture!==q)&&(J!==ee&&(n.activeTexture(ee),J=ee),n.bindTexture(I,q||Te[I]),ne.type=I,ne.texture=q)}function fn(){const I=de[J];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function dt(){try{n.compressedTexImage2D(...arguments)}catch(I){et("WebGLState:",I)}}function ft(){try{n.compressedTexImage3D(...arguments)}catch(I){et("WebGLState:",I)}}function re(){try{n.texSubImage2D(...arguments)}catch(I){et("WebGLState:",I)}}function wt(){try{n.texSubImage3D(...arguments)}catch(I){et("WebGLState:",I)}}function Ce(){try{n.compressedTexSubImage2D(...arguments)}catch(I){et("WebGLState:",I)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(I){et("WebGLState:",I)}}function R(){try{n.texStorage2D(...arguments)}catch(I){et("WebGLState:",I)}}function w(){try{n.texStorage3D(...arguments)}catch(I){et("WebGLState:",I)}}function z(){try{n.texImage2D(...arguments)}catch(I){et("WebGLState:",I)}}function j(){try{n.texImage3D(...arguments)}catch(I){et("WebGLState:",I)}}function Q(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function ie(I,q){d[I]!==q&&(n.pixelStorei(I,q),d[I]=q)}function ae(I){K.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function Y(I){pe.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),pe.copy(I))}function Z(I,q){let ee=c.get(q);ee===void 0&&(ee=new WeakMap,c.set(q,ee));let ne=ee.get(I);ne===void 0&&(ne=n.getUniformBlockIndex(q,I.name),n.uniformBlockBinding(q,ne,ne),ee.set(I,ne))}function se(I,q,ee){const ce=c.get(q).get(I);o[ce]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,ee),o[ce]=ee)}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},J=null,de={},h={},o={},p=new WeakMap,g=[],x=null,m=!1,f=null,_=null,y=null,b=null,A=null,M=null,v=null,S=new Ie(0,0,0),P=0,T=!1,C=null,D=null,L=null,N=null,B=null,K.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:me,disable:Fe,bindFramebuffer:_t,getBoundFramebuffer:Re,drawBuffers:tt,useProgram:ht,setBlending:mt,setMaterial:hn,setFlipSided:ut,setCullFace:xn,setLineWidth:Pt,setPolygonOffset:en,setScissorTest:un,activeTexture:dn,bindTexture:O,unbindTexture:fn,compressedTexImage2D:dt,compressedTexImage3D:ft,texImage2D:z,texImage3D:j,pixelStorei:ie,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:se,texStorage2D:R,texStorage3D:w,texSubImage2D:re,texSubImage3D:wt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Ne,scissor:ae,viewport:Y,reset:xe}}function E_(n,e,t,i,s,r,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,u=new WeakMap,d=new Set;let h;const p=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,w){return m?new OffscreenCanvas(R,w):ta("canvas")}function _(R,w,z){let j=1;const Q=Ne(R);if((Q.width>z||Q.height>z)&&(j=z/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ie=Math.floor(j*Q.width),ae=Math.floor(j*Q.height);h===void 0&&(h=f(ie,ae));const Y=w?f(ie,ae):h;return Y.width=ie,Y.height=ae,Y.getContext("2d").drawImage(R,0,0,ie,ae),De("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ie+"x"+ae+")."),Y}else return"data"in R&&De("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function y(R){return R.type===vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,w,z,j,Q,ie=!1){if(R!==null){if(n[R]!==void 0)return n[R];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ae;j&&(ae=e.get("EXT_texture_norm16"),ae||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=w;if(w===n.RED&&(z===n.FLOAT&&(Y=n.R32F),z===n.HALF_FLOAT&&(Y=n.R16F),z===n.UNSIGNED_BYTE&&(Y=n.R8),z===n.UNSIGNED_SHORT&&ae&&(Y=ae.R16_EXT),z===n.SHORT&&ae&&(Y=ae.R16_SNORM_EXT)),w===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.R8UI),z===n.UNSIGNED_SHORT&&(Y=n.R16UI),z===n.UNSIGNED_INT&&(Y=n.R32UI),z===n.BYTE&&(Y=n.R8I),z===n.SHORT&&(Y=n.R16I),z===n.INT&&(Y=n.R32I)),w===n.RG&&(z===n.FLOAT&&(Y=n.RG32F),z===n.HALF_FLOAT&&(Y=n.RG16F),z===n.UNSIGNED_BYTE&&(Y=n.RG8),z===n.UNSIGNED_SHORT&&ae&&(Y=ae.RG16_EXT),z===n.SHORT&&ae&&(Y=ae.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RG8UI),z===n.UNSIGNED_SHORT&&(Y=n.RG16UI),z===n.UNSIGNED_INT&&(Y=n.RG32UI),z===n.BYTE&&(Y=n.RG8I),z===n.SHORT&&(Y=n.RG16I),z===n.INT&&(Y=n.RG32I)),w===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),z===n.UNSIGNED_INT&&(Y=n.RGB32UI),z===n.BYTE&&(Y=n.RGB8I),z===n.SHORT&&(Y=n.RGB16I),z===n.INT&&(Y=n.RGB32I)),w===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),z===n.UNSIGNED_INT&&(Y=n.RGBA32UI),z===n.BYTE&&(Y=n.RGBA8I),z===n.SHORT&&(Y=n.RGBA16I),z===n.INT&&(Y=n.RGBA32I)),w===n.RGB&&(z===n.UNSIGNED_SHORT&&ae&&(Y=ae.RGB16_EXT),z===n.SHORT&&ae&&(Y=ae.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),w===n.RGBA){const Z=ie?ea:Ke.getTransfer(Q);z===n.FLOAT&&(Y=n.RGBA32F),z===n.HALF_FLOAT&&(Y=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Y=Z===nt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ae&&(Y=ae.RGBA16_EXT),z===n.SHORT&&ae&&(Y=ae.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(R,w){let z;return R?w===null||w===zn||w===ls?z=n.DEPTH24_STENCIL8:w===vn?z=n.DEPTH32F_STENCIL8:w===Ys&&(z=n.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zn||w===ls?z=n.DEPTH_COMPONENT24:w===vn?z=n.DEPTH_COMPONENT32F:w===Ys&&(z=n.DEPTH_COMPONENT16),z}function S(R,w){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==vt&&R.minFilter!==It?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function P(R){const w=new WeakRef(R);i.get(R).__ref=w,g.add(w),x.register(R,w,w)}function T(R){const w=i.get(R).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function C(R){L(R.target)}function D(R){N(R.target)}function L(R){R.removeEventListener("dispose",C),T(R),G(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function N(R){R.removeEventListener("dispose",D),T(R),X(R)}function B(){for(const R of g){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?N(w):L(w))}g.clear(),d.clear()}function G(R){const w=i.get(R);if(w.__webglInit===void 0)return;const z=R.source,j=p.get(z);if(j){const Q=j[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(R),Object.keys(j).length===0&&p.delete(z)}i.remove(R)}function k(R){const w=i.get(R);n.deleteTexture(w.__webglTexture);const z=R.source,j=p.get(z);delete j[w.__cacheKey],a.memory.textures--}function X(R){const w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const z=R.depthTexture;if(z&&z.renderTarget===R&&L(z),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let ie=0;ie<w.__webglFramebuffer[Q].length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[Q][ie]);else n.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)n.deleteFramebuffer(w.__webglFramebuffer[Q]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const j=R.textures;for(let Q=0,ie=j.length;Q<ie;Q++){const ae=i.get(j[Q]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(j[Q])}i.remove(R)}let W=0;function J(){W=0}function de(){return W}function ve(R){W=R}function He(){const R=W;return R>=s.maxTextures&&De("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function K(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function pe(R,w){const z=i.get(R);if(R.isVideoTexture&&wt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const j=R.image;if(j===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(z,R,w);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+w)}function _e(R,w){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){mt(z,R,w);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+w)}function Te(R,w){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){mt(z,R,w);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+w)}function me(R,w){const z=i.get(R);if(R.version>0&&z.__version!==R.version){hn(z,R,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+w)}const Fe={[qs]:n.REPEAT,[Kn]:n.CLAMP_TO_EDGE,[wo]:n.MIRRORED_REPEAT},_t={[vt]:n.NEAREST,[wa]:n.NEAREST_MIPMAP_NEAREST,[oc]:n.NEAREST_MIPMAP_LINEAR,[It]:n.LINEAR,[Um]:n.LINEAR_MIPMAP_NEAREST,[Mi]:n.LINEAR_MIPMAP_LINEAR},Re={[km]:n.NEVER,[eu]:n.ALWAYS,[zm]:n.LESS,[Jh]:n.LEQUAL,[Hm]:n.EQUAL,[jh]:n.GEQUAL,[Gm]:n.GREATER,[$m]:n.NOTEQUAL};function tt(R,w){let z=w.magFilter,j=w.minFilter;if(w.type===vn&&w.format!==ti&&w.format!==Xn&&e.has("OES_texture_float_linear")===!1&&((z!==vt||j!==vt&&j!==wa)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=vt,j=j!==vt&&j!==It&&w.mipmaps.length>0?wa:vt),n.texParameteri(R,n.TEXTURE_WRAP_S,Fe[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Fe[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Fe[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,_t[z]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,_t[j]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Re[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===vt||w.minFilter!==oc&&w.minFilter!==Mi||w.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ht(R,w){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",C),P(w));const j=w.source;let Q=p.get(j);Q===void 0&&(Q={},p.set(j,Q));const ie=K(w);if(ie!==R.__cacheKey){Q[ie]===void 0&&(Q[ie]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[ie].usedTimes++;const ae=Q[R.__cacheKey];ae!==void 0&&(Q[R.__cacheKey].usedTimes--,ae.usedTimes===0&&k(w)),R.__cacheKey=ie,R.__webglTexture=Q[ie].texture}return z}function Xe(R,w,z){return Math.floor(Math.floor(R/z)/w)}function Ct(R,w,z,j){const ie=R.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,z,j,w.data);else{ie.sort((xe,I)=>xe.start-I.start);let ae=0;for(let xe=1;xe<ie.length;xe++){const I=ie[ae],q=ie[xe],ee=I.start+I.count,ne=Xe(q.start,w.width,4),ce=Xe(I.start,w.width,4);q.start<=ee+1&&ne===ce&&Xe(q.start+q.count-1,w.width,4)===ne?I.count=Math.max(I.count,q.start+q.count-I.start):(++ae,ie[ae]=q)}ie.length=ae+1;const Y=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let xe=0,I=ie.length;xe<I;xe++){const q=ie[xe],ee=Math.floor(q.start/4),ne=Math.ceil(q.count/4),ce=ee%w.width,he=Math.floor(ee/w.width),Pe=ne,te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,he),t.texSubImage2D(n.TEXTURE_2D,0,ce,he,Pe,te,z,j,w.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,se)}}function mt(R,w,z){let j=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=n.TEXTURE_3D);const Q=ht(R,w),ie=w.source;t.bindTexture(j,R.__webglTexture,n.TEXTURE0+z);const ae=i.get(ie);if(ie.version!==ae.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const te=Ke.getPrimaries(Ke.workingColorSpace),Be=w.colorSpace===qn?null:Ke.getPrimaries(w.colorSpace),we=w.colorSpace===qn||te===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let Z=_(w.image,!1,s.maxTextureSize);Z=Ce(w,Z);const se=r.convert(w.format,w.colorSpace),xe=r.convert(w.type);let I=M(w.internalFormat,se,xe,w.normalized,w.colorSpace,w.isVideoTexture);tt(j,w);let q;const ee=w.mipmaps,ne=w.isVideoTexture!==!0,ce=ae.__version===void 0||Q===!0,he=ie.dataReady,Pe=S(w,Z);if(w.isDepthTexture)I=v(w.format===Xn,w.type),ce&&(ne?t.texStorage2D(n.TEXTURE_2D,1,I,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,I,Z.width,Z.height,0,se,xe,null));else if(w.isDataTexture)if(ee.length>0){ne&&ce&&t.texStorage2D(n.TEXTURE_2D,Pe,I,ee[0].width,ee[0].height);for(let te=0,Be=ee.length;te<Be;te++)q=ee[te],ne?he&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,q.width,q.height,se,xe,q.data):t.texImage2D(n.TEXTURE_2D,te,I,q.width,q.height,0,se,xe,q.data);w.generateMipmaps=!1}else ne?(ce&&t.texStorage2D(n.TEXTURE_2D,Pe,I,Z.width,Z.height),he&&Ct(w,Z,se,xe)):t.texImage2D(n.TEXTURE_2D,0,I,Z.width,Z.height,0,se,xe,Z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ne&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,I,ee[0].width,ee[0].height,Z.depth);for(let te=0,Be=ee.length;te<Be;te++)if(q=ee[te],w.format!==Tn)if(se!==null)if(ne){if(he)if(w.layerUpdates.size>0){const we=kc(q.width,q.height,w.format,w.type);for(const ue of w.layerUpdates){const Ge=q.data.subarray(ue*we/q.data.BYTES_PER_ELEMENT,(ue+1)*we/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,ue,q.width,q.height,1,se,Ge)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,Z.depth,se,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,I,q.width,q.height,Z.depth,0,q.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,Z.depth,se,xe,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,I,q.width,q.height,Z.depth,0,se,xe,q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ne&&ce&&t.texStorage2D(n.TEXTURE_2D,Pe,I,ee[0].width,ee[0].height);for(let te=0,Be=ee.length;te<Be;te++)q=ee[te],w.format!==Tn?se!==null?ne?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,q.width,q.height,se,q.data):t.compressedTexImage2D(n.TEXTURE_2D,te,I,q.width,q.height,0,q.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?he&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,q.width,q.height,se,xe,q.data):t.texImage2D(n.TEXTURE_2D,te,I,q.width,q.height,0,se,xe,q.data)}else if(w.isDataArrayTexture)if(ne){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,I,Z.width,Z.height,Z.depth),he)if(w.layerUpdates.size>0){const te=kc(Z.width,Z.height,w.format,w.type);for(const Be of w.layerUpdates){const we=Z.data.subarray(Be*te/Z.data.BYTES_PER_ELEMENT,(Be+1)*te/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Be,Z.width,Z.height,1,se,xe,we)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,se,xe,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,Z.width,Z.height,Z.depth,0,se,xe,Z.data);else if(w.isData3DTexture)ne?(ce&&t.texStorage3D(n.TEXTURE_3D,Pe,I,Z.width,Z.height,Z.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,se,xe,Z.data)):t.texImage3D(n.TEXTURE_3D,0,I,Z.width,Z.height,Z.depth,0,se,xe,Z.data);else if(w.isFramebufferTexture){if(ce)if(ne)t.texStorage2D(n.TEXTURE_2D,Pe,I,Z.width,Z.height);else{let te=Z.width,Be=Z.height;for(let we=0;we<Pe;we++)t.texImage2D(n.TEXTURE_2D,we,I,te,Be,0,se,xe,null),te>>=1,Be>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const te=n.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==te){te.appendChild(Z),d.add(w),te.onpaint=Ge=>{const Mt=Ge.changedElements;for(const _n of d)Mt.includes(_n.image)&&(_n.needsUpdate=!0)},te.requestPaint();return}let Be;try{Be=te.getElementImageDefaultSize(Z)}catch(Ge){if(Ge.name!=="InvalidStateError")throw Ge;te.requestPaint();return}const we=Math.ceil(Be.width),ue=Math.ceil(Be.height);if(we===0||ue===0)return;(ce||R.__width!==we||R.__height!==ue)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,we,ue,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=we,R.__height=ue),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:we,height:ue}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ne&&ce){const te=Ne(ee[0]);t.texStorage2D(n.TEXTURE_2D,Pe,I,te.width,te.height)}for(let te=0,Be=ee.length;te<Be;te++)q=ee[te],ne?he&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,se,xe,q):t.texImage2D(n.TEXTURE_2D,te,I,se,xe,q);w.generateMipmaps=!1}else if(ne){if(ce){const te=Ne(Z);t.texStorage2D(n.TEXTURE_2D,Pe,I,te.width,te.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se,xe,Z)}else t.texImage2D(n.TEXTURE_2D,0,I,se,xe,Z);y(w)&&w.mipmapsAutoUpdate===!0&&b(j),ae.__version=ie.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function hn(R,w,z){if(w.image.length!==6)return;const j=ht(R,w),Q=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);const ie=i.get(Q);if(Q.version!==ie.__version||j===!0){t.activeTexture(n.TEXTURE0+z);const ae=Ke.getPrimaries(Ke.workingColorSpace),Y=w.colorSpace===qn?null:Ke.getPrimaries(w.colorSpace),Z=w.colorSpace===qn||ae===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const se=w.isCompressedTexture||w.image[0].isCompressedTexture,xe=w.image[0]&&w.image[0].isDataTexture,I=[];for(let ue=0;ue<6;ue++)!se&&!xe?I[ue]=_(w.image[ue],!0,s.maxCubemapSize):I[ue]=xe?w.image[ue].image:w.image[ue],I[ue]=Ce(w,I[ue]);const q=I[0],ee=r.convert(w.format,w.colorSpace),ne=r.convert(w.type);let ce=M(w.internalFormat,ee,ne,w.normalized,w.colorSpace);const he=w.isVideoTexture!==!0,Pe=ie.__version===void 0||j===!0,te=Q.dataReady;let Be=S(w,q);tt(n.TEXTURE_CUBE_MAP,w);let we;if(w.isDepthTexture){if(ce=v(w.format===Xn,w.type),Pe)if(he)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,q.width,q.height);else for(let ue=0;ue<6;ue++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,q.width,q.height,0,ee,ne,null)}else if(se){he&&Pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ce,q.width,q.height);for(let ue=0;ue<6;ue++){we=I[ue].mipmaps;for(let Ge=0;Ge<we.length;Ge++){const Mt=we[Ge];w.format!==Tn?ee!==null?he?te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,0,0,Mt.width,Mt.height,ee,Mt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,ce,Mt.width,Mt.height,0,Mt.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,0,0,Mt.width,Mt.height,ee,ne,Mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,ce,Mt.width,Mt.height,0,ee,ne,Mt.data)}}}else{if(we=w.mipmaps,he&&Pe){we.length>0&&Be++;const ue=Ne(I[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ce,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(xe){he?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,I[ue].width,I[ue].height,ee,ne,I[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,I[ue].width,I[ue].height,0,ee,ne,I[ue].data);for(let Ge=0;Ge<we.length;Ge++){const _n=we[Ge].image[ue].image;he?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,0,0,_n.width,_n.height,ee,ne,_n.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,ce,_n.width,_n.height,0,ee,ne,_n.data)}}else{he?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ee,ne,I[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,ee,ne,I[ue]);for(let Ge=0;Ge<we.length;Ge++){const Mt=we[Ge];he?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,0,0,ee,ne,Mt.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,ce,ee,ne,Mt.image[ue])}}}y(w)&&w.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ie.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ut(R,w,z,j,Q,ie){const ae=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),Z=M(z.internalFormat,ae,Y,z.normalized,z.colorSpace),se=i.get(w),xe=i.get(z);if(xe.__renderTarget=w,!se.__hasExternalTextures){const I=Math.max(1,w.width>>ie),q=Math.max(1,w.height>>ie);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ie,Z,I,q,w.depth,0,ae,Y,null):t.texImage2D(Q,ie,Z,I,q,0,ae,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),re(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,Q,xe.__webglTexture,0,ft(w)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,Q,xe.__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function xn(R,w,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){const j=w.depthTexture,Q=j&&j.isDepthTexture?j.type:null,ie=v(w.stencilBuffer,Q),ae=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;re(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(w),ie,w.width,w.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(w),ie,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ie,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,R)}else{const j=w.textures;for(let Q=0;Q<j.length;Q++){const ie=j[Q],ae=r.convert(ie.format,ie.colorSpace),Y=r.convert(ie.type),Z=M(ie.internalFormat,ae,Y,ie.normalized,ie.colorSpace);re(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(w),Z,w.width,w.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(w),Z,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Z,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(R,w,z){const j=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(w.depthTexture);Q.__renderTarget=w;const ie=j?w.depthTexture.image[0]:w.depthTexture.image;(!Q.__webglTexture||ie.width!==w.width||ie.height!==w.height)&&(ie.width=w.width,ie.height=w.height,w.depthTexture.needsUpdate=!0),j?me(w.depthTexture,0):pe(w.depthTexture,0);const ae=Q.__webglTexture,Y=ft(w),Z=j?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,se=w.depthTexture.format===Xn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===ti)re(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,Z,ae,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,se,Z,ae,0);else if(w.depthTexture.format===Xn)re(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,Z,ae,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,se,Z,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function en(R){const w=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const j=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){const Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=j}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(z)for(let j=0;j<6;j++)Pt(w.__webglFramebuffer[j],R,j);else R.texture.mipmaps.length>0?Pt(w.__webglFramebuffer[0],R,0):Pt(w.__webglFramebuffer,R,0);else if(z){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=n.createRenderbuffer(),xn(w.__webglDepthbuffer[j],R,!1);else{const Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=w.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ie)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),xn(w.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function un(R,w,z){const j=i.get(R);w!==void 0&&ut(j.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&en(R)}function dn(R){const w=R.texture,z=i.get(R),j=i.get(w);R.addEventListener("dispose",D),P(R);const Q=R.textures,ie=R.isWebGLCubeRenderTarget===!0,ae=Q.length>1;if(ae||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=w.version,a.memory.textures++),ie){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let Z=0;Z<w.mipmaps.length;Z++)z.__webglFramebuffer[Y][Z]=n.createFramebuffer()}else z.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(w.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<w.mipmaps.length;Y++)z.__webglFramebuffer[Y]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ae)for(let Y=0,Z=Q.length;Y<Z;Y++){const se=i.get(Q[Y]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&re(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){const Z=Q[Y];z.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Y]);const se=r.convert(Z.format,Z.colorSpace),xe=r.convert(Z.type),I=M(Z.internalFormat,se,xe,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),q=ft(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,I,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,z.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),xn(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),tt(n.TEXTURE_CUBE_MAP,w);for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)ut(z.__webglFramebuffer[Y][Z],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else ut(z.__webglFramebuffer[Y],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(w)?b(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let Y=0,Z=Q.length;Y<Z;Y++){const se=Q[Y],xe=i.get(se);let I=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,xe.__webglTexture),tt(I,se),ut(z.__webglFramebuffer,R,se,n.COLOR_ATTACHMENT0+Y,I,0),y(se)&&b(I)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,j.__webglTexture),tt(Y,w),w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)ut(z.__webglFramebuffer[Z],R,w,n.COLOR_ATTACHMENT0,Y,Z);else ut(z.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,Y,0);y(w)?b(Y):w.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&en(R)}function O(R){const w=R.textures;for(let z=0,j=w.length;z<j;z++){const Q=w[z];if(y(Q)&&Q.mipmapsAutoUpdate===!0){const ie=A(R),ae=i.get(Q).__webglTexture;t.bindTexture(ie,ae),b(ie),t.unbindTexture()}}}const fn=[];function dt(R){if(R.samples>0){if(re(R)===!1){const w=R.textures,z=R.width,j=R.height;let Q=n.COLOR_BUFFER_BIT;const ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=i.get(R),Y=w.length>1;if(Y)for(let se=0;se<w.length;se++)t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let se=0;se<w.length;se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);const xe=i.get(w[se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xe,0)}n.blitFramebuffer(0,0,z,j,0,0,z,j,Q,n.NEAREST),o===!0&&(fn.length=0,fn.push(n.COLOR_ATTACHMENT0+se),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&fn.push(ie),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let se=0;se<w.length;se++){t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);const xe=i.get(w[se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&o){const w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ft(R){return Math.min(s.maxSamples,R.samples)}function re(R){const w=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function wt(R){const w=a.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function Ce(R,w){const z=R.colorSpace,j=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==jr&&z!==qn&&(Ke.getTransfer(z)===nt?(j!==Tn||Q!==an)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",z)),w}function Ne(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=J,this.getTextureUnits=de,this.setTextureUnits=ve,this.setTexture2D=pe,this.setTexture2DArray=_e,this.setTexture3D=Te,this.setTextureCube=me,this.rebindTextures=un,this.setupRenderTarget=dn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=en,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=re,this.dispose=B}function A_(n,e){function t(i,s=qn){let r;const a=Ke.getTransfer(s);if(i===an)return n.UNSIGNED_BYTE;if(i===gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xh)return n.BYTE;if(i===qh)return n.SHORT;if(i===Ys)return n.UNSIGNED_SHORT;if(i===ml)return n.INT;if(i===zn)return n.UNSIGNED_INT;if(i===vn)return n.FLOAT;if(i===Pn)return n.HALF_FLOAT;if(i===Kh)return n.ALPHA;if(i===Qh)return n.RGB;if(i===Tn)return n.RGBA;if(i===ti)return n.DEPTH_COMPONENT;if(i===Xn)return n.DEPTH_STENCIL;if(i===xl)return n.RED;if(i===_l)return n.RED_INTEGER;if(i===ki)return n.RG;if(i===Ml)return n.RG_INTEGER;if(i===yl)return n.RGBA_INTEGER;if(i===$r||i===Vr||i===Wr||i===Xr)if(a===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eo||i===Ao||i===To||i===Ro)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Co||i===Po||i===Lo||i===Do||i===Io||i===Kr||i===No)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Co||i===Po)return a===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Do)return r.COMPRESSED_R11_EAC;if(i===Io)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Kr)return r.COMPRESSED_RG11_EAC;if(i===No)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Uo||i===Fo||i===Oo||i===Bo||i===ko||i===zo||i===Ho||i===Go||i===$o||i===Vo||i===Wo||i===Xo||i===qo||i===Yo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Uo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ko)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ho)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Go)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$o)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zo||i===Ko||i===Qo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Zo)return a===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jo||i===jo||i===Qr||i===el)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const T_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class C_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new hu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Wt({vertexShader:T_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P_ extends Gi{constructor(e,t){super();const i=this;let s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,d=null,h=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",m=new C_,f={},_=t.getContextAttributes();let y=null,b=null;const A=[],M=[],v=new Ue;let S=null,P=null;const T=new jt;T.viewport=new it;const C=new jt;C.viewport=new it;const D=[T,C],L=new N0;let N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let pe=A[K];return pe===void 0&&(pe=new Ua,A[K]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(K){let pe=A[K];return pe===void 0&&(pe=new Ua,A[K]=pe),pe.getGripSpace()},this.getHand=function(K){let pe=A[K];return pe===void 0&&(pe=new Ua,A[K]=pe),pe.getHandSpace()};function G(K){const pe=M.indexOf(K.inputSource);if(pe===-1)return;const _e=A[pe];_e!==void 0&&(_e.update(K.inputSource,K.frame,c||a),_e.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",X);for(let K=0;K<A.length;K++){const pe=M[K];pe!==null&&(M[K]=null,A[K].disconnect(pe))}N=null,B=null,m.reset();for(const K in f)delete f[K];if(e.setRenderTarget(y),p=null,h=null,d=null,s=null,b=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),P!==null){const K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){l=K,i.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",k),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Te=null,me=null;_.depth&&(me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=_.stencil?Xn:ti,Te=_.stencil?ls:zn);const Fe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Fe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Cn(h.textureWidth,h.textureHeight,{format:Tn,type:an,depthTexture:new cs(h.textureWidth,h.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const _e={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Cn(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(K){for(let pe=0;pe<K.removed.length;pe++){const _e=K.removed[pe],Te=M.indexOf(_e);Te>=0&&(M[Te]=null,A[Te].disconnect(_e))}for(let pe=0;pe<K.added.length;pe++){const _e=K.added[pe];let Te=M.indexOf(_e);if(Te===-1){for(let Fe=0;Fe<A.length;Fe++)if(Fe>=M.length){M.push(_e),Te=Fe;break}else if(M[Fe]===null){M[Fe]=_e,Te=Fe;break}if(Te===-1)break}const me=A[Te];me&&me.connect(_e)}}function W(K,pe){pe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(pe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let pe=K.near,_e=K.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),L.near=C.near=T.near=pe,L.far=C.far=T.far=_e,(N!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,B=L.far),L.layers.mask=K.layers.mask|6,T.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;const Te=K.parent,me=L.cameras;W(L,Te);for(let Fe=0;Fe<me.length;Fe++)W(me[Fe],Te);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),J(K,L,Te)};function J(K,pe,_e){_e===null?K.matrix.copy(pe.matrixWorld):(K.matrix.copy(_e.matrixWorld),K.matrix.invert(),K.matrix.multiply(pe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(pe.projectionMatrix),K.projectionMatrixInverse.copy(pe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=tl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&p===null))return o},this.setFoveation=function(K){o=K,h!==null&&(h.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(K){return f[K]};let de=null;function ve(K,pe){if(u=pe.getViewerPose(c||a),g=pe,u!==null){const _e=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Te=!1;_e.length!==L.cameras.length&&(L.cameras.length=0,Te=!0);for(let Re=0;Re<_e.length;Re++){const tt=_e[Re];let ht=null;if(p!==null)ht=p.getViewport(tt);else{const Ct=d.getViewSubImage(h,tt);ht=Ct.viewport,Re===0&&(e.setRenderTargetTextures(b,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(b))}let Xe=D[Re];Xe===void 0&&(Xe=new jt,Xe.layers.enable(Re),Xe.viewport=new it,D[Re]=Xe),Xe.matrix.fromArray(tt.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(tt.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(ht.x,ht.y,ht.width,ht.height),Re===0&&(L.matrix.copy(Xe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Te===!0&&L.cameras.push(Xe)}const me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const Re=d.getDepthInformation(_e[0]);Re&&Re.isValid&&Re.texture&&m.init(Re,s.renderState)}if(me&&me.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Re=0;Re<_e.length;Re++){const tt=_e[Re].camera;if(tt){let ht=f[tt];ht||(ht=new hu,f[tt]=ht);const Xe=d.getCameraImage(tt);ht.sourceTexture=Xe}}}}for(let _e=0;_e<A.length;_e++){const Te=M[_e],me=A[_e];Te!==null&&me!==void 0&&me.update(Te,pe,c||a)}de&&de(K,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),g=null}const He=new gu;He.setAnimationLoop(ve),this.setAnimationLoop=function(K){de=K},this.dispose=function(){}}}const L_=new at,Tu=new Oe;Tu.set(-1,0,0,0,1,0,0,0,1);function D_(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,uu(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,_,y,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&l(m,f)):f.isPointsMaterial?o(m,f,_,y):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===$t&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===$t&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const _=e.get(f),y=_.envMap,b=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Tu),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function l(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function o(m,f,_,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=y*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,_){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$t&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const _=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function I_(n,e,t,i){let s={},r={};function a(_,y){const b=y.program;i.uniformBlockBinding(_,b,s[_.id])}function l(_,y){let b=s[_.id];b===void 0&&(g(_),b=o(_),s[_.id]=b,_.addEventListener("dispose",m));const A=y.program;i.updateUBOMapping(_,A);const M=e.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function o(_){const y=n.createBuffer(),b=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(_){const y=s[_.id],b=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,v=b.length;M<v;M++){const S=b[M];if(Array.isArray(S))for(let P=0,T=S.length;P<T;P++)u(S[P],M,P,A);else u(S,M,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,y,b,A){if(h(_,y,b,A)===!0){const M=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let P=0;P<v.length;P++){const T=v[P],C=x(T,!0);d(T,_.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function d(_,y,b){typeof _=="number"||typeof _=="boolean"?y[b]=_:_.isMatrix3?(y[b]=_.elements[0],y[b+1]=_.elements[1],y[b+2]=_.elements[2],y[b+3]=0,y[b+4]=_.elements[3],y[b+5]=_.elements[4],y[b+6]=_.elements[5],y[b+7]=0,y[b+8]=_.elements[6],y[b+9]=_.elements[7],y[b+10]=_.elements[8],y[b+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-b),b):_.toArray(y,b)}function h(_,y,b,A){const M=_.value,v=y+"_"+b;if(Array.isArray(M)){A[v]===void 0&&(A[v]=[]);const S=A[v];let P=!1;for(let T=0;T<M.length;T++)p(M[T],S,T)===!0&&(P=!0);return P}return p(M,A,v)}function p(_,y,b){if(y[b]===void 0)return typeof _=="number"||typeof _=="boolean"?y[b]=_:ArrayBuffer.isView(_)?y[b]=_.slice():y[b]=_.clone(),!0;{const A=y[b];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return y[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){const y=_.uniforms;let b=0;const A=16;for(let v=0,S=y.length;v<S;v++){const P=Array.isArray(y[v])?y[v]:[y[v]];for(let T=0,C=P.length;T<C;T++){const D=P[T],L=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(y[v])||Array.isArray(D.value);let B=b;for(let k=0,X=L.length;k<X;k++){const W=L[k],J=x(W,N),de=b%A,ve=de%J.boundary,He=de+ve;b+=ve,He!==0&&A-He<J.storage&&(b+=A-He),k===0&&(B=b),b+=J.storage}const G=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new G((b-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}const M=b%A;return M>0&&(b+=A-M),_.__size=b,_.__cache={},this}function x(_,y){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):De("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){const y=_.target;y.removeEventListener("dispose",m),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(const _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:f}}const N_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Un=null;function U_(){return Un===null&&(Un=new xs(N_,16,16,ki,Pn),Un.name="DFG_LUT",Un.minFilter=It,Un.magFilter=It,Un.wrapS=Kn,Un.wrapT=Kn,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}class F_{constructor(e={}){const{canvas:t=Xm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=an}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=p,m=new Set([yl,Ml,_l]),f=new Set([an,zn,Ys,ls,gl,vl]),_=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,M=null;const v=[],S=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1,D=null,L=null,N=null,B=null;this._outputColorSpace=rn;let G=0,k=0,X=null,W=-1,J=null;const de=new it,ve=new it;let He=null;const K=new Ie(0);let pe=0,_e=t.width,Te=t.height,me=1,Fe=null,_t=null;const Re=new it(0,0,_e,Te),tt=new it(0,0,_e,Te);let ht=!1;const Xe=new Ks,Ct=new wl;let mt=!1,hn=!1;const ut=new at,xn=new F,Pt=new it,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let un=!1;function dn(){return X===null?me:1}let O=i;function fn(E,U){return t.getContext(E,U)}let dt,ft,re,wt,Ce,Ne,R,w,z,j,Q,ie,ae,Y,Z,se,xe,I,q,ee,ne,ce,he;try{const E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dl}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ue,!1),O===null){const U="webgl2";if(O=fn(U,E),O===null)throw fn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(E){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),et("WebGLRenderer: "+E.message),E}function Pe(){dt=new kv(O),dt.init(),ne=new A_(O,dt),ft=new Rv(O,dt,e,ne),re=new w_(O,dt),ft.reversedDepthBuffer&&h&&re.buffers.depth.setReversed(!0),L=O.createFramebuffer(),N=O.createFramebuffer(),B=O.createFramebuffer(),wt=new Gv(O),Ce=new h_,Ne=new E_(O,dt,re,Ce,ft,ne,wt),R=new Bv(T),w=new z0(O),ce=new Av(O,w),z=new zv(O,w,wt,ce),j=new Vv(O,z,w,ce,wt),I=new $v(O,ft,Ne),Z=new Cv(Ce),Q=new c_(T,R,dt,ft,ce,Z),ie=new D_(T,Ce),ae=new d_,Y=new x_(dt),xe=new Ev(T,R,re,j,g,o),se=new b_(T,j,ft),he=new I_(O,wt,ft,re),q=new Tv(O,dt,wt),ee=new Hv(O,dt,wt),wt.programs=Q.programs,T.capabilities=ft,T.extensions=dt,T.properties=Ce,T.renderLists=ae,T.shadowMap=se,T.state=re,T.info=wt}x!==an&&(P=new Xv(x,t.width,t.height,l,s,r));const te=new P_(T,O);this.xr=te,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const E=dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(E){E===void 0||E===me||(me=E,this.setSize(_e,Te,!1))},this.getSize=function(E){return E.set(_e,Te)},this.setSize=function(E,U,V=!0){if(te.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=E,Te=U,t.width=Math.floor(E*me),t.height=Math.floor(U*me),V===!0&&(t.style.width=E+"px",t.style.height=U+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(_e*me,Te*me).floor()},this.setDrawingBufferSize=function(E,U,V){_e=E,Te=U,me=V,t.width=Math.floor(E*V),t.height=Math.floor(U*V),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(x===an){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(de)},this.getViewport=function(E){return E.copy(Re)},this.setViewport=function(E,U,V,H){E.isVector4?Re.set(E.x,E.y,E.z,E.w):Re.set(E,U,V,H),re.viewport(de.copy(Re).multiplyScalar(dn()).round())},this.getScissor=function(E){return E.copy(tt)},this.setScissor=function(E,U,V,H){E.isVector4?tt.set(E.x,E.y,E.z,E.w):tt.set(E,U,V,H),re.scissor(ve.copy(tt).multiplyScalar(dn()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(E){re.setScissorTest(ht=E)},this.setOpaqueSort=function(E){Fe=E},this.setTransparentSort=function(E){_t=E},this.getClearColor=function(E){return E.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,V=!0){let H=0;if(E){let $=!1;if(X!==null){const oe=X.texture.format;$=m.has(oe)}if($){const oe=X.texture.type,Me=f.has(oe),le=xe.getClearColor(),ge=xe.getClearAlpha(),Ae=le.r,Le=le.g,qe=le.b;Me?(_[0]=Ae,_[1]=Le,_[2]=qe,_[3]=ge,O.clearBufferuiv(O.COLOR,0,_)):(y[0]=Ae,y[1]=Le,y[2]=qe,y[3]=ge,O.clearBufferiv(O.COLOR,0,y))}else H|=O.COLOR_BUFFER_BIT}U&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),P!==null&&P.dispose(),xe.dispose(),ae.dispose(),Y.dispose(),Ne.dispose(),Ce.dispose(),R.dispose(),j.dispose(),z.dispose(),ce.dispose(),he.dispose(),Q.dispose(),te.dispose(),te.removeEventListener("sessionstart",$l),te.removeEventListener("sessionend",Vl),bi.stop()};function Be(E){E.preventDefault(),hc("WebGLRenderer: Context Lost."),C=!0}function we(){hc("WebGLRenderer: Context Restored."),C=!1;const E=wt.autoReset,U=se.enabled,V=se.autoUpdate,H=se.needsUpdate,$=se.type;Pe(),wt.autoReset=E,se.enabled=U,se.autoUpdate=V,se.needsUpdate=H,se.type=$}function ue(E){et("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ge(E){const U=E.target;U.removeEventListener("dispose",Ge),Mt(U)}function Mt(E){_n(E),Ce.remove(E)}function _n(E){const U=Ce.get(E).programs;U!==void 0&&(U.forEach(function(V){Q.releaseProgram(V)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,V,H,$,oe){U===null&&(U=en);const Me=$.isMesh&&$.matrixWorld.determinantAffine()<0,le=Sd(E,U,V,H,$);re.setMaterial(H,Me);let ge=V.index,Ae=1;if(H.wireframe===!0){if(ge=z.getWireframeAttribute(V),ge===void 0)return;Ae=2}const Le=V.drawRange,qe=V.attributes.position;let be=Le.start*Ae,Ve=(Le.start+Le.count)*Ae;oe!==null&&(be=Math.max(be,oe.start*Ae),Ve=Math.min(Ve,(oe.start+oe.count)*Ae)),ge!==null?(be=Math.max(be,0),Ve=Math.min(Ve,ge.count)):qe!=null&&(be=Math.max(be,0),Ve=Math.min(Ve,qe.count));const gt=Ve-be;if(gt<0||gt===1/0)return;ce.setup($,H,le,V,ge);let lt,ot=q;if(ge!==null&&(lt=w.get(ge),ot=ee,ot.setIndex(lt)),$.isMesh)H.wireframe===!0?(re.setLineWidth(H.wireframeLinewidth*dn()),ot.setMode(O.LINES)):ot.setMode(O.TRIANGLES);else if($.isLine){let Ut=H.linewidth;Ut===void 0&&(Ut=1),re.setLineWidth(Ut*dn()),$.isLineSegments?ot.setMode(O.LINES):$.isLineLoop?ot.setMode(O.LINE_LOOP):ot.setMode(O.LINE_STRIP)}else $.isPoints?ot.setMode(O.POINTS):$.isSprite&&ot.setMode(O.TRIANGLES);if($.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))ot.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Ut=$._multiDrawStarts,ye=$._multiDrawCounts,Xt=$._multiDrawCount,Je=ge?w.get(ge).bytesPerElement:1,wi=Ce.get(H).currentProgram.getUniforms();for(let Ft=0;Ft<Xt;Ft++)wi.setValue(O,"_gl_DrawID",Ft),ot.render(Ut[Ft]/Je,ye[Ft])}else if($.isInstancedMesh)ot.renderInstances(be,gt,$.count);else if(V.isInstancedBufferGeometry){const Ut=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ye=Math.min(V.instanceCount,Ut);ot.renderInstances(be,gt,ye)}else ot.render(be,gt)};function Gl(E,U,V,H){D!==null&&E.isNodeMaterial&&D.setObject(H,E),mt===!0&&Z.setState(E,V,!1),E.transparent===!0&&E.side===bt&&E.forceSinglePass===!1?(E.side=$t,E.needsUpdate=!0,ys(E,U,H),E.side=Oi,E.needsUpdate=!0,ys(E,U,H),E.side=bt):ys(E,U,H)}this.compile=function(E,U,V=null){V===null&&(V=E),D!==null&&D.renderStart(E,U,V),M=Y.get(V),M.init(U),S.push(M),V.traverseVisible(function($){$.isLight&&$.layers.test(U.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),E!==V&&E.traverseVisible(function($){$.isLight&&$.layers.test(U.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),hn=this.localClippingEnabled,mt=Z.init(this.clippingPlanes,hn),mt===!0&&Z.setGlobalState(this.clippingPlanes,U),D!==null&&se.render(M.state.shadowsArray,V,U);const H=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const oe=$.material;if(oe)if(Array.isArray(oe))for(let Me=0;Me<oe.length;Me++){const le=oe[Me];Gl(le,V,U,$),H.add(le)}else Gl(oe,V,U,$),H.add(oe)}),M=S.pop(),D!==null&&D.renderEnd(),H},this.compileAsync=function(E,U,V=null){const H=this.compile(E,U,V);return new Promise($=>{function oe(){if(H.forEach(function(Me){const ge=Ce.get(Me).currentProgram;(ge===void 0||ge.isReady())&&H.delete(Me)}),H.size===0){$(E);return}setTimeout(oe,10)}dt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Ma=null;function Md(E){Ma&&Ma(E)}function $l(){bi.stop()}function Vl(){bi.start()}const bi=new gu;bi.setAnimationLoop(Md),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(E){Ma=E,te.setAnimationLoop(E),E===null?bi.stop():bi.start()},te.addEventListener("sessionstart",$l),te.addEventListener("sessionend",Vl),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(E,U);const V=te.enabled===!0&&te.isPresenting===!0,H=P!==null&&(X===null||V)&&P.begin(T,X);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(U),U=te.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,U,X),M=Y.get(E,S.length),M.init(U),M.state.textureUnits=Ne.getTextureUnits(),S.push(M),ut.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ct.setFromArrayCamera(U):Xe.setFromProjectionMatrix(ut,Rn,U.reversedDepth),hn=this.localClippingEnabled,mt=Z.init(this.clippingPlanes,hn),A=ae.get(E,v.length),A.init(),v.push(A),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){const Me=T.xr.getDepthSensingMesh();Me!==null&&ya(Me,U,-1/0,T.sortObjects)}ya(E,U,0,T.sortObjects),A.finish(),D!==null&&D.updateLights(M.state.lightsArray),T.sortObjects===!0&&A.sort(Fe,_t),un=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,un&&xe.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),mt===!0&&Z.beginShadows();const $=M.state.shadowsArray;if(se.render($,E,U),mt===!0&&Z.endShadows(),(H&&P.hasRenderPass())===!1){const Me=A.opaque,le=A.transmissive;if(M.setupLights(),U.isArrayCamera){const ge=U.cameras;if(le.length>0)for(let Ae=0,Le=ge.length;Ae<Le;Ae++){const qe=ge[Ae];Xl(Me,le,E,qe)}un&&xe.render(E);for(let Ae=0,Le=ge.length;Ae<Le;Ae++){const qe=ge[Ae];Wl(A,E,qe,qe.viewport)}}else le.length>0&&Xl(Me,le,E,U),un&&xe.render(E),Wl(A,E,U)}X!==null&&k===0&&(Ne.updateMultisampleRenderTarget(X),Ne.updateRenderTargetMipmap(X)),H&&P.end(T),E.isScene===!0&&E.onAfterRender(T,E,U),ce.resetDefaultState(),W=-1,J=null,S.pop(),S.length>0?(M=S[S.length-1],Ne.setTextureUnits(M.state.textureUnits),mt===!0&&Z.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,D!==null&&D.renderEnd()};function ya(E,U,V,H){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){const Me=U.isArrayCamera?Ct:Xe;if(!E.frustumCulled||E.intersectsFrustum(Me)){H&&Pt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ut);const le=j.update(E),ge=E.material;ge.visible&&A.push(E,le,ge,V,Pt.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){const Me=U.isArrayCamera?Ct:Xe;if(!E.frustumCulled||E.intersectsFrustum(Me)){const le=j.update(E),ge=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Pt.copy(E.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Pt.copy(le.boundingSphere.center)),Pt.applyMatrix4(E.matrixWorld).applyMatrix4(ut)),Array.isArray(ge)){const Ae=le.groups;for(let Le=0,qe=Ae.length;Le<qe;Le++){const be=Ae[Le],Ve=ge[be.materialIndex];Ve&&Ve.visible&&A.push(E,le,Ve,V,Pt.z,be,U)}}else ge.visible&&A.push(E,le,ge,V,Pt.z,null,U)}}}const oe=E.children;for(let Me=0,le=oe.length;Me<le;Me++)ya(oe[Me],U,V,H)}function Wl(E,U,V,H){const{opaque:$,transmissive:oe,transparent:Me}=E;M.setupLightsView(V),mt===!0&&Z.setGlobalState(T.clippingPlanes,V),H&&re.viewport(de.copy(H)),$.length>0&&ar($,U,V),oe.length>0&&ar(oe,U,V),Me.length>0&&ar(Me,U,V),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Xl(E,U,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){const be=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new Cn(1,1,{generateMipmaps:!0,type:be?Pn:an,minFilter:Mi,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const oe=M.state.transmissionRenderTarget[H.id],Me=H.viewport||de;oe.setSize(Me.z*T.transmissionResolutionScale,Me.w*T.transmissionResolutionScale);const le=T.getRenderTarget(),ge=T.getActiveCubeFace(),Ae=T.getActiveMipmapLevel();T.setRenderTarget(oe),T.getClearColor(K),pe=T.getClearAlpha(),pe<1&&T.setClearColor(16777215,.5),T.clear(),un&&xe.render(V);const Le=T.toneMapping;T.toneMapping=Bn;const qe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),mt===!0&&Z.setGlobalState(T.clippingPlanes,H),ar(E,V,H),Ne.updateMultisampleRenderTarget(oe),Ne.updateRenderTargetMipmap(oe),dt.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Ve=0,gt=U.length;Ve<gt;Ve++){const lt=U[Ve],{object:ot,geometry:Ut,material:ye,group:Xt}=lt;if(ye.side===bt&&ot.layers.test(H.layers)){const Je=ye.side;ye.side=$t,ye.needsUpdate=!0,ql(ot,V,H,Ut,ye,Xt),ye.side=Je,ye.needsUpdate=!0,be=!0}}be===!0&&(Ne.updateMultisampleRenderTarget(oe),Ne.updateRenderTargetMipmap(oe))}T.setRenderTarget(le,ge,Ae),T.setClearColor(K,pe),qe!==void 0&&(H.viewport=qe),T.toneMapping=Le}function ar(E,U,V){const H=U.isScene===!0?U.overrideMaterial:null;for(let $=0,oe=E.length;$<oe;$++){const Me=E[$],{object:le,geometry:ge,group:Ae}=Me;let Le=Me.material;Le.allowOverride===!0&&H!==null&&(Le=H),le.layers.test(V.layers)&&ql(le,U,V,ge,Le,Ae)}}function ql(E,U,V,H,$,oe){D!==null&&$.isNodeMaterial&&D.setObject(E,$),E.onBeforeRender(T,U,V,H,$,oe),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(T,U,V,H,E,oe),$.transparent===!0&&$.side===bt&&$.forceSinglePass===!1?($.side=$t,$.needsUpdate=!0,T.renderBufferDirect(V,U,H,$,E,oe),$.side=Oi,$.needsUpdate=!0,T.renderBufferDirect(V,U,H,$,E,oe),$.side=bt):T.renderBufferDirect(V,U,H,$,E,oe),E.onAfterRender(T,U,V,H,$,oe)}function Yl(E){let U=0;for(const V of E)V.texture!==null&&U++;return U}function ys(E,U,V){U.isScene!==!0&&(U=en);const H=Ce.get(E),$=M.state.lights,oe=M.state.shadowsArray,Me=$.state.version,le=Q.getParameters(E,$.state,oe,U,V,M.state.lightProbeGridArray),ge=Q.getProgramCacheKey(le);let Ae=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;const Le=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=R.get(E.envMap||H.environment,Le),H.envMapRotation=H.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Ae===void 0&&(E.addEventListener("dispose",Ge),Ae=new Map,H.programs=Ae,H.programVariants=new Map);let qe=Ae.get(ge);if(qe!==void 0){if(H.currentProgram===qe&&H.lightsStateVersion===Me)return Kl(E,le),qe}else le.uniforms=Q.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,V,le),E.onBeforeCompile(le,T),qe=Q.acquireProgram(le,ge),Ae.set(ge,qe),H.uniforms=le.uniforms;const be=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(be.clippingPlanes=Z.uniform),Kl(E,le),H.needsLights=wd(E),H.lightsStateVersion=Me,H.needsLights&&(be.ambientLightColor.value=$.state.ambient,be.sunLights.value=$.state.sun,be.sunLightShadows.value=$.state.sunShadow,be.directionalLights.value=$.state.directional,be.directionalLightShadows.value=$.state.directionalShadow,be.spotLights.value=$.state.spot,be.spotLightShadows.value=$.state.spotShadow,be.rectAreaLights.value=$.state.rectArea,be.ltc_1.value=$.state.rectAreaLTC1,be.ltc_2.value=$.state.rectAreaLTC2,be.pointLights.value=$.state.point,be.pointLightShadows.value=$.state.pointShadow,be.hemisphereLights.value=$.state.hemi,be.sunShadowMatrix.value=$.state.sunShadowMatrix,be.sunShadowCascade.value=$.state.sunShadowCascade,be.directionalShadowMatrix.value=$.state.directionalShadowMatrix,be.spotLightMatrix.value=$.state.spotLightMatrix,be.spotLightMap.value=$.state.spotLightMap,be.pointShadowMatrix.value=$.state.pointShadowMatrix),H.numLightProbeGrids=Yl(M.state.lightProbeGridArray),H.currentProgram=qe,H.uniformsList=null,qe}function yd(E,U,V,H,$){const oe=Ce.get(E),Me=oe.currentProgram.id+","+H+","+$;let le=oe.programVariants.get(Me);return le===void 0?(le=ys(E,U,V),oe.programVariants.set(Me,le)):(oe.currentProgram=le,oe.uniformsList=null,oe.outputColorSpace=H,oe.toneMapping=$),le}function Zl(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=qr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Kl(E,U){const V=Ce.get(E);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Sd(E,U,V,H,$){U.isScene!==!0&&(U=en),Ne.resetTextureUnits();const oe=U.fog,Me=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,le=X===null?T.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ke.workingColorSpace,ge=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ae=R.get(H.envMap||Me,ge),Le=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,qe=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),be=!!V.morphAttributes.position,Ve=!!V.morphAttributes.normal,gt=!!V.morphAttributes.color;let lt=Bn;H.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(lt=T.toneMapping);const ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ut=ot!==void 0?ot.length:0,ye=Ce.get(H),Xt=M.state.lights;if(mt===!0&&(hn===!0||E!==J)){const ct=E===J&&H.id===W;Z.setState(H,E,ct)}let Je=!1,wi=!1;H.version===ye.__version?ye.needsLights&&ye.lightsStateVersion!==Xt.state.version||$.isBatchedMesh&&ye.batching===!1||!$.isBatchedMesh&&ye.batching===!0||$.isBatchedMesh&&ye.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&ye.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&ye.instancing===!1||!$.isInstancedMesh&&ye.instancing===!0||$.isSkinnedMesh&&ye.skinning===!1||!$.isSkinnedMesh&&ye.skinning===!0||$.isInstancedMesh&&ye.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ye.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ye.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ye.instancingMorph===!1&&$.morphTexture!==null||ye.envMap!==Ae||H.fog===!0&&ye.fog!==oe||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==Z.numPlanes||ye.numIntersection!==Z.numIntersection)||ye.vertexAlphas!==Le||ye.vertexTangents!==qe||ye.morphTargets!==be||ye.morphNormals!==Ve||ye.morphColors!==gt||ye.morphTargetsCount!==Ut||ye.numLightProbeGrids!==Yl(M.state.lightProbeGridArray)?Je=!0:(ye.outputColorSpace!==le||ye.toneMapping!==lt)&&(wi=!0):(Je=!0,ye.__version=H.version);let Ft=ye.currentProgram;(Je===!0||wi===!0)&&(Ft=wi===!0?yd(H,U,$,le,lt):ys(H,U,$),D&&H.isNodeMaterial&&D.onUpdateProgram(H,Ft,ye));let or=!1,ai=!1,Ei=!1;const Qe=Ft.getUniforms(),Rt=ye.uniforms;if(re.useProgram(Ft.program)&&(or=!0,ai=!0,Ei=!0),H.id!==W&&(W=H.id,ai=!0),or||J!==E){re.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Qe.setValue(O,"projectionMatrix",E.projectionMatrix),Qe.setValue(O,"viewMatrix",E.matrixWorldInverse);const Et=Qe.map.cameraPosition;Et!==void 0&&Et.setValue(O,xn.setFromMatrixPosition(E.matrixWorld)),ft.logarithmicDepthBuffer&&Qe.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Qe.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,ai=!0,Ei=!0)}if(ye.needsLights&&(Xt.state.sunShadowMap.length>0&&Qe.setValue(O,"sunShadowMap",Xt.state.sunShadowMap,Ne),Xt.state.directionalShadowMap.length>0&&Qe.setValue(O,"directionalShadowMap",Xt.state.directionalShadowMap,Ne),Xt.state.spotShadowMap.length>0&&Qe.setValue(O,"spotShadowMap",Xt.state.spotShadowMap,Ne),Xt.state.pointShadowMap.length>0&&Qe.setValue(O,"pointShadowMap",Xt.state.pointShadowMap,Ne)),$.isSkinnedMesh){Qe.setOptional(O,$,"bindMatrix"),Qe.setOptional(O,$,"bindMatrixInverse");const ct=$.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),Qe.setValue(O,"boneTexture",ct.boneTexture,Ne))}$.isBatchedMesh&&(Qe.setOptional(O,$,"batchingTexture"),Qe.setValue(O,"batchingTexture",$._matricesTexture,Ne),Qe.setOptional(O,$,"batchingIdTexture"),Qe.setValue(O,"batchingIdTexture",$._indirectTexture,Ne),Qe.setOptional(O,$,"batchingColorTexture"),$._colorsTexture!==null&&Qe.setValue(O,"batchingColorTexture",$._colorsTexture,Ne));const Mn=V.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&I.update($,V,Ft),(ai||ye.receiveShadow!==$.receiveShadow)&&(ye.receiveShadow=$.receiveShadow,Qe.setValue(O,"receiveShadow",$.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(Rt.envMapIntensity.value=U.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=U_()),ai){if(Qe.setValue(O,"toneMappingExposure",T.toneMappingExposure),ye.needsLights&&bd(Rt,Ei),oe&&H.fog===!0&&ie.refreshFogUniforms(Rt,oe),ie.refreshMaterialUniforms(Rt,H,me,Te,M.state.transmissionRenderTarget[E.id]),ye.needsLights&&ye.numLightProbeGrids>0){const ct=b;let Et=0;for(const Ln of M.state.lightProbeGridArray)Ln.texture!==null&&(ct.textures[Et]=Ln.texture,ct.min[Et]=Ln.boundingBox.min,ct.max[Et]=Ln.boundingBox.max,ct.resolution[Et]=Ln.resolution,ct.intensity[Et]=Ln.intensity,Et++);for(const Ln in ct)ct[Ln].length=Et;Rt.probesSH.value=ct.textures,Rt.probesMin.value=ct.min,Rt.probesMax.value=ct.max,Rt.probesResolution.value=ct.resolution,Rt.probesIntensity.value=ct.intensity}qr.upload(O,Zl(ye),Rt,Ne)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(qr.upload(O,Zl(ye),Rt,Ne),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Qe.setValue(O,"center",$.center),Qe.setValue(O,"modelViewMatrix",$.modelViewMatrix),Qe.setValue(O,"normalMatrix",$.normalMatrix),Qe.setValue(O,"modelMatrix",$.matrixWorld),H.uniformsGroups!==void 0){const ct=H.uniformsGroups;for(let Et=0,Ln=ct.length;Et<Ln;Et++){const Jl=ct[Et];he.update(Jl,Ft),he.bind(Jl,Ft)}}return Ft}function bd(E,U){E.ambientLightColor.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function wd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(E,U,V){const H=Ce.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ce.get(E.texture).__webglTexture=U,Ce.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){const V=Ce.get(E);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,V=0){X=E,G=U,k=V;let H=null,$=!1,oe=!1;if(E){const le=Ce.get(E);if(le.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(O.FRAMEBUFFER,le.__webglFramebuffer),de.copy(E.viewport),ve.copy(E.scissor),He=E.scissorTest,re.viewport(de),re.scissor(ve),re.setScissorTest(He),W=-1;return}else if(le.__webglFramebuffer===void 0)Ne.setupRenderTarget(E);else if(le.__hasExternalTextures)Ne.rebindTextures(E,Ce.get(E.texture).__webglTexture,Ce.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Le=E.depthTexture;if(le.__boundDepthTexture!==Le){if(Le!==null&&Ce.has(Le)&&(E.width!==Le.image.width||E.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(E)}}const ge=E.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(oe=!0);const Ae=Ce.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ae[U])?H=Ae[U][V]:H=Ae[U],$=!0):E.samples>0&&Ne.useMultisampledRTT(E)===!1?H=Ce.get(E).__webglMultisampledFramebuffer:Array.isArray(Ae)?H=Ae[V]:H=Ae,de.copy(E.viewport),ve.copy(E.scissor),He=E.scissorTest}else de.copy(Re).multiplyScalar(me).round(),ve.copy(tt).multiplyScalar(me).round(),He=ht;if(V!==0&&(H=L),re.bindFramebuffer(O.FRAMEBUFFER,H)&&re.drawBuffers(E,H),re.viewport(de),re.scissor(ve),re.setScissorTest(He),$){const le=Ce.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,le.__webglTexture,V)}else if(oe){const le=U;for(let ge=0;ge<E.textures.length;ge++){const Ae=Ce.get(E.textures[ge]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ge,Ae.__webglTexture,V,le)}}else if(E!==null&&V!==0){const le=Ce.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,le.__webglTexture,V)}W=-1};function Ql(E){const U=Ce.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=ft.textureFormatReadable(E.format),U.__typeReadable=ft.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,V,H,$,oe,Me,le=0){if(!(E&&E.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ce.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(ge=ge[Me]),Array.isArray(ge)&&(ge=ge[0]),ge){const Ae=re.getBoundFramebuffer(O.READ_FRAMEBUFFER);re.bindFramebuffer(O.READ_FRAMEBUFFER,ge);try{const Le=E.textures[le],qe=Le.format,be=Le.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+le);const Ve=Ql(Le);if(Ve.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-H&&V>=0&&V<=E.height-$&&O.readPixels(U,V,H,$,ne.convert(qe),ne.convert(be),oe)}finally{re.bindFramebuffer(O.READ_FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(E,U,V,H,$,oe,Me,le=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ce.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(ge=ge[Me]),Array.isArray(ge)&&(ge=ge[0]),ge)if(U>=0&&U<=E.width-H&&V>=0&&V<=E.height-$){const Ae=re.getBoundFramebuffer(O.READ_FRAMEBUFFER);re.bindFramebuffer(O.READ_FRAMEBUFFER,ge);const Le=E.textures[le],qe=Le.format,be=Le.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+le);const Ve=Ql(Le);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const gt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,gt),O.bufferData(O.PIXEL_PACK_BUFFER,oe.byteLength,O.STREAM_READ),O.readPixels(U,V,H,$,ne.convert(qe),ne.convert(be),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(O.READ_FRAMEBUFFER,Ae);const lt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await qm(O,lt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,gt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,oe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(gt),O.deleteSync(lt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,V=0){const H=Math.pow(2,-V),$=Math.floor(E.image.width*H),oe=Math.floor(E.image.height*H),Me=U!==null?U.x:0,le=U!==null?U.y:0;Ne.setTexture2D(E,0),re.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,Me,le,$,oe),re.unbindTexture()},this.copyTextureToTexture=function(E,U,V=null,H=null,$=0,oe=0){let Me,le,ge,Ae,Le,qe,be,Ve,gt;const lt=E.isCompressedTexture?E.mipmaps[oe]:E.image;if(V!==null)Me=V.max.x-V.min.x,le=V.max.y-V.min.y,ge=V.isBox3?V.max.z-V.min.z:1,Ae=V.min.x,Le=V.min.y,qe=V.isBox3?V.min.z:0;else{const Qe=Math.pow(2,-$);Me=Math.floor(E.width*Qe),le=Math.floor(E.height*Qe),E.isDataArrayTexture?ge=lt.depth:E.isData3DTexture?ge=Math.floor(lt.depth*Qe):ge=1,Ae=0,Le=0,qe=0}H!==null?(be=H.x,Ve=H.y,gt=H.z):(be=0,Ve=0,gt=0);const ot=ne.convert(U.format),Ut=ne.convert(U.type);let ye;U.isData3DTexture?(Ne.setTexture3D(U,0),ye=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ne.setTexture2DArray(U,0),ye=O.TEXTURE_2D_ARRAY):(Ne.setTexture2D(U,0),ye=O.TEXTURE_2D),re.activeTexture(O.TEXTURE0),re.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),re.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),re.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const Xt=re.getParameter(O.UNPACK_ROW_LENGTH),Je=re.getParameter(O.UNPACK_IMAGE_HEIGHT),wi=re.getParameter(O.UNPACK_SKIP_PIXELS),Ft=re.getParameter(O.UNPACK_SKIP_ROWS),or=re.getParameter(O.UNPACK_SKIP_IMAGES);re.pixelStorei(O.UNPACK_ROW_LENGTH,lt.width),re.pixelStorei(O.UNPACK_IMAGE_HEIGHT,lt.height),re.pixelStorei(O.UNPACK_SKIP_PIXELS,Ae),re.pixelStorei(O.UNPACK_SKIP_ROWS,Le),re.pixelStorei(O.UNPACK_SKIP_IMAGES,qe);const ai=E.isDataArrayTexture||E.isData3DTexture,Ei=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){const Qe=Ce.get(E),Rt=Ce.get(U),Mn=Ce.get(Qe.__renderTarget),ct=Ce.get(Rt.__renderTarget);re.bindFramebuffer(O.READ_FRAMEBUFFER,Mn.__webglFramebuffer),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let Et=0;Et<ge;Et++)ai&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ce.get(E).__webglTexture,$,qe+Et),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ce.get(U).__webglTexture,oe,gt+Et)),O.blitFramebuffer(Ae,Le,Ae+Me,Le+le,be,Ve,be+Me,Ve+le,O.DEPTH_BUFFER_BIT,O.NEAREST);re.bindFramebuffer(O.READ_FRAMEBUFFER,null),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||Ce.has(E)){const Qe=Ce.get(E),Rt=Ce.get(U);re.bindFramebuffer(O.READ_FRAMEBUFFER,N),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let Mn=0;Mn<ge;Mn++)ai?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qe.__webglTexture,$,qe+Mn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Qe.__webglTexture,$),Ei?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rt.__webglTexture,oe,gt+Mn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rt.__webglTexture,oe),$!==0?O.blitFramebuffer(Ae,Le,Ae+Me,Le+le,be,Ve,be+Me,Ve+le,O.COLOR_BUFFER_BIT,O.NEAREST):Ei?O.copyTexSubImage3D(ye,oe,be,Ve,gt+Mn,Ae,Le,Me,le):O.copyTexSubImage2D(ye,oe,be,Ve,Ae,Le,Me,le);re.bindFramebuffer(O.READ_FRAMEBUFFER,null),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ei?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(ye,oe,be,Ve,gt,Me,le,ge,ot,Ut,lt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(ye,oe,be,Ve,gt,lt.width,lt.height,ge,ot,lt.data):O.texSubImage3D(ye,oe,be,Ve,gt,Me,le,ge,ot,Ut,lt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,oe,be,Ve,Me,le,ot,Ut,lt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,oe,be,Ve,lt.width,lt.height,ot,lt.data):O.texSubImage2D(O.TEXTURE_2D,oe,be,Ve,Me,le,ot,Ut,lt);re.pixelStorei(O.UNPACK_ROW_LENGTH,Xt),re.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Je),re.pixelStorei(O.UNPACK_SKIP_PIXELS,wi),re.pixelStorei(O.UNPACK_SKIP_ROWS,Ft),re.pixelStorei(O.UNPACK_SKIP_IMAGES,or),oe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(ye),re.unbindTexture()},this.initRenderTarget=function(E){Ce.get(E).__webglFramebuffer===void 0&&Ne.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ne.setTextureCube(E,0):E.isData3DTexture?Ne.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ne.setTexture2DArray(E,0):Ne.setTexture2D(E,0),re.unbindTexture()},this.resetState=function(){G=0,k=0,X=null,re.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}function ii(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Ur=(n,e,t)=>{let i=Math.imul(n,374761393)^Math.imul(e,668265263)^Math.imul(t,1274126177);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},oh=n=>n*n*n*(n*(n*6-15)+10);function Bs(n,e,t=1,i=0){const s=Math.floor(n),r=Math.floor(e),a=oh(n-s),l=oh(e-r),o=i?p=>(p%i+i)%i:p=>p,c=Ur(o(s),o(r),t),u=Ur(o(s+1),o(r),t),d=Ur(o(s),o(r+1),t),h=Ur(o(s+1),o(r+1),t);return c+(u-c)*a+(d-c)*l+(c-u-d+h)*a*l}function lh(n,e,t=4,i=1,s=0){let r=.5,a=0,l=0;for(let o=0;o<t;o++)a+=r*Bs(n,e,i+o*17,s),l+=r,r*=.5,n*=2,e*=2,s*=2;return a/l}const ze=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),gn=(n,e,t)=>{const i=ze((t-n)/(e-n));return i*i*(3-2*i)},Ze=(n,e,t)=>n+(e-n)*t,Ru=[31,17],Cu=[6,7],Pu=[.4,.18],O_=6,no=[-.58,-.5,.46],B_=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){const[a,l]=n[s],[o,c]=n[r];l>t!=c>t&&e<(o-a)*(t-l)/(c-l)+a&&(i=!i)}return i},ch=(n,e,t,i,s)=>{i=ze(i,0,e-1.001),s=ze(s,0,t-1.001);const r=i|0,a=s|0,l=i-r,o=s-a,c=a*e+r;return Ze(Ze(n[c],n[c+1],l),Ze(n[c+e],n[c+e+1],l),o)},k_=n=>(e,t)=>{const i=n.detail,s=(e-i.x0)*i.k-.5,r=(t-i.y0)*i.k-.5,a=Math.min(s,r,i.n-1-s,i.n-1-r)/i.k,l=ch(n.HT,n.W,n.L,e-n.B.x0-.5,t-n.B.y0-.5);return a<=0?l:Ze(l,ch(i.DH,i.n,i.n,s,r),gn(0,3,a))},z_=(n,e,t)=>{let i=1;for(;i<n.length-1&&e[i]<t;)i++;const s=(t-e[i-1])/(e[i]-e[i-1]);return[Ze(n[i-1][0],n[i][0],s),Ze(n[i-1][1],n[i][1],s)]};function H_(n,e){const t=(i,s)=>ze(Math.floor(s-n.B.y0),0,n.L-1)*n.W+ze(Math.floor(i-n.B.x0),0,n.W-1);return{...n,H:e,hAt:k_(n),at:i=>z_(n.ext,n.len,i),sd:(i,s)=>{const r=t(i,s)*4;return{fair:n.A[r],green:n.A[r+1],bunk:n.A[r+2],water:n.A[r+3],s:n.K[r],lat:n.K[r+1],can:n.K[r+2],tee:n.K[r+3]}},level:(i,s)=>n.LV[t(i,s)]}}const hh=n=>new Ie(n),gi=(n,e,t)=>new F(n,e,-t),Di=gi(no[0],no[2],no[1]).normalize(),Dt={uSun:{value:Di},uSunCol:{value:new Ie(1,.83,.57).multiplyScalar(4.5)},uSky:{value:new Ie(.42,.6,1).multiplyScalar(.78)},uGnd:{value:new Ie(.23,.27,.12).multiplyScalar(.9)},uHazeCool:{value:hh("#b4cbdb")},uHazeWarm:{value:hh("#f1dcb6")},uHazeD:{value:8e-4},uHazeOn:{value:1},uMist:{value:0},uTime:{value:0},uClr:{value:new it(0,0,0,0)},uWind:{value:.3}},Ii=`
uniform vec3 uSun,uSunCol,uSky,uGnd,uHazeCool,uHazeWarm;uniform float uHazeD,uHazeOn,uTime,uWind,uMist;
vec3 haze(vec3 c,vec3 w){vec3 d=w-cameraPosition;float L=length(d);vec3 v=d/L;
 float f=1.-exp(-pow(L*uHazeD,1.4));float s=pow(max(dot(v,uSun)*.5+.5,0.),5.);
 c=mix(c,mix(uHazeCool,uHazeWarm,s*.7)*.80,f*uHazeOn);
 if(uMist>0.)c=mix(c,vec3(.62,.75,.74)*(1.+.5*s),uMist*uHazeOn*(1.-exp(-pow(L*.0082,2.6)))*mix(.50,.04,smoothstep(-2.,21.,w.y-cameraPosition.y)));
 return c;}
vec3 skyCol(vec3 v){float y=max(v.y,0.);
 vec3 c=mix(vec3(.50,.74,1.02),vec3(.07,.25,.80),pow(smoothstep(0.,.62,y),.55))*1.18;
 float s=max(dot(v,uSun),0.);c+=vec3(1.,.86,.62)*(pow(s,8.)*.16+pow(s,220.)*2.);return c;}
`,Ni=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function G_(){const n=ke,e=n.shadowmap_pars_fragment,t=e.indexOf("float phi = interleavedGradientNoise"),i=e.indexOf(") * 0.2;",t);t>0&&i>t&&(n.shadowmap_pars_fragment=`${e.slice(0,t)}shadow = 0.0; for (int sy = -1; sy <= 1; sy ++) for (int sx = -1; sx <= 1; sx ++) { vec2 so = vec2(float(sx), float(sy)); shadow += texture(shadowMap, vec3(shadowCoord.xy + so * radius * 0.62, shadowCoord.z)) * (2.0 - abs(so.x)) * (2.0 - abs(so.y)) / 16.0; }${e.slice(i+8)}`);const s="vec3 CustomToneMapping( vec3 color ) { return color; }";n.tonemapping_pars_fragment=n.tonemapping_pars_fragment.replace(s,"vec3 CustomToneMapping( vec3 color ) { color=AgXToneMapping(color);color=pow(max(color,vec3(0.)),vec3(1.20))*1.22;float l=dot(color,vec3(.2126,.7152,.0722));return clamp(mix(vec3(l),color,1.10),0.,1.); }")}const Ll=(n,e)=>(n.minFilter=Mi,n.magFilter=It,n.generateMipmaps=!0,n.anisotropy=e,n.needsUpdate=!0,n);function $_(){const e=new Uint8Array(1048576);for(let i=0;i<512;i++)for(let s=0;s<512;s++){const r=s/512,a=i/512,l=(i*512+s)*4,o=Bs(r*32,a*32,40,32);e[l]=255*ze(.5+(.65*Bs(r*128+o*2,a*64,41,64)+.35*Bs(r*256,a*128,42,128)-.5)*1.25),e[l+1]=255*ze(.5+(lh(r*16,a*16,4,43,16)-.5)*1.7),e[l+2]=255*ze(.5+(lh(r*5,a*5,4,44,5)-.5)*1.9),e[l+3]=255*Bs(r*256,a*256,45,256)}const t=new xs(e,512,512);return t.wrapS=t.wrapT=qs,Ll(t,8)}const Lu=n=>{const e=document.createElement("canvas");return e.width=e.height=n,[e,e.getContext("2d",{willReadFrequently:!0})]};function V_(n){const[,e]=Lu(n),t=ii(12),i=n/1024;e.fillStyle="rgb(52,128,20)",e.fillRect(0,0,n,n),e.lineCap="round";const s=15e3;for(let o=0;o<s;o++){const c=o/s,u=t()*n,d=t()*n,h=(t()-.5)*2.5-1.57+(t()<.12?2:0),p=(13+t()*25)*i,g=(t()-.5)*.9,x=60+c*105+(t()-.5)*80;e.lineWidth=(1.5+t()*1.7)*i,e.strokeStyle=`rgb(${x|0},${t()*255|0},${c*255|0})`;for(const m of[0,u<45*i?n:u>n-45*i?-n:NaN])for(const f of[0,d<45*i?n:d>n-45*i?-n:NaN]){if(Number.isNaN(m)||Number.isNaN(f))continue;const _=u+m,y=d+f;e.beginPath(),e.moveTo(_,y),e.quadraticCurveTo(_+Math.cos(h)*p*.55,y+Math.sin(h)*p*.55,_+Math.cos(h+g)*p,y+Math.sin(h+g)*p),e.stroke()}}const r=new Uint8Array(e.getImageData(0,0,n,n).data.buffer.slice(0));let a=0;for(let o=0;o<r.length;o+=4)a+=r[o];a/=r.length/4;for(let o=0;o<r.length;o+=4)r[o]=ze(r[o]/a*127.5,0,255);const l=new xs(r,n,n);return l.wrapS=l.wrapT=qs,Ll(l,16)}function W_(){const[,t]=Lu(1024),i=ii(5),s=(u,d,h)=>{t.save(),t.beginPath(),t.rect(u*512,d*512,512,512),t.clip(),t.translate(u*512+512/2,d*512+512/2),h(),t.restore()};s(0,0,()=>{const u=[];t.strokeStyle="#4b3a28",t.lineCap="round";for(let d=0;d<9;d++){const h=d/9*6.283+i()*.5,p=110+i()*100,g=Math.cos(h)*p*.5,x=Math.sin(h)*p*.5;t.lineWidth=4,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(g+8,x-8,Math.cos(h)*p,Math.sin(h)*p),t.stroke(),u.push([Math.cos(h)*p,Math.sin(h)*p,h],[g,x,h+.6])}for(let d=0;d<6;d++)u.push([(i()-.5)*70,(i()-.5)*70,i()*6]);u.forEach(([d,h,p],g)=>{for(let x=0;x<46;x++){const m=p+(i()+i()+i()-1.5)*2.5,f=34+i()*34,_=x/46,y=11+_*15+i()*12,b=74+i()*26+g%3*4;t.strokeStyle=`hsl(${b} ${34+i()*18}% ${y}%)`,t.lineWidth=1.1+i()*1.1,t.beginPath(),t.moveTo(d,h),t.quadraticCurveTo(d+Math.cos(m)*f*.6,h+Math.sin(m)*f*.6,d+Math.cos(m+.14)*f,h+Math.sin(m+.14)*f+3),t.stroke()}})});const r=(u,d,h,p)=>{for(let g=0;g<d;g++){const x=i()*6.283,m=Math.sqrt(i())*p*(.8+.2*Math.sin(x*5+1)),f=h*(.6+i()*.8);t.save(),t.translate(Math.cos(x)*m,Math.sin(x)*m),t.rotate(i()*6.283),t.fillStyle=u(g/d),t.beginPath(),t.ellipse(0,0,f,f*.46,0,0,6.283),t.fill(),t.restore()}};s(1,0,()=>r(u=>`hsl(${78+i()*28} ${32+i()*16}% ${9+u*17+i()*8}%)`,1500,8.5,232)),s(0,1,()=>{r(()=>`hsl(${88+i()*20} 36% ${10+i()*13}%)`,950,9,215);for(let u=0;u<330;u++){const d=i()*6.283,h=Math.sqrt(i())*212,p=Math.cos(d)*h,g=Math.sin(d)*h,x=52+i()*44,m=.7+i()*.6;for(let f=0;f<5;f++)t.fillStyle=`hsl(0 0% ${x-f*3}%)`,t.beginPath(),t.ellipse(p+Math.cos(f*1.257)*5.4*m,g+Math.sin(f*1.257)*5.4*m,6.4*m,4.6*m,f*1.257,0,6.283),t.fill();t.fillStyle="hsl(0 0% 34%)",t.beginPath(),t.arc(p,g,1.8,0,7),t.fill()}}),s(1,1,()=>{t.fillStyle="#6b5644",t.fillRect(-512/2,-512/2,512,512);for(let u=0;u<1700;u++){const d=(i()-.5)*512,h=(i()-.5)*512,p=12+i()*34;t.fillStyle=`hsl(${16+i()*14} ${16+i()*18}% ${13+i()*36}%)`,t.beginPath(),t.ellipse(d,h,2.5+i()*6,p*.5,0,0,6.283),t.fill()}});const a=t.getImageData(0,0,1024,1024),l=a.data,o=[[46,60,24],[58,80,32],[140,140,140],[107,86,68]];for(let u=0;u<1024;u++)for(let d=0;d<1024;d++){const h=(u*1024+d)*4,p=(d>=512?1:0)+(u>=512?2:0);l[h+3]<24&&(l[h]=o[p][0],l[h+1]=o[p][1],l[h+2]=o[p][2],l[h+3]=0)}const c=new xs(new Uint8Array(l.buffer.slice(0)),1024,1024);return c.colorSpace=rn,Ll(c,4)}const Du=84,X_=n=>n<25?13:n<125?36:43,ra=(n,e)=>n[0].y+(n[n.length-1].y-n[0].y)*e/Math.max(1,n.length-1),ga=n=>n.total>0&&n.carry>0&&n.total-n.carry>n.total*.25,q_=(n,[e,t])=>{let i=0,s=1/0;return n.forEach((r,a)=>{const l=Math.hypot(r.x-e,-r.z-t);l<s&&(s=l,i=a)}),i};function Y_(n,e,t,i,s,r){const a=new F;let l=0,o=60;for(let c=0;c<18;c++){const u=(l+o)/2;a.set(e,t+u,i).project(n),(1-a.y)/2*s>r?l=u:o=u}return l}function Z_(n,e,t,i,s,r=Du){let a=1,l=0;for(const o of e){const c=o.pts.length;if(c<3)continue;const u=o.pts.map((h,p)=>h.y-ra(o.pts,p)),d=Math.max(1,...u);for(let h=1;h<16;h++){const p=Math.round((c-1)*h/16),g=o.pts[p];u[p]>d*.05&&(a=Math.min(a,Y_(n,g.x,ra(o.pts,p),g.z,t,r)/(X_(o.carry)*u[p]/d)))}l=Math.max(l,K_(o.pts,i,s))}return Math.min(1,Math.max(.08,a,l))}function K_(n,e,t){let i=0;return n.forEach((s,r)=>{const a=t(s.x,-s.z),l=ra(n,r),o=e(s.x,-s.z)+a+1;a&&s.y>o&&s.y-l>2&&(i=Math.max(i,(o-l)/(s.y-l)))}),i}function Q_(n,e,t){return n.map((i,s)=>{const r=ra(n,s),a=r+(i.y-r)*e;return i.clone().setY(s&&s<n.length-1?Math.max(a,Math.min(i.y,t(i.x,-i.z)+.15)):i.y)})}function J_(n,e,t,i,s){let r=0,a=0,l=i,o=null;for(const c of e){const u=c.clone().project(n);if(u.z>=1){r+=8,o=null;continue}const d={x:(u.x+1)/2*t,y:(1-u.y)/2*i};if(l=Math.min(l,d.y),o){const h=Math.hypot(d.x-o.x,d.y-o.y);r+=h,d.x>=0&&d.x<=t&&d.y>=0&&d.y<=s&&(a+=h)}o=d}return{inside:r?a/r:1,peak:l}}function Iu(n,e,t){if(!e.length)return[];const i=n.hAt,s=e[0],r=e[e.length-1],a=i(s[0],s[1])-t(s[0],s[1]),l=i(r[0],r[1])-t(r[0],r[1]),o=e.map((d,h)=>gi(d[0],Math.max(d[2]+Ze(a,l,h/Math.max(1,e.length-1)),Math.min(i(d[0],d[1]),d[2]+3))+.04,d[1]));if(o.length>60)return o;const c=[o[0]],u=d=>d>0&&d<o.length-1&&o[d].y<=o[d-1].y&&o[d].y<=o[d+1].y;for(let d=1;d<o.length;d++){const h=o[d-1],p=o[d],g=d<2||u(d-1)?h.clone().multiplyScalar(2).sub(p):o[d-2],x=d>o.length-2||u(d)?p.clone().multiplyScalar(2).sub(h):o[d+1],m=new b0([g,h,p,x]);for(let f=1;f<=4;f++)c.push(m.getPoint((1+f/4)/3))}return c}const va=Math.PI/180,zi=(n,e)=>Math.atan2(e[0]-n[0],e[1]-n[1]),$s=n=>Math.atan2(Math.sin(n),Math.cos(n)),Nu=(n,e,t)=>.5-.5*(Math.tan(n)/Math.tan(e*va/2))-t;function Dl(n,e,t,i,s,r,a=0){const l=r==="tee",o=Math.max(0,a-8),c=r==="trees",u=(l?13:c?15:i>60?12.5:Ze(8,11,gn(12,60,i)))+o,d=1-gn(640,800,s.h),h=(l?2.9:c?5.6:i>60?2.7:2.5)*(1-.18*d)+o*.16,p=(l?46:i>60?37:41)+(l?2:5)*d+Math.min(8,a)+ze((a-55)/3,0,9),g=n.course.hAt(...e),x=e[0]-Math.sin(t)*u+Math.cos(t)*(l?.45:.9),m=e[1]-Math.cos(t)*u-Math.sin(t)*(l?.45:.9),f=new F(x,Math.max(g+h,n.course.hAt(x,m)+1.5),-m),_=Math.atan2(g-f.y,u),y=-3.5*va,b=(s.h-s.panel-30)/s.h;return{eye:f,yaw:t,pitch:y,fov:p,lift:ze(Nu(_-y,p,b),-.35,.35)}}const j_=.34,Uu=(n,e)=>n*3<4||Math.abs(e)<=.4?0:-Math.sign(e)*n*Math.min(.06,.01*Math.abs(e));function Fu(n,e,t,i){const s=Math.hypot(t[0]-e[0],t[1]-e[1]),r=zi(e,t),a=5.2+s*.3,l=52,o=(i.h-i.panel-34)/i.h,c=a*2*Math.tan(l*va/2)*(o-j_)*.97,u=n.course.hAt(...e),d=e[0]-Math.sin(r)*a,h=e[1]-Math.cos(r)*a,p=new F(d,Math.max(u+c,n.course.hAt(d,h)+1.6),-h),g=Math.atan2(u-p.y,a),x=g*.55;return{eye:p,yaw:r,pitch:x,fov:l,lift:ze(Nu(g-x,l,o),-.35,.35)}}function aa(n,e,t,i=.5){const s=e.x-n.x,r=-(e.z-n.z),a=Math.hypot(s,r)||.01;return{eye:n,yaw:Math.atan2(s,r),pitch:Math.atan2(e.y-n.y,a),fov:t,lift:.5-i}}function io(n,e,t){return{eye:n.eye.clone().lerp(e.eye,t),yaw:n.yaw+$s(e.yaw-n.yaw)*t,pitch:Ze(n.pitch,e.pitch,t),fov:Ze(n.fov,e.fov,t),lift:Ze(n.lift,e.lift,t)}}function Ou(n,e,t){const i=Cu[n.kind]*n.scale*n.wide,s=Ru[n.kind]*n.scale,r=n.h+s*Pu[n.kind],a=n.h+s,l=e.x,o=-e.z,c=t.x-l,u=-t.z-o,d=c*c+u*u||1;if(Math.hypot(n.x-l,n.y-o)<i+1&&e.y>r-1&&e.y<a+1)return!0;for(let h=0,p=((n.x-l)*c+(n.y-o)*u)/d;h<5;h++){const g=ze(p+(h-2)*i*.4/Math.sqrt(d),0,1),x=Ze(e.y,t.y,g);if(Math.hypot(n.x-l-c*g,n.y-o-u*g)<i*.9&&x>r&&x<a)return!0}return!1}function sl(n,e,t){let i=0;const s=Math.atan2(t.x-e.x,e.z-t.z);for(const r of n.trees){const a=r.x-e.x,l=r.y+e.z,o=Math.hypot(a,l);if(o>45)continue;const c=Cu[r.kind]*r.scale*r.wide,u=r.h+Ru[r.kind]*r.scale*Pu[r.kind];Ou(r,e,t)?i+=o<c+1?4:2:o<c+14&&Math.abs($s(Math.atan2(a,l)-s))<.5&&e.y>u-4&&(i+=1.2*(1-(o-c)/14))}return i}function eM(n,e,t,i,s){const r=Math.hypot(e[0]-t[0],e[1]-t[1]),a=Math.hypot(i[0]-e[0],i[1]-e[1]),l=a>3&&a<r*1.4?zi(e,i):zi(t,e),o=ze(r*.16,7,24),c=ze(r*.055,3,11),u=n.course.hAt(...e),d=new F(e[0],u,-e[1]);let h=d,p=1/0;for(const g of[1,.72,.5])for(const x of[1,.6,1.5])for(const m of[0,.3,-.3,.6,-.6,1,-1]){const f=e[0]-Math.sin(l+m)*o*g,_=e[1]-Math.cos(l+m)*o*g,y=new F(f,Math.max(u,n.course.hAt(f,_))+Math.max(2.4,c*x),-_),b=Math.abs(m)*.9+(1-g)*1.2+Math.abs(x-1)*.8;if(b>=p)continue;const A=b+sl(n.course,y,d);A<p&&(p=A,h=y)}if(p>=2)for(const g of[.35,.5,.8,1.2])for(const x of[.4,.8,2,3])for(let m=0;m<16;m++){const f=((m>>1)+.5)*.39*(m%2?-1:1),_=e[0]-Math.sin(l+f)*o*g,y=e[1]-Math.cos(l+f)*o*g,b=new F(_,Math.max(u,n.course.hAt(_,y))+Math.max(2.2,c*x),-y),A=Math.abs(f)*.5+Math.abs(1-g)+Math.abs(x-1)*.4;if(A>=p)continue;const M=A+sl(n.course,b,d);M<p&&(p=M,h=b)}return aa(h,d,42,ze((s.h-s.panel)/s.h-.16,.3,.62))}function tM(n,e,t){const i=n.H.green.c,s=[...n.pts.map(r=>[r[0],r[1],20]),[i[0],i[1],24],...n.H.fairway.map(r=>[r[0],r[1],r[2]+6]),...n.H.bunkers.map(r=>[r[0],r[1],Math.max(r[2],r[3])+3]),[0,0,14]];return Bu(s,Math.atan2(i[0],i[1]),e,t)}const nM=(n,e,t,i,s,r)=>Bu([[e[0],e[1],8],[n.H.green.c[0],n.H.green.c[1],Math.max(n.H.green.a,n.H.green.b)+5],...i.map(a=>[a[0],a[1],6])],zi(e,t),s,r);function Bu(n,e,t,i){const s=Math.cos(e),r=Math.sin(e),a=[],l=[];for(const[x,m,f]of n){const _=x*s-m*r,y=x*r+m*s;a.push(_-f,_+f),l.push(y-f,y+f)}const o=Math.min(...a),c=Math.max(...a),u=Math.min(...l),d=Math.max(...l),h=Math.max((d-u)/(1-i.top-i.bottom),(c-o)/(1-2*i.side)/t),p=(o+c)/2,g=u+h*(.5-i.bottom)+(h*(1-i.top-i.bottom)-(d-u))*-.5;return{cx:p*s+g*r,cy:-p*r+g*s,rot:e,span:h}}const ku=(n,e,t,i)=>{const s=t-n.cx,r=i-n.cy,a=Math.cos(n.rot),l=Math.sin(n.rot);return[.5+(s*a-r*l)/(n.span*e),.5-(s*l+r*a)/n.span]};function ds(n,e,t,i){n.position.copy(e.eye),n.rotation.order="YXZ",n.rotation.set(e.pitch,-e.yaw,0),n.fov=e.fov,n.aspect=t/i,n.clearViewOffset(),e.lift&&n.setViewOffset(t,i,0,e.lift*i,t,i),n.updateProjectionMatrix(),n.updateMatrixWorld()}function iM(n,e,t,i){const s=Math.ceil(n.distanceTo(e)/2.5),r=new F;for(let a=3;a<s-1;a++){r.lerpVectors(n,e,a/s);const l=t(r.x,-r.z),o=i(r.x,-r.z);if(r.y<l-.1||o&&r.y<l+o*.95)return!0}return!1}function sM(n,e,t,i){const s=e.clone();for(let r=0;r<40&&iM(n,s,t,i);r++)s.y+=1.5;return s}function rl(n,e,t,i,s,r){const a=(h,p)=>{const g=n(h).eye;return Math.atan2(p[0]-g.x,p[1]+g.z)},l=(h,p)=>Math.atan((p-.5)*2*Math.tan(n(h).fov*va/2)*i),o=e[0];let c=a(0,o);for(let h=0;h<3;h++)c=a(c,o);const u=e.map(h=>$s(a(c,h)-c));let d=c+(Math.min(...u)+Math.max(...u))/2-l(c,(s+r)/2);if(t>=0)for(let h=0;h<16;h++){const p=$s(a(d,e[t])-d);d+=Math.min(0,p-l(d,s))+Math.max(0,p-l(d,r))}else for(const h of[...e.slice(0,4).reverse(),...e.slice(4)])for(let p=0;p<3;p++){const g=$s(a(d,h)-d);d+=Math.min(0,g-l(d,s+.03))+Math.max(0,g-l(d,r-.03))}return d}const Il=(n,e=!1)=>e?1-Nl(n):Math.max(.15,122/n),Nl=(n,e=!1)=>e?1-Il(n):Math.min(.85,(n-30)/n);function rM(n,e,t,i,s,r,a,l=Il(s),o=Nl(s)){const c=new jt,u=e[t];let d={yaw:0,wide:0},h=-1;for(const p of[0,4,8,16,26,38,55,82]){const g=rl(m=>n(m,p),e,t,s/r,l,o);ds(c,n(g,p),s,r);const x=i(c);for(const m of[0,.03,-.03,.06,-.06,.1,-.1,.14,-.14,.19,-.19]){ds(c,n(g+m,p),s,r);const f=(new F(u[0],x.at(-1)?.y??0,-u[1]).project(c).x+1)/2;if(m&&(f<l||f>o))continue;const _=J_(c,x,s,r,a),y=Math.min(.96,_.inside)-(_.peak<Du-6?.1:0);if(y>h+.004&&(h=y,d={yaw:g+m,wide:p}),h>=.96)return d}}return d}const Ul=(n,e,t)=>(t?n.x>e-104:n.x<104)&&n.y>60&&n.y<(t?304:250);function aM(n){const e={course:n.course},t=n.course.hAt,i=n.options.map(f=>f.target),s=new jt,r=(f,_)=>new F(f[0],t(f[0],f[1])+_,-f[1]),a=(f,_=0)=>Dl(e,n.ball,f,n.toPin,{panel:n.panel,h:n.h},n.lie,_),l=f=>Il(n.w,f),o=f=>Nl(n.w,f),c=f=>rl(a,n.toPin<230?[...i,n.pin]:i,-1,n.w/n.h,l(f),o(f)),u=f=>(ds(s,a(c(f)),n.w,n.h),i.filter(_=>{const y=r(_,.2).project(s),b={x:(y.x+1)/2*n.w,y:(1-y.y)/2*n.h};return y.z>=1||b.x<6||b.x>n.w-6||Ul(b,n.w,f)}).length),d=u(!1),h=d>0&&u(!0)<d,p=c(h),g=a(p).eye,x=n.options.map(f=>({carry:f.carry,pts:Iu(n.course,f.preview,n.heightAt)})),m=f=>{const _=x[f].pts,y=x.filter(M=>M.pts.length>2),b=M=>Q_(_,Z_(M,y,n.h,t,n.treeTop),t);if(_.length<3)return{yaw:rl(a,i,f,n.w/n.h,l(h),o(h)),wide:0,line:_};const A=rM(a,i,f,b,n.w,n.h,n.h-n.panel,l(h),o(h));return ds(s,a(A.yaw,A.wide),n.w,n.h),{...A,line:b(s)}};return{make:a,mapRight:h,yaw:p,stems:i.map(f=>sM(g,r(f,.2),t,n.lie==="trees"?()=>0:n.treeTop)),pick:m}}const Cs=new Map,so=new Map;let Fr=null;function oM(n){let e=Cs.get(n);return e||(Fr||(Fr=new Worker(new URL(""+new URL("build-worker-Cy7rRJa3.js",import.meta.url).href,import.meta.url),{type:"module"}),Fr.onmessage=t=>{so.get(t.data.id)?.(H_(t.data,Jt[t.data.id])),so.delete(t.data.id)}),e=new Promise(t=>so.set(n,t)),Cs.set(n,e),Fr.postMessage(n),Cs.size>4&&Cs.delete(Cs.keys().next().value),e)}const Ps=(n,e,t)=>{const i=new Uint16Array(n.length);for(let r=0;r<n.length;r++)i[r]=B0.toHalfFloat(n[r]);const s=new xs(i,e,t,Tn,Pn);return s.minFilter=s.magFilter=It,s.needsUpdate=!0,s};function uh(n,e,t,i,s){const r=new Float32Array(e*t*4),a=s/2;for(let l=0;l<t;l++)for(let o=0;o<e;o++){const c=l*e+o,u=n[l*e+Math.max(0,o-1)],d=n[l*e+Math.min(e-1,o+1)],h=n[Math.max(0,l-1)*e+o],p=n[Math.min(t-1,l+1)*e+o],g=(u-d)/2*i,x=(p-h)/2*i,m=1/Math.hypot(g,1,x);let f=0;for(const[_,y]of[[-s,0],[s,0],[0,-s],[0,s],[-a,-a],[a,a],[a,-a],[-a,a]])f+=n[ze(l+y,0,t-1)*e+ze(o+_,0,e-1)];r[c*4]=g*m,r[c*4+1]=x*m,r[c*4+2]=n[c],r[c*4+3]=ze(1-(f/8-n[c])*.5,.42,1)}return r}const lM=n=>({A:Ps(n.A,n.W,n.L),M:Ps(n.K,n.W,n.L),N:Ps(uh(n.HT,n.W,n.L,1,6),n.W,n.L),DA:Ps(n.detail.D,n.detail.n,n.detail.n),DN:Ps(uh(n.detail.DH,n.detail.n,n.detail.n,n.detail.k,14),n.detail.n,n.detail.n)}),mn={uZ:{value:new it},uZd:{value:new it(1,0,0,0)},uArrows:{value:0}},zu=`
uniform sampler2D tMA,tMM,tMN,tDA,tDN,tNz,tTf;uniform vec4 uB,uDB,uZ,uZd,uFall;uniform float uArrows;
vec3 S(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
float inDetail(vec2 p,out vec2 u){u=(p-uDB.xy)/uDB.z;vec2 e=min(u,1.-u)*uDB.z;return smoothstep(0.,3.,min(e.x,e.y));}
vec4 maskA(vec2 p){vec4 a=texture2D(tMA,(p-uB.xy)/uB.zw);vec2 u;float d=inDetail(p,u);if(d>0.)a=mix(a,texture2D(tDA,u),d);return a;}
vec4 maskN(vec2 p){vec4 a=texture2D(tMN,(p-uB.xy)/uB.zw);vec2 u;float d=inDetail(p,u);if(d>0.)a=mix(a,texture2D(tDN,u),d);return a;}
struct Surf{vec3 c;float can;float grass;vec2 bump;float sand;float green;};
Surf surf(vec2 p,vec3 V,float dist){
 vec4 a=maskA(p),m=texture2D(tMM,(p-uB.xy)/uB.zw);
 vec4 n1=texture2D(tNz,p*.31),n2=texture2D(tNz,p*.043+.37),n3=texture2D(tNz,p*.0071);
 // far away, clumps are squashed flat by the low angle and smear sideways: use clumps drawn out along the hole, and fade them
 float farN=smoothstep(26.,58.,dist);
#if TIER>0
 vec2 fq=vec2(m.y,m.x*.13);n1=mix(n1,texture2D(tNz,fq*.23),farN);n2=mix(n2,texture2D(tNz,fq*.047+.37),farN);
#endif
 float calm=mix(1.,.30,smoothstep(50.,170.,dist));n1=mix(vec4(.5),n1,calm);n2=mix(vec4(.5),n2,mix(calm,1.,.25));
 // real blades, one repeat every 1.9 yd, broken up by a turned copy at another size
 vec3 b1=texture2D(tTf,p*.53).rgb;
#if TIER>0
 vec3 b2=texture2D(tTf,vec2(p.x*.81-p.y*.59,p.x*.59+p.y*.81)*.197).rgb;
#else
 vec3 b2=b1;
#endif
 float nearF=1.-smoothstep(14.,60.,dist),midF=1.-smoothstep(60.,240.,dist);
 float blade=mix((b1.r*.62+b2.r*.38)*2.,1.,.80*smoothstep(30.,95.,dist)),rag=(b1.r-.5)*.30*nearF;
 float e=(n2.g-.5)*1.1+(n1.g-.5)*.6;
 float fair=a.x+(n1.g-.5)*.35+rag,green=a.y+rag*.4,bunk=a.z+(n1.g-.5)*.10+(b1.r-.5)*.10*nearF,crk=a.w,tee=m.w+rag*.4;
 float lw=4.6,aa=clamp(max(fwidth(m.y),.001)/lw,.10,.5);
 float tri=abs(fract(m.y/lw*.5)-.5)*2.,lane=smoothstep(.5-aa,.5+aa,tri);
 float lane2=smoothstep(.40,.60,abs(fract((p.x*.92+p.y*.39)/(lw*2.2)*.5)-.5)*2.);
 vec3 fw=mix(S(56.,90.,27.),S(96.,128.,42.),.5+(lane*2.-1.)*.34*(1.-.5*V.y)*mix(1.,.7,nearF)+(lane2-.5)*.10);
 fw*=.86+.28*n3.b+.18*(n2.g-.5)+.12*(n2.b-.5);fw=mix(fw,fw*vec3(1.20,1.03,.72),smoothstep(.60,.95,n2.b)*.45);
 fw*=mix(1.,.30+.70*blade,.92*mix(.45,1.,nearF))*mix(1.,.82+.36*n1.g,midF);fw*=mix(vec3(1.),mix(vec3(.90,1.,.86),vec3(1.16,1.03,.78),b1.g),.55*nearF);
 float div=smoothstep(.80,.86,n1.g)*smoothstep(.55,.75,n2.r)*nearF;fw=mix(fw,S(112.,98.,58.)*(.6+.5*blade),div*.35);
 vec3 ro=mix(S(38.,61.,18.),S(80.,100.,34.),clamp(n1.g*.70+n2.g*.55-.12,0.,1.));ro*=.80+.34*n3.g;ro*=mix(1.,.10+.90*blade,mix(.55,1.,nearF))*mix(1.,.70+.60*n1.g,midF);ro*=mix(vec3(1.),mix(vec3(.86,1.,.84),vec3(1.13,1.03,.78),b2.g),.7*midF);
 // rough close to the tee is kept lighter, with a mown walk that wanders toward the fairway
 float near0=1.-smoothstep(25.,95.,length(p));ro=mix(ro,mix(S(54.,82.,24.),S(86.,108.,38.),n2.g*.6+n3.g*.4)*(.42+.58*blade),near0*.62);
 vec3 cut=mix(fw,ro,.55)*.93;
 // the green is mown along its level lines, lighter up the slope and darker down it, so the bands show which way it falls
 vec2 gd=p-uDB.xy-uDB.z*.5;float fall=dot(gd,uFall.xy),side=dot(gd,vec2(uFall.y,-uFall.x));
 float gs=smoothstep(.40,.60,abs(fract((fall+side*side*.030)/5.2)-.5)*2.);
 vec3 gr=mix(S(72.,112.,40.),S(106.,146.,58.),gs*mix(.45,.9,midF))*(1.-clamp(fall/15.,-1.,1.)*min(.34,.14*uFall.z))*(.93+.14*n3.b);gr*=mix(1.,.72+.28*blade,.8*nearF)*(.95+.10*n1.g);
 vec3 te=mix(S(66.,103.,30.),S(90.,127.,42.),smoothstep(.46,.54,abs(fract(p.x/mix(3.6,4.6,fract(uDB.w*7.))+.25)-.5)*2.));te*=mix(1.,.34+.66*blade,.9*nearF)*(.86+.28*n1.g)*(.9+.2*n2.g);
 float can=min(m.z,1.),roof=smoothstep(1.01,1.25,m.z);vec3 st=mix(S(74.,49.,31.),S(128.,88.,56.),n1.r*.6+n2.g*.4);st*=.50+.55*blade;
 float straw=smoothstep(.30,.62,can+(n2.g-.5)*.55+(n1.g-.5)*.2)*smoothstep(5.,9.,a.x)*(1.-.6*smoothstep(260.,420.,dist))*(1.-roof);
 Surf s;s.c=mix(ro,st,straw);s.grass=1.-straw;s.bump=(vec2(n1.g,n2.g)-.5)*.55+(vec2(b2.r,b1.r)-.5)*.5*nearF;s.sand=0.;s.green=0.;
 float w=max(fwidth(a.x),.10);
 float fc=1.-smoothstep(2.4-w,2.4+w,fair+e*.5);s.c=mix(s.c,cut,fc*(1.-straw));
 float walk=(1.-smoothstep(.9,1.9,abs(m.y-sin(m.x*.055+uDB.x)*2.4*smoothstep(4.,20.,m.x))+(n1.g-.5)*.8))*smoothstep(1.,4.,p.y)*smoothstep(3.,8.,crk)*smoothstep(1.,3.,bunk)*(1.-smoothstep(70.,110.,length(p)));
 s.c=mix(s.c,cut*1.06,walk*.6*(1.-straw));
 float apron=1.-smoothstep(1.1,2.7,tee+e*.9);s.c=mix(s.c,cut*1.03,apron*.85);s.bump*=1.-apron*.4;
 float ff=1.-smoothstep(-w,w,fair);s.c=mix(s.c,fw,ff);s.bump*=1.-ff*.72;s.grass=mix(s.grass,1.,ff);
 // seen this low, bumps in the rough line up into streaks: let them settle with distance
 s.bump*=mix(1.,mix(.30,1.,smoothstep(.10,.40,V.y)),farN*(1.-ff));
 // low rolls in the mown ground, light only
 // capped well under the height of the sun: a steeper roll would turn its back to the light and show as a hard-edged dark oval
 float q0=texture2D(tNz,p*.012).b;vec2 rl=vec2(texture2D(tNz,(p+vec2(1.6,0.))*.012).b-q0,q0-texture2D(tNz,(p+vec2(0.,1.6))*.012).b)*mix(mix(1.2,.4,farN),3.4,ff);s.bump-=rl/sqrt(1.+dot(rl,rl)*22.)*(1.-smoothstep(150.,320.,dist));
 s.c*=1.-.20*midF*(1.-smoothstep(.0,.35,abs(tee-.25)));float ft=1.-smoothstep(-w*.5-.12,w*.5+.12,tee+(n1.g-.5)*.25);s.c=mix(s.c,te,ft);s.bump*=1.-ft*.8;
#if TIER>0
 // a few fallen leaves
 vec2 lc=floor(p*1.4);vec4 lr=fract(sin(vec4(dot(lc,vec2(12.71,31.17)),dot(lc,vec2(26.95,18.33)),dot(lc,vec2(41.92,37.19)),dot(lc,vec2(7.13,15.71))))*4375.85);vec2 lo=fract(p*1.4)-.15-.7*lr.xy;float la=lr.z*6.28;lo=mat2(cos(la),-sin(la),sin(la),cos(la))*lo;
 float lf=step(.80,lr.w+(n3.g-.5)*.3)*(1.-smoothstep(.045,.07,length(lo*vec2(1.,2.1))))*(1.-smoothstep(18.,42.,dist));s.c=mix(s.c,mix(S(132.,84.,38.),S(172.,138.,64.),lr.x),lf*.8*(1.-ft)*(1.-straw));
#endif
 w=max(fwidth(a.y),.05);
 // the edge of the green: a collar cut a little higher, then a thin shaded step down to the putting surface
 float fr=1.-smoothstep(3.-w,3.+w,green);s.c=mix(s.c,mix(fw*.94,S(72.,106.,38.)*(.35+.65*blade),.6),fr);s.bump*=1.-fr*.75;
 float gg=1.-smoothstep(-w,w,green);s.c*=1.-.30*midF*(1.-smoothstep(.0,.30+w,abs(green-.12)));s.c=mix(s.c,gr,gg);s.bump*=1.-gg*.96;s.green=gg;
 float bk=1.-smoothstep(.4,2.0,crk+(n1.g-.5)*1.6);vec3 mud=mix(S(62.,54.,34.),S(108.,94.,62.),n1.g)*(.5+.5*blade);mud=mix(mud,ro,smoothstep(.45,.75,n2.g)*.55);mud*=mix(.38,1.,smoothstep(-.1,1.0,crk+(n1.g-.5)*.5));s.c=mix(s.c,mud,bk*.88*(1.-gg));s.grass*=1.-bk;
 float reed=smoothstep(2.6,1.2,crk)*smoothstep(-.2,.6,crk)*smoothstep(.52,.70,n2.g);s.c=mix(s.c,S(58.,80.,30.)*blade*.8,reed*.6);
 w=max(fwidth(a.z),.05);float lip=1.-smoothstep(.0,.55,abs(bunk-.30));s.c*=1.-lip*.40*midF;
 float sa=1.-smoothstep(-w,w,bunk);float edge=smoothstep(-.9,.1,bunk);vec3 sd=mix(S(188.,167.,128.),S(212.,193.,154.),n2.g*.7+n3.g*.3)*(.90+.16*texture2D(tNz,p*1.7).a);sd*=mix(1.,.62,edge*edge);sd=mix(sd,sd*vec3(.86,.80,.70),smoothstep(-1.1,-.2,bunk));
 float rake=sin(bunk*15.+n2.g*7.);float rk=1.-smoothstep(12.,48.,dist);sd*=1.+rake*.085*rk;
 s.c=mix(s.c,sd,sa);s.sand=sa;s.grass*=1.-sa;s.bump=mix(s.bump,vec2(rake*.22)*rk+(vec2(n1.g,n2.g)-.5)*.22,sa);
 vec4 r1=texture2D(tNz,p*.021+.2);vec3 rc=mix(S(26.,44.,16.),S(66.,86.,34.),smoothstep(.25,.75,r1.g*.6+n2.g*.4))*(.65+.7*n2.g);
 s.c=mix(s.c,rc,roof);s.bump=mix(s.bump,(vec2(n2.g,r1.g)-.5)*2.2,roof);s.can=mix(can,.1,roof);return s;}
vec4 mark(vec2 p,float px){
 vec4 o=vec4(0.);
 if(uZ.z>0.){vec2 d=p-uZ.xy,f=uZd.xy;float al=dot(d,f),ac=d.x*f.y-d.y*f.x,r=length(vec2(ac/uZ.z,al/uZ.w)),rr=min(uZ.z,uZ.w);
  float ln=clamp((.34+px*1.4)/rr,.02,.5),ring=1.-smoothstep(ln*.5,ln*.5+px/rr*1.2+.01,abs(r-1.+ln*.5)),fill=1.-smoothstep(.98,1.,r);
  o=vec4(vec3(.42,.95,.0),max(ring*.95,fill*.26)*uZd.z);}
 return o;}
// putts only: small arrows that drift downhill, faster on a steeper green
float arrows(vec2 p,float px,float dist){vec2 f=uFall.xy;vec2 q=vec2(dot(p,vec2(f.y,-f.x)),dot(p,f))/2.2;float row=floor(q.x);q.y+=row*.5-uTime*.10*uFall.z;float z=clamp(dist/30.,.13,.95);vec2 g=(fract(q)-.5)/z;px/=2.2*z;if(max(abs(g.x),abs(g.y))>.5)return 0.;
 // one, two or three chevrons: gentle, medium, steep
 float w=.030+px*.6,e=px*.8+.02,n=uFall.z<1.3?1.:uFall.z<2.4?2.:3.,o=0.;for(float i=0.;i<3.;i++){if(i>=n)break;float y=g.y-(i-(n-1.)*.5)*.17;o=max(o,1.-smoothstep(w,w+e,abs(y+abs(g.x)*.8-.08)*.78));}return o*(1.-smoothstep(.17,.19,abs(g.x)));}
`,Fl=(n,e,t)=>({tMA:{value:e.A},tMM:{value:e.M},tMN:{value:e.N},tDA:{value:e.DA},tDN:{value:e.DN},tNz:{value:t.noise},tTf:{value:t.turf},uB:{value:new it(n.B.x0,n.B.y0,n.W,n.L)},uDB:{value:new it(n.detail.x0,n.detail.y0,n.detail.r*2,(n.seed*.618%1+1)%1)},uFall:{value:new it(n.tilt[0],n.tilt[1],n.tilt[2],0)}});function cM(n,e,t,i,s){const r=new An,a=n.B,l=new Rl({color:16777215});l.defines={TIER:i},l.onBeforeCompile=h=>{Object.assign(h.uniforms,Dt,mn,Fl(n,e,t)),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;
`+Ii+zu).replace("#include <map_fragment>","vec2 P=vec2(vWP.x,-vWP.z);float dist=length(cameraPosition-vWP);vec3 Vw=normalize(cameraPosition-vWP);Surf sf=surf(P,Vw,dist);vec2 st=maskN(P).xy;float sl=smoothstep(.16,.42,length(st))*smoothstep(30.,80.,dist)*sf.grass*(1.-sf.sand)*(1.-sf.green);sf.c=mix(sf.c,S(56.,78.,25.),sl*.7);sf.bump*=1.-sl*.8;sf.c*=mix(1.,.34,smoothstep(.5,.8,length(st))*(1.-sf.sand));diffuseColor.rgb=sf.c;").replace("#include <normal_fragment_begin>","vec4 nh=maskN(P);vec3 wn=vec3(nh.x,0.,nh.y);wn.xz*=1.+sf.green*4.5+sf.sand*1.1;wn.xz+=sf.bump*(1.-smoothstep(120.,500.,dist));wn.y=sqrt(max(.05,1.-dot(nh.xy,nh.xy)));wn=normalize(wn);vec3 normal=normalize((viewMatrix*vec4(wn,0.)).xyz);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`
      float shade=mix(1.12,1.75,smoothstep(.15,.95,sf.can)*(1.-sf.sand))*mix(mix(nh.w,1.,.25),nh.w*1.02,sf.sand);
      float graz=pow(1.-max(dot(wn,Vw),0.),3.),bk=pow(max(dot(-Vw,uSun),0.),2.);
      vec3 open=sf.c*directionalLights[0].color*max(dot(normal,directionalLights[0].direction),0.)*RECIPROCAL_PI;
      outgoingLight=mix(reflectedLight.directDiffuse,open,sf.green*.5)*mix(1.,.86,sf.can)*(1.+sf.grass*(graz*.20+bk*.35))+reflectedLight.indirectDiffuse*shade+sf.c*sf.grass*graz*uSky*.10;
      outgoingLight+=max(open-reflectedLight.directDiffuse,vec3(0.))*vec3(.14,.17,.30)*(1.-smoothstep(60.,220.,dist)*.6);
      float px=(fwidth(P.x)+fwidth(P.y))*.32;
      if(uArrows>0.)outgoingLight=mix(outgoingLight,vec3(1.15),arrows(P,px,dist)*smoothstep(0.,1.,sf.green)*uArrows*.40);
      vec4 zn=mark(P,px);outgoingLight=mix(outgoingLight,zn.rgb*1.25,zn.a);
      outgoingLight=haze(outgoingLight,vWP);
      #include <opaque_fragment>`)};const o=n.detail,c=34,u=4,d=new Map;for(let h=a.y0;h<a.y1;h+=c)for(let p=a.x0;p<a.x1;p+=c){const g=Math.min(c,a.x1-p),x=Math.min(c,a.y1-h);let m=s;for(let S=0;S<=x;S+=2)for(let P=0;P<=g;P+=2){const T=n.sd(p+P,h+S),C=p+P-o.x0,D=h+S-o.y0;(T.water<7||T.bunk<4||T.green<12||T.tee<5)&&(m=Math.min(m,1)),i>0&&(T.bunk<2||T.green<2)&&C>0&&C<o.r*2&&D>0&&D<o.r*2&&(m=.5)}const f=Math.ceil(g/m),_=Math.ceil(x/m),y=f+3,b=`${Math.floor((p-a.x0)/c/u)},${Math.floor((h-a.y0)/c/u)}`,{p:A,ix:M}=d.get(b)??d.set(b,{p:[],ix:[]}).get(b),v=A.length/3;for(let S=-1;S<=_+1;S++)for(let P=-1;P<=f+1;P++){const T=S<0||P<0||S>_||P>f,C=p+Math.min(g,ze(P,0,f)*m),D=h+Math.min(x,ze(S,0,_)*m);A.push(C,n.hAt(C,D)-(T?1.2:0),-D)}for(let S=0;S<_+2;S++)for(let P=0;P<f+2;P++){const T=v+S*y+P;M.push(T,T+1,T+y,T+1,T+y+1,T+y)}}for(const{p:h,ix:p}of d.values()){const g=new Nt;g.setAttribute("position",new st(h,3)),g.setAttribute("normal",new st(new Float32Array(h.length).map((m,f)=>f%3===1?1:0),3)),g.setIndex(p);const x=new rt(g,l);x.receiveShadow=!0,r.add(x)}return r}function hM(n,e,t,i,s,r,a,l,o){const c=ii(9),u=new mu,d=[0,1,0,0,1,0,0,1,0,0,1,0,0,1,0];u.setAttribute("position",new st([-.5,0,0,.5,0,0,-.3,.55,0,.3,.55,0,0,1,0],3)),u.setAttribute("normal",new st(d,3)),u.setIndex([0,1,2,2,1,3,2,3,4]);const h=[],p=[],g=Math.atan2(r[1],r[0]);for(let f=0;f<a;f++){const _=1.2+l*c()**1.35,y=g+(c()-.5)*o,b=i+Math.cos(y)*_,A=s+Math.sin(y)*_,M=n.sd(b,A),v=c(),S=c(),P=Math.sin(b*2.1+A)*Math.sin(A*1.7-b*.6);if(M.bunk<.4||M.water<.8||M.green<.1||M.can>.5&&v<.7)continue;const T=M.tee<.1||M.fair<0,C=T?_>17?0:.016+v*.018:M.green<3?.022:Ze(.05,.14,v)*(1+.45*P)*gn(-.1,1.4,Math.min(M.tee,M.fair));C<=.004||(h.push(b,n.hAt(b,A)-.01,-A,C),p.push(c()*6.28,(T?.006:.012)*(1+_*.075),S,c()))}u.setAttribute("aO",new Yn(new Float32Array(h),4)),u.setAttribute("aS",new Yn(new Float32Array(p),4)),u.instanceCount=h.length/4;const x=new Rl({side:bt});x.defines={TIER:1},x.onBeforeCompile=f=>{Object.assign(f.uniforms,Dt,mn,Fl(n,e,t)),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aO,aS;uniform float uTime,uWind;varying vec3 vWP;varying vec2 vT;`).replace("#include <begin_vertex>",`float cs=cos(aS.x),sn=sin(aS.x);vec2 ln=vec2(cos(aS.z*6.28),sin(aS.z*6.28))*aO.w*.55*position.y*position.y;ln.x+=sin(uTime*1.7+aO.x*.6+aO.z*.4)*aO.w*(.05+uWind*.25)*position.y;
       vec3 transformed=vec3(aO.x+position.x*aS.y*cs+ln.x,aO.y+position.y*aO.w,aO.z+position.x*aS.y*sn+ln.y);vWP=transformed;vT=vec2(position.y,aS.w);`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec2 vT;
`+Ii+zu).replace("#include <map_fragment>","vec2 P=vec2(vWP.x,-vWP.z);vec3 Vw=normalize(cameraPosition-vWP);Surf sf=surf(P,Vw,70.);diffuseColor.rgb=sf.c*mix(.72,1.42,vT.x)*mix(.78,1.18,vT.y)*mix(vec3(1.),vec3(1.22,1.08,.66),step(.93,vT.y));").replace("#include <normal_fragment_begin>","vec3 wn=normalize(vec3(0.,1.,0.)+(vec3(sin(vT.y*40.),0.,cos(vT.y*40.)))*.45);vec3 normal=normalize((viewMatrix*vec4(wn,0.)).xyz);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`outgoingLight*=1.+.3*vT.x*pow(max(dot(-Vw,uSun),0.),2.);outgoingLight=haze(outgoingLight,vWP);
#include <opaque_fragment>`)};const m=new rt(u,x);return m.frustumCulled=!1,m.receiveShadow=!0,m}function uM(n,e,t,i={}){const s=n.length,r=new Float32Array(s*6),a=new Float32Array(s*6),l=new Float32Array(s*6),o=new Float32Array(s*6),c=[];let u=0;const d=n.map((x,m)=>m?u+=x.distanceTo(n[m-1]):0);n.forEach((x,m)=>{const f=n[Math.max(0,m-1)],_=n[Math.min(s-1,m+1)];for(let y=0;y<2;y++){const b=m*2+y;r.set([x.x,x.y,x.z],b*3),a.set([f.x,f.y,f.z],b*3),l.set([_.x,_.y,_.z],b*3),o.set([y*2-1,d[m]/(u||1),d[m]],b*3)}if(m){const y=m*2;c.push(y-2,y-1,y,y-1,y+1,y)}});const h=new Nt;h.setAttribute("position",new on(r,3)),h.setAttribute("aA",new on(a,3)),h.setAttribute("aB",new on(l,3)),h.setAttribute("aS",new on(o,3)),h.setIndex(c);const p=new An,g=[];for(const[x,m,f]of[[e+1.8,657930,i.edge??.3],[e,t,1]]){const _=new Wt({transparent:!0,depthTest:!1,side:bt,defines:i.dash?{DASH:1}:{},uniforms:{uR:{value:new Ue(1,1)},uW:{value:x},uC:{value:new Ie(m)},uA:{value:f},uHead:{value:1}},vertexShader:`attribute vec3 aA,aB,aS;uniform vec2 uR;uniform float uW;varying vec3 vS;void main(){mat4 m=projectionMatrix*viewMatrix;vec4 c=m*vec4(position,1.),a=m*vec4(aA,1.),b=m*vec4(aB,1.);
       vec2 d=(b.xy/max(b.w,.01)-a.xy/max(a.w,.01))*uR;d=length(d)>1e-5?normalize(d):vec2(0.,1.);vS=aS;c.xy+=vec2(-d.y,d.x)*aS.x*uW/uR*c.w;gl_Position=c;}`,fragmentShader:`uniform vec3 uC;uniform float uA,uHead;varying vec3 vS;void main(){if(vS.y>uHead)discard;
       #ifdef DASH
       if(fract(vS.z/9.)>.62)discard;
       #endif
       gl_FragColor=vec4(uC,uA*(1.-smoothstep(.55,1.,abs(vS.x)))*smoothstep(.0,.15,vS.y));
       #include <colorspace_fragment>
       }`}),y=new rt(h,_);y.frustumCulled=!1,y.renderOrder=5,g.push(_),p.add(y)}return{group:p,fade:x=>g.forEach((m,f)=>{m.uniforms.uA.value=(f?1:i.edge??.3)*x,m.visible=x>.01}),head:x=>g.forEach(m=>{m.uniforms.uHead.value=x}),resize:(x,m)=>g.forEach(f=>f.uniforms.uR.value.set(x,m)),dispose:()=>{h.dispose(),g.forEach(x=>x.dispose())}}}class Ol{p=[];n=[];u=[];c=[];i=[];quad(e,t,i,s,r,a,l,o){const c=this.p.length/3;for(const[u,d]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const h=[e[0]+t.x*u+i.x*d,e[1]+t.y*u+i.y*d,e[2]+t.z*u+i.z*d];this.p.push(...h),this.n.push(...s(h)),this.u.push((r[0]+.5+u*.49)/2,(r[1]+.5+d*.49)/2),this.c.push(a(h),l,o)}this.i.push(c,c+1,c+2,c,c+2,c+3)}tube(e,t,i,s){const r=this.p.length/3;let a=0;e.forEach((l,o)=>{const c=e[Math.min(o+1,e.length-1)],u=e[Math.max(o-1,0)],d=new F(c[0]-u[0],c[1]-u[1],c[2]-u[2]).normalize(),h=new F(.31,.1,.94).cross(d).normalize(),p=d.clone().cross(h);o&&(a+=Math.hypot(l[0]-e[o-1][0],l[1]-e[o-1][1],l[2]-e[o-1][2]));for(let g=0;g<=i;g++){const x=g/i*6.283,m=Math.cos(x),f=Math.sin(x),_=h.x*m+p.x*f,y=h.y*m+p.y*f,b=h.z*m+p.z*f,A=t[o];this.p.push(l[0]+_*A,l[1]+y*A,l[2]+b*A),this.n.push(_,y,b);const M=a*.11%1.98;this.u.push(.51+.48*(g/i),.51+.48*(M>1?2-M:M)),this.c.push(s,1,0)}if(o)for(let g=0;g<i;g++){const x=r+(o-1)*(i+1)+g,m=x+i+1;this.i.push(x,m,x+1,x+1,m,m+1)}})}build(){const e=new Nt,t=(i,s)=>new st(i,s);return e.setAttribute("position",t(this.p,3)),e.setAttribute("normal",t(this.n,3)),e.setAttribute("uv",t(this.u,2)),e.setAttribute("aC",t(this.c,3)),e.setIndex(this.i),e}}const Ui=n=>{const e=n()*2-1,t=n()*6.283,i=Math.sqrt(1-e*e);return new F(i*Math.cos(t),e,i*Math.sin(t))};function al(n,e,t,i,s,r,a,l,o){const c=e();for(let u=0;u<s;u++){const d=Ui(e).multiplyScalar(i*1.25*Math.sqrt(e())),h=[t[0]+d.x,t[1]+d.y*.6,t[2]+d.z],p=Ui(e);p.y=p.y*(1-l)+l,p.normalize();const g=Ui(e).cross(p).normalize(),x=p.clone().cross(g),m=i*(.6+e()*.45);n.quad(h,g.multiplyScalar(m),x.multiplyScalar(m),f=>{const _=[f[0]-t[0],f[1]-t[1]+i*.3,f[2]-t[2]],y=[f[0]-a.c[0],(f[1]-a.c[1])*.6,f[2]-a.c[2]],b=Math.hypot(..._)||1,A=Math.hypot(...y)||1,M=_.map((S,P)=>S/b*o+y[P]/A*.55+(P===1?.22:0)),v=Math.hypot(...M)||1;return M.map(S=>S/v)},r,f=>{const _=Math.hypot(f[0]-a.c[0],f[2]-a.c[2])/a.r,y=ze((f[1]-a.y0)/(a.y1-a.y0)),b=ze((f[1]-t[1])/i*.6+.5);return ze(.12+.58*Math.min(1,_)**1.3+.3*y)*Ze(.34,1.12,b)},0,ze(c*.75+e()*.25))}}const dM=[{base:.46,r:5.4,limbs:30,gap:.12,top:.8,cone:0,side:0,fork:!1,bend:1.2},{base:.58,r:4.3,limbs:22,gap:.2,top:.6,cone:0,side:.25,fork:!1,bend:2.6},{base:.52,r:6.6,limbs:26,gap:.16,top:1.35,cone:-.5,side:.15,fork:!1,bend:1.6},{base:.27,r:5.2,limbs:42,gap:.08,top:.25,cone:.9,side:0,fork:!1,bend:.6},{base:.44,r:4.9,limbs:34,gap:.12,top:.85,cone:0,side:.1,fork:!0,bend:1.4},{base:.5,r:5.9,limbs:27,gap:.2,top:.9,cone:.1,side:.55,fork:!1,bend:3.4}];function dh(n,e,t,i,s){const r=ii(n),a=ii(n+1e3),l=new Ol,o=30.4,c=r()*6.283,u=(x,m=0)=>{const f=x/o,_=e.bend*.5*Math.sin(f*2.3),y=m*Math.max(0,f-.52)*7.5;return[Math.cos(c)*_+Math.cos(c+1.7)*y,x,Math.sin(c)*_*.7+Math.sin(c+1.7)*y]},d=(x,m,f,_)=>{const y=[],b=[];for(let A=0;A<=11;A++){const M=Ze(m,f,A/11);y.push(u(M,x)),b.push(Ze(_,.05,(A/11)**.85)*(A===0&&m<1?1.45:1))}m<1&&(y[0][1]=-1),l.tube(y,b,s,.85)};d(e.fork?1:0,0,o,.33),e.fork&&d(-1,o*.5,o*.94,.24);const h=o*e.base,p={c:[...u(o*(.5+e.base*.42))],r:e.r,y0:h,y1:o};let g=r()*6;for(let x=0;x<e.limbs;x++){const m=x/(e.limbs-1),f=Ze(h,o*.975,m**.9),_=e.fork?x%2?1:-1:0,y=u(f,_);g+=2.4+(r()-.5)*1.1;const b=Math.sin(Math.PI*ze(.2+m*.72))**.75,A=1-m*.93,M=e.cone>=0?Ze(b,A,e.cone):Ze(b,Math.min(1,.45+m*.75)*(m>.93?.7:1),-e.cone),v=1-e.side*(.5+.5*Math.cos(g-c))*1.3,S=Math.max(.8,e.r*M*v*(.45+r()**.8*.66)),P=Ze(-.02,.85,m**1.3)*e.top+(r()-.5)*.25;if(r()<(m<.35?e.gap*2.1:e.gap)){r();continue}const C=[y[0]+Math.cos(g)*S,f+S*P,y[2]+Math.sin(g)*S],D=[Ze(y[0],C[0],.55),Ze(f,C[1],.42)-.12*S*.3,Ze(y[2],C[2],.55)];l.tube([y,D,C],[.05+S*.018,.035+S*.01,.02],4,.4);const L=S>4.2?6:S>2.6?4:S>1.5?2:1;for(let N=0;N<L;N++){const B=1-N/L*.66,G=N%2?1:-1,k=N?S*.3*(.6+r()*.6):0,X=[Ze(y[0],C[0],B),B>.55?Ze(D[1],C[1],(B-.55)/.45):Ze(y[1],D[1],B/.55),Ze(y[2],C[2],B)],W=g+G*(.75+r()*.4),J=[X[0]+Math.cos(W)*k,X[1]+k*.22+.15,X[2]+Math.sin(W)*k];k>.8&&l.tube([X,J],[.045,.02],3,.4),al(l,a,J,i*(.8+r()*.45)*(N?.92:1.05),t,[0,0],p,.3,.75)}}for(const x of e.fork?[1,-1]:[0])al(l,a,u(x<0?o*.95:o*.995,x),i,t,[0,0],p,.1,.7);for(let x=0;x<7;x++){const m=Ze(o*.16,h,r()),f=u(m),_=r()*6.28,y=.5+r()*1.5;l.tube([f,[f[0]+Math.cos(_)*y,m-.12,f[2]+Math.sin(_)*y]],[.055,.015],3,.5)}return l.build()}function fh(n,e,t,i,s){const r=ii(n),a=ii(n+1e3),l=new Ol,o=16.4,c=Ze(7,4.4,e),u=[0,o*.6,0],d=o*.42,h={c:u,r:c+.8,y0:o*.16,y1:o};l.tube([[0,-.8,0],[.12,2,.1],[.3,5,-.12],[.15,9.5,.2]],[.52,.36,.3,.12],s,.75);for(let p=0;p<46;p++){const g=Ui(r);g.y=g.y*.92+.1;const x=.78+.3*Math.sin(Math.atan2(g.z,g.x)*3+n)+r()*.12,m=p%4?x:x*.6,f=[g.x*c*m,u[1]+g.y*d*m,g.z*c*m];p<13&&l.tube([[.2,3.6+r()*3.5,0],[f[0]*.5,Ze(5.5,f[1],.5),f[2]*.5],f],[.2,.11,.03],4,.35),al(l,a,f,i*Ze(.85,1.3,r()),t,[1,0],h,.25,.8)}return l.build()}const ph=(n,e)=>{let t=0,i=0;for(const s of[n,e]){const r=s.attributes.position;for(let a=0;a<r.count;a++)t=Math.max(t,r.getY(a)),i=Math.max(i,Math.hypot(r.getX(a),r.getZ(a)))}return{near:n,full:e,h:t+.3,r:i+.2}},fM=()=>[...dM.map((n,e)=>ph(dh(31+e*11,n,9,.84,7),dh(31+e*11,n,17,.7,8))),...[0,1].map(n=>ph(fh(71+n*9,n,9,1.4,7),fh(71+n*9,n,26,1.12,8)))],Hu={blending:Fh,blendSrc:go,blendDst:mo,blendSrcAlpha:mo,blendDstAlpha:go};function pM(n,e,t){const i=ii(n),s=new Ol;for(let r=0;r<t;r++){const a=r*2.4+i(),l=r/t,o=Math.sqrt(1-(l*.96)**2),c=new F(Math.cos(a)*o*(.95+i()*.35),.12+l*.92+i()*.12,Math.sin(a)*o*(.95+i()*.35)),u=new F(c.x,c.y-.1,c.z).normalize();for(let d=0;d<3;d++){const h=u.clone().addScaledVector(Ui(i),.75).normalize(),p=Ui(i).cross(h).normalize(),g=.34+i()*.16,x=h.clone().cross(p),m=c.clone().addScaledVector(Ui(i),.13);s.quad([m.x,m.y,m.z],p.multiplyScalar(g),x.multiplyScalar(g),f=>{const _=new F(f[0],f[1]-.05,f[2]).normalize().addScaledVector(h,.25).normalize();return[_.x,_.y,_.z]},e&&i()<.85?[0,1]:[1,0],f=>ze(.25+f[1]*.75),0,i())}}return s.build()}const Bl=Ii+`
uniform vec4 uClr;
// Leaves close to the camera, or between it and the ball, thin out while a shot is playing.
float clr(vec3 w){if(uClr.w<=0.)return 1.;vec3 v=w-cameraPosition,e=uClr.xyz-cameraPosition;float L=max(length(e),.1),s=dot(v,e)/L,r=length(v-e*s/L);
 float k=smoothstep(6.,17.,length(v));if(s<L+1.)k=min(k,smoothstep(1.8,4.2,r));return mix(1.,k,uClr.w);}
vec3 foliage(vec3 alb,vec3 N,float ao,float ex,vec3 W,float bark){vec3 V=normalize(cameraPosition-W);
 float nl=dot(N,uSun),d=clamp((nl+.30)/1.30,0.,1.);d*=d;d=mix(d,max(nl,0.),bark);
 float back=pow(max(dot(-V,uSun)*.8+.2,0.),3.)*(1.-bark);
 vec3 sun=uSunCol*ex*(d*mix(.12,1.,ao)+back*.50*ao);
 vec3 amb=mix(uGnd,uSky,N.y*.5+.5)*mix(.16,1.,ao)*.74;
 return alb*(sun+amb)*mix(vec3(1.),vec3(1.03,1.,.88),ex);}
// colour and brightness vary from tree to tree; above 1.5 the tree is bare
vec3 leafTint(float t){if(t>1.5)return vec3(1.9,1.2,1.1);return mix(vec3(.60,.86,.70),vec3(1.34,1.10,.62),t)*(.84+.34*fract(t*7.31));}`;function ol(n,e={}){const t=e.bake??0;return new Wt({uniforms:{...Dt,tL:{value:n},uH:{value:e.h??30}},side:bt,alphaToCoverage:!t,...t?{}:Hu,defines:{BAKE:t},vertexShader:`attribute vec3 aC;
    #if BAKE==0
     attribute vec4 aT;attribute vec3 aE;
    #endif
    varying vec2 vUv;varying vec3 vN,vW,vC;varying vec4 vT;varying float vE;uniform float uH,uTime,uWind;void main(){vUv=uv;vC=aC;
    #if BAKE>0
     vT=vec4(.5,0.,0.,1.);vE=1.;vN=normalize(mat3(viewMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);
    #else
     vT=aT;vec3 p=position;float f=clamp(p.y/uH,0.,1.);vE=f<.7?mix(aE.x,aE.y,smoothstep(.3,.7,f)):mix(aE.y,aE.z,smoothstep(.7,1.,f));
     float k=(1.-aC.y)*${(e.sway??1).toFixed(2)}*(.4+uWind*1.6);p.x+=(sin(uTime*1.1+aT.z+p.y*.2)*.10+sin(uTime*2.9+aT.z*3.+p.x)*.035)*f*k;
     vec4 w=modelMatrix*instanceMatrix*vec4(p,1.);vN=normalize(mat3(instanceMatrix)*normal);
    #endif
    vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:Bl+`uniform sampler2D tL;varying vec2 vUv;varying vec3 vN,vW,vC;varying vec4 vT;varying float vE;
    void main(){vec4 t=texture2D(tL,vUv);vec2 q=vUv*1024.;float lod=max(0.,.5*log2(max(dot(dFdx(q),dFdx(q)),dot(dFdy(q),dFdy(q)))));
    #if BAKE>0
     if(t.a*(1.+lod*.10)<.42)discard;
    #else
     float a=t.a*(1.+lod*.08);float sh=clamp((a-.40)/max(fwidth(a),.0001)+.5,0.,1.);a=mix(sh,clamp(t.a*1.5-.10,0.,1.),smoothstep(.3,1.8,lod));a*=clr(vW)*vT.w;if(vC.y<.5){a*=smoothstep(8.,13.,length(vW-cameraPosition));if(vT.w<.9||(vT.x>1.5&&vC.z<.72))discard;}if(a<.06)discard;
    #endif
    vec3 alb=t.rgb;
    #if BAKE==1
     gl_FragColor=vec4(sqrt(alb*(vC.y>.5?1.:.60+.80*vC.z)),1.);
    #elif BAKE==2
     gl_FragColor=vec4(normalize(vN).xy*.5+.5,vC.y>.5?vC.x*.45:.02+vC.x*.98,1.);
    #else
     if(vUv.x<.5&&vUv.y>.5&&t.r>.10&&abs(t.r-t.g)<.03){float h=vT.y;vec3 f=h<.38?vec3(.80,.07,.30):h<.60?vec3(.90,.30,.50):h<.74?vec3(.94,.90,.90):vec3(.72,.05,.10);alb=f*(.25+.9*t.r);}
     else if(vC.y<.5)alb*=(.60+.80*vC.z)*leafTint(vT.x);
     else alb*=vec3(.96,.90,.86);
     vec3 c=foliage(alb,normalize(vN),vC.x,vE,vW,vC.y);gl_FragColor=vec4(haze(c,vW),a);${Ni}
    #endif
    }`})}function mM(n,e,t,i){const r=e.length,a=128,l=(x,m)=>{const f=new Cn(x,m,{generateMipmaps:!0,minFilter:Mi,magFilter:It,colorSpace:qn,samples:4});return f.texture.anisotropy=4,f},o=[l(i[0]*8,i[1]*r),l(i[0]*8,i[1]*r)],c=[l(a*r,a),l(a*r,a)],u=n.toneMapping,d=n.autoClear,h=new Ie,p=n.getClearAlpha();n.getClearColor(h),n.toneMapping=Bn,n.autoClear=!1,n.setClearColor(0,0);const g=new ru;for(const x of[0,1]){const m=ol(t,{bake:x+1});for(const f of[o[x],c[x]])f.scissorTest=!1,f.viewport.set(0,0,f.width,f.height),n.setRenderTarget(f),n.clear();e.forEach((f,_)=>{const y=new rt(f.full,m);y.frustumCulled=!1,g.add(y);const b=(M,v,S,P,T,C)=>{C.updateMatrixWorld(),M.viewport.set(v,S,P,T),M.scissor.set(v,S,P,T),M.scissorTest=!0,n.setRenderTarget(M),n.render(g,C)};for(let M=0;M<8;M++){const v=M/8*6.28318,S=new Qs(-f.r,f.r,f.h,-1,.1,100);S.position.set(Math.sin(v)*40,0,Math.cos(v)*40),S.lookAt(0,0,0),b(o[x],M*i[0],_*i[1],i[0],i[1],S)}const A=new Qs(-f.r,f.r,f.r,-f.r,.1,100);A.position.set(0,60,0),A.up.set(0,0,-1),A.lookAt(0,0,0),b(c[x],_*a,0,a,a,A),g.remove(y)}),m.dispose()}return n.setRenderTarget(null),n.setClearColor(h,p),n.toneMapping=u,n.autoClear=d,{alb:o[0].texture,nrm:o[1].texture,top:c[0].texture,topN:c[1].texture,cols:8,rows:r,models:e,dispose:()=>[...o,...c].forEach(x=>x.dispose())}}function gM(n,e,t=!0){return new Wt({uniforms:{...Dt,tA:{value:n.alb},tN:{value:n.nrm}},alphaToCoverage:t,...Hu,side:bt,defines:e?{BLEND:1}:{},vertexShader:`attribute vec4 aP,aD;attribute vec3 aE;attribute vec2 aM;varying vec2 vUv,vUw;varying vec3 vW,vR,vF,vUp;varying float vE,vTi,vB,vM,vO;
    void main(){float mir=sign(aM.y);vO=abs(aM.y);vec3 o=aP.xyz;vec3 d=cameraPosition-o;float az=atan(d.x,d.z);float g=(az-aD.w)*mir/6.28318*${n.cols}.;float k0=floor(g);vB=smoothstep(.30,.70,g-k0);
     float k=mod(k0,${n.cols}.),k1=mod(k0+1.,${n.cols}.);
     vec3 R=normalize(vec3(d.z,0.,-d.x));vec3 cu=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec3 up=normalize(mix(vec3(0.,1.,0.),cu,.45*smoothstep(.15,.8,normalize(d).y)));
     vec3 w=o+R*position.x*aD.x*aP.w+up*(position.y*(aD.y+1.)-1.)*aP.w;
     float px=position.x*mir;float v=(aD.z+.004+position.y*.992)/${n.rows}.;vUv=vec2((k+px*.496+.5)/${n.cols}.,v);vUw=vec2((k1+px*.496+.5)/${n.cols}.,v);
     float f=position.y;vE=f<.5?mix(aE.x,aE.y,f/.5):mix(aE.y,aE.z,(f-.5)/.5);vTi=aM.x;vM=mir;vR=R;vUp=up;vF=cross(R,up);vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:Bl+`uniform sampler2D tA,tN;varying vec2 vUv,vUw;varying vec3 vW,vR,vF,vUp;varying float vE,vTi,vB,vM,vO;
    void main(){vec4 t=texture2D(tA,vUv),n=texture2D(tN,vUv);
    #ifdef BLEND
     t=mix(t,texture2D(tA,vUw),vB);n=mix(n,texture2D(tN,vUw),vB);
    #else
     if(vB>.5){t=texture2D(tA,vUw);n=texture2D(tN,vUw);}
    #endif
    #ifdef BLEND
     float a=mix(clamp(t.a*1.5-.12,0.,1.),clamp((t.a-.46)*5.+.5,0.,1.),smoothstep(0.,.12,1.-abs(vB*2.-1.)));
    #else
     float a=clamp(t.a*1.5-.12,0.,1.);
    #endif
     if((vTi>1.5||vO<.9)&&t.r<t.g*1.01)discard;a*=clr(vW)*vO;if(a<.06)discard;t.rgb/=max(t.a,.05);n.xyz/=max(n.a,.05);
     vec2 q=(n.xy*2.-1.)*vec2(vM,1.);vec3 N=normalize(vR*q.x+vUp*q.y+vF*sqrt(max(.02,1.-dot(q,q))));
     vec3 alb=t.rgb*t.rgb;float bark=smoothstep(.98,1.12,alb.r/max(alb.g,.001));alb*=mix(leafTint(vTi),vec3(.96,.90,.86),bark);
     vec3 col=foliage(alb,N,clamp(n.z,0.,1.),vE,vW,bark);gl_FragColor=vec4(haze(col,vW),a);${Ni}
    }`})}function vM(n){return new Wt({uniforms:{...Dt,tA:{value:n.top},tN:{value:n.topN}},transparent:!1,side:bt,vertexShader:`attribute vec4 aP,aD;attribute vec3 aE;attribute vec2 aM;varying vec2 vUv;varying vec3 vW;varying float vE,vTi,vC,vS;
    void main(){float c=cos(aD.w),s=sin(aD.w);vec2 q=vec2(position.x,position.y*2.-1.);vec2 r=vec2(c*q.x+s*q.y,-s*q.x+c*q.y)*aD.x*aP.w;vec3 w=aP.xyz+vec3(r.x,aD.y*aP.w*.8,r.y);
     vUv=vec2((aD.z+q.x*.49+.5)/${n.rows}.,-q.y*.49+.5);vE=aE.z;vTi=aM.x;vC=c;vS=s;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:Bl+`uniform sampler2D tA,tN;varying vec2 vUv;varying vec3 vW;varying float vE,vTi,vC,vS;
    void main(){vec4 t=texture2D(tA,vUv),n=texture2D(tN,vUv);if(t.a<.35)discard;t.rgb/=t.a;n.xyz/=max(n.a,.05);vec2 q=n.xy*2.-1.;float up=sqrt(max(.02,1.-dot(q,q)));vec2 e=vec2(q.x,-q.y);
     vec3 N=vec3(vC*e.x+vS*e.y,up,-vS*e.x+vC*e.y);vec3 alb=t.rgb*t.rgb*leafTint(vTi);vec3 col=foliage(alb,N,clamp(n.z,0.,1.),vE,vW,0.);gl_FragColor=vec4(col,1.);${Ni}
    }`})}function xM(n){return new Wt({uniforms:{...Dt,tA:{value:n.alb}},side:bt,vertexShader:`attribute vec4 aP,aD;attribute vec2 aM;uniform vec3 uSun;varying vec2 vUv;void main(){float az=atan(uSun.x,uSun.z);float g=(az-aD.w)*aM.y/6.28318*${n.cols}.;float k=mod(floor(g+.5),${n.cols}.);vec3 R=normalize(vec3(uSun.z,0.,-uSun.x));
     vec3 w=aP.xyz+R*position.x*aD.x*aP.w+vec3(0.,(position.y*(aD.y+1.)-1.)*aP.w,0.);vUv=vec2((k+position.x*aM.y*.496+.5)/${n.cols}.,(aD.z+.004+position.y*.992)/${n.rows}.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:"uniform sampler2D tA;varying vec2 vUv;void main(){if(texture2D(tA,vUv).a<.40)discard;gl_FragColor=vec4(1.);}"})}function _M(n,e,t){if(!n.bodies.length)return null;const i=[],s=[];for(const o of n.bodies)if(o.creek){const c=o.line,u=i.length/3;c.forEach((d,h)=>{const p=c[Math.max(0,h-1)],g=c[Math.min(c.length-1,h+1)],x=g[0]-p[0],m=g[1]-p[1],f=Math.hypot(x,m)||1,_=o.w+3;for(const y of[-1,1])i.push(d[0]-m/f*_*y,o.level[h],-(d[1]+x/f*_*y));if(h){const y=u+h*2;s.push(y-2,y,y-1,y-1,y,y+1)}})}else{const u=o.level[0];for(let d=o.box.y0;d<o.box.y1;d+=5)for(let h=o.box.x0;h<o.box.x1;h+=5){if(n.sd(h+5/2,d+5/2).water>7&&!B_(o.poly,h+5/2,d+5/2))continue;const p=i.length/3;i.push(h,u,-d,h+5,u,-d,h+5,u,-d-5,h,u,-d-5),s.push(p,p+1,p+2,p,p+2,p+3)}}const r=new Nt;r.setAttribute("position",new st(i,3)),r.setIndex(s),r.computeBoundingSphere();const a=new Wt({side:bt,transparent:!0,uniforms:{...Dt,...Fl(n,e,t)},vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Ii+`uniform sampler2D tNz,tMN,tMM,tDN,tMA;uniform vec4 uB,uDB;varying vec3 vW;
    void main(){vec2 P=vec2(vW.x,-vW.z),uv=(P-uB.xy)/uB.zw,du=(P-uDB.xy)/uDB.z;vec2 de=min(du,1.-du)*uDB.z;float gh=texture2D(tMN,uv).z;float di=smoothstep(0.,3.,min(de.x,de.y));if(di>0.)gh=mix(gh,texture2D(tDN,du).z,di);
     float dep=vW.y-gh;float L=length(cameraPosition-vW);vec3 V=(cameraPosition-vW)/L;
     float k=1.-smoothstep(50.,380.,L)*.8;vec2 t=vec2(uTime*.02,uTime*.013)*(.5+uWind*1.6);
     vec2 n=texture2D(tNz,P*.05+t).gb+texture2D(tNz,P*.13-t*1.7).gb+texture2D(tNz,P*.37+t.yx*2.3).gb*.6-1.3;float rip=.45+uWind*.9;vec3 N=normalize(vec3(n.x*.075*k*rip,1.,n.y*.075*k*rip));
     vec3 R=reflect(-V,N);R.y=abs(R.y);float F=clamp((.03+.97*pow(1.-max(dot(N,V),0.),5.))*1.05+.05,0.,1.);
     float az=atan(R.x,R.z);vec3 tree=mix(vec3(.022,.040,.015),vec3(.085,.115,.040),texture2D(tNz,vec2(az*2.6,R.y*1.4)).g);
     float line=.40+(texture2D(tNz,vec2(az*.9,.31)).g-.5)*.34+(texture2D(tNz,vec2(az*3.7,.67)).g-.5)*.16;float sf=mix(.30,.07,smoothstep(20.,140.,L));float up=smoothstep(line-sf,line+sf,R.y);
     vec3 refl=mix(tree*2.1,mix(skyCol(R),vec3(dot(skyCol(R),vec3(.3,.5,.2))),.38)*vec3(.74,.80,.78),up);float gl=pow(max(dot(R,uSun),0.),260.)*3.5;
     vec3 body=mix(vec3(.105,.088,.046),vec3(.018,.034,.026),smoothstep(0.,1.0,dep));
     float sh=mix(1.,.5,min(1.,texture2D(tMM,uv).z));vec3 c=mix(body*1.5*sh,refl,F)+gl*uSunCol*.3*sh;
     float wv=(texture2D(tNz,vec2(P.x*.22+P.y*.05,P.y*.62)+t*3.).g-.5)+(texture2D(tNz,vec2(P.x*.5,P.y*1.3-P.x*.1)-t*4.).g-.5)*.6;c*=1.+wv*.42*k*rip*1.6;
     // from straight above: green shallows, a deep middle, patches of wind and the sky's light toward one side
     if(V.y>.93){float ins=max(0.,-texture2D(tMA,uv).a+(texture2D(tNz,P*.05).g-.5)*3.);float q=texture2D(tNz,P*.010).b*.6+texture2D(tNz,P*vec2(.02,.06)).g*.4;
      c=mix(vec3(.080,.105,.052),mix(vec3(.030,.075,.082),vec3(.075,.150,.170),smoothstep(.30,.72,q)),smoothstep(0.,7.,ins))*sh*1.25;c*=mix(.55,1.,smoothstep(.0,1.6,ins));}
     float foam=(1.-smoothstep(.0,.08,dep))*smoothstep(.5,.75,texture2D(tNz,P*.6+t).g);c=mix(c,vec3(.45,.47,.40),foam*.35);
     gl_FragColor=vec4(haze(c,vW),smoothstep(-.01,.32,dep)*.97);${Ni}
    }`}),l=new rt(r,a);return l.renderOrder=1,l}const MM={med:{n:1,dpr:1.5,near:42,shadow:2048,coarse:2.5,blades:22e3,tile:[192,384],turf:1024},low:{n:0,dpr:1,near:0,shadow:1024,coarse:5,blades:0,tile:[112,256],turf:512}},mh="varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",yM=n=>{const e=t=>t**1.3*(1-t);return e(n)/e(1.3/2.3)};class SM{renderer;scene=new ru;camera=new jt(38,1,.1,5e3);spec;tier;course=null;pin=[0,0];w=1;h=1;ball=new An;rivalBall=new An;flag;pinGroup=new An;flagYaw=0;f0;hole=new An;shared;leaf;atlas;sun;ground=null;nearM=[];imp=null;all=null;tops=null;blades=null;lines=new Set;lodAt=new F(1e9,0,0);pxScale=1;bare=new An;keep=[];clear=[];constructor(e,t){G_(),this.tier=t;const i=this.spec=MM[t],s=this.renderer=new F_({canvas:e,antialias:!0,powerPreference:"high-performance"});s.toneMapping=pl,s.shadowMap.enabled=!0,s.shadowMap.type=ks,s.shadowMap.autoUpdate=!1,s.info.autoReset=!1,this.shared={noise:$_(),turf:V_(i.turf)},this.leaf=W_(),this.atlas=mM(s,fM(),this.leaf,i.tile);const r=this.sun=new I0(new Ie(1,.82,.56),13);r.castShadow=!0,r.shadow.mapSize.set(i.shadow,i.shadow),r.shadow.bias=-.0016,r.shadow.normalBias=1.1,r.shadow.radius=2.2,this.scene.add(r,r.target,new P0(new Ie(.42,.6,1),new Ie(.26,.28,.14),2.2),this.hole,this.bare,this.pinGroup,this.ball,this.rivalBall),this.backdrop();const a=d=>new Nc({roughness:.45,...d}),l=new Gs(.034,24,18);for(const[d,h,p]of[[this.ball,16316660,!0],[this.rivalBall,13624575,!1]]){const g=new rt(l,a({color:h,roughness:.28})),x=new rt(new na(.05,20).rotateX(-Math.PI/2),new ss({color:659974,transparent:!0,opacity:.45,depthWrite:!1}));g.position.y=.034,x.position.y=.006,d.add(g,x),d.visible=p}const o=new rt(new Hs(.022,.022,2.5,8),a({color:16184034})),c=new hs(.95,.6,22,5);o.position.y=1.25,this.flag=new rt(c,new ss({color:14827551,side:bt,vertexColors:!0,toneMapped:!1,fog:!1})),this.flag.position.set(.48,2.18,0),this.f0=c.attributes.position.array.slice(),c.setAttribute("color",new on(new Float32Array(this.f0.length).fill(1),3));const u=new rt(new na(.075,20).rotateX(-Math.PI/2),new ss({color:1052680}));u.position.y=.012,this.pinGroup.add(o,this.flag,u)}backdrop(){const e={value:this.shared.noise},t=(a,l)=>{a.renderOrder=l,a.frustumCulled=!1,this.bare.add(a)},i=new rt(new hs(6e3,6e3).rotateX(-Math.PI/2),new Wt({uniforms:{...Dt,tNz:e},vertexShader:mh,fragmentShader:Ii+`uniform sampler2D tNz;varying vec3 vW;void main(){float n=texture2D(tNz,vW.xz*.012).g*.6+texture2D(tNz,vW.xz*.05).g*.4;gl_FragColor=vec4(haze(vec3(.030,.052,.016)*(.4+1.5*n)*1.6,vW),1.);${Ni}}`}));i.name="far",t(i,0);const s=new rt(new Hs(1,1,1,160,1,!0),new Wt({side:$t,transparent:!0,depthWrite:!1,uniforms:{...Dt,tNz:e},vertexShader:mh,fragmentShader:Ii+`uniform sampler2D tNz;varying vec2 vU;varying vec3 vW;void main(){float r=texture2D(tNz,vec2(vU.x*3.,.21)).b*.42+texture2D(tNz,vec2(vU.x*17.,.6)).g*.10+texture2D(tNz,vec2(vU.x*70.,.8)).g*.05+.30;float a=1.-smoothstep(r-.012,r+.012,vU.y);if(a<.01)discard;vec3 c=vec3(.040,.066,.030)*(.5+1.1*texture2D(tNz,vec2(vU.x*60.,vU.y*6.)).g);gl_FragColor=vec4(haze(c,vW),a);${Ni}}`}));s.name="hills",s.scale.set(1150,150,1150),t(s,-1);const r=new rt(new Gs(3e3,48,24),new Wt({side:$t,depthWrite:!1,uniforms:{...Dt,tNz:e},vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:Ii+`uniform sampler2D tNz;varying vec3 vD;float cl(vec2 p){return texture2D(tNz,p).b*.60+texture2D(tNz,p*3.1+.3).g*.26+texture2D(tNz,p*9.7).g*.14;}
      void main(){vec3 v=normalize(vD);vec3 c=skyCol(v);vec2 p=v.xz/(v.y+.13)*.055+vec2(uTime*.0002,.13);float d=cl(p),cov=smoothstep(.475,.60,d);vec2 hp=v.xz/(v.y+.30);float hi=texture2D(tNz,vec2(dot(hp,vec2(.8,.6))*.10,dot(hp,vec2(-.6,.8))*.42)+uTime*.0001).b*.6+texture2D(tNz,hp*vec2(.7,1.9)*.35).g*.4;c=mix(c,vec3(1.12,1.16,1.22),smoothstep(.46,.78,hi)*.42*smoothstep(.02,.22,v.y));float lit=clamp((d-cl(p+uSun.xz*.012))*5.+.62,0.,1.);
       vec3 cc=mix(vec3(.66,.72,.82),vec3(1.26,1.20,1.12)*(1.+.25*pow(max(dot(v,uSun),0.),3.)),lit);float fade=smoothstep(.01,.10,v.y);c=mix(c,cc,cov*fade*.85);c=mix(c,vec3(.74,.86,.96),(1.-smoothstep(.0,.16,v.y))*.5);gl_FragColor=vec4(c,1.);${Ni}}`}));t(r,-2)}setHole(e,t,i){this.course!==e&&(this.course=e,this.build(e)),this.pin=t,Dt.uWind.value=i?i.mph/15:.3,this.pinGroup.position.copy(this.at(t)),this.flagYaw=i?Math.atan2(i.v[1],i.v[0]):0,this.shade(t),this.lodAt.set(1e9,0,0)}pinShade=new rt(new Nt,new ss({color:727557,transparent:!0,opacity:.42,depthWrite:!1,side:bt}));shade(e){const t=this.course,i=Math.hypot(Di.x,Di.z),s=-Di.x/i,r=Di.z/i,a=Math.min(6,2.5*i/Di.y),l=14,o=[],c=[];for(let d=0;d<=l;d++){const h=d/l,p=e[0]+s*a*h,g=e[1]+r*a*h;for(const x of[-1,1]){const m=x*.032+(h>.74&&x>0?.62:0),f=p-r*m,_=g+s*m;o.push(f,t.hAt(f,_)+.03,-_)}d&&c.push(d*2-2,d*2-1,d*2,d*2-1,d*2+1,d*2)}const u=this.pinShade.geometry;u.setAttribute("position",new st(o,3)),u.setIndex(c),u.computeBoundingSphere(),this.pinShade.parent||this.scene.add(this.pinShade)}disposeHole(){this.hole.traverse(e=>{if(e instanceof rt){this.nearM.includes(e)||e.geometry.dispose();const t=e.material;this.keep.includes(t)||t.dispose(),e instanceof Cr&&e.dispose()}}),this.hole.clear(),this.ground&&Object.values(this.ground).forEach(e=>e.dispose()),this.nearM=[],this.blades=null}build(e){this.disposeHole();const t=this.spec,i=this.renderer,s=this.ground=lM(e),r=this.hole;r.add(cM(e,s,this.shared,t.n,t.coarse));const a=_M(e,s,this.shared);a&&r.add(a);const l=[(e.B.x0+e.B.x1)/2,(e.B.y0+e.B.y1)/2],o=e.HT.reduce((v,S)=>Math.min(v,S),0)-3;this.bare.getObjectByName("far").position.y=o,this.bare.getObjectByName("hills").position.set(l[0],o+62,-l[1]);const c=e.far.filter(v=>v.rim),u=(v,S=v?.length??e.trees.length+c.length)=>{const P=new mu;P.setAttribute("position",new st([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),P.setIndex([0,1,2,0,2,3]);for(const[T,C]of[["aP",4],["aD",4],["aE",3],["aM",2]])P.setAttribute(T,new Yn(new Float32Array(S*C),C));return v?.forEach((T,C)=>this.write(P,C,T)),P.instanceCount=v?S:0,P};this.imp=new rt(u(null),gM(this.atlas,t.n>0));const d=u(e.trees);this.all=new rt(d,new ss({colorWrite:!1,depthWrite:!1,side:bt})),this.all.castShadow=!0,this.all.customDepthMaterial=xM(this.atlas),this.all.visible=!1,this.tops=new rt(u([...e.trees,...e.far]),vM(this.atlas)),this.tops.visible=!1;for(const v of[this.imp,this.all,this.tops])v.frustumCulled=!1,r.add(v);t.near&&(this.nearM=this.atlas.models.map((v,S)=>{const P=Math.max(1,[...e.trees,...c].filter(D=>this.row(D)===S).length),T=v.near.clone();T.setAttribute("aT",new Yn(new Float32Array(P*4),4)),T.setAttribute("aE",new Yn(new Float32Array(P*3),3));const C=new Cr(T,ol(this.leaf,{h:v.h}),P);return C.frustumCulled=!1,C.visible=!1,r.add(C),C})),this.shrubs(e),this.stones(e),this.teeMarkers(e);const h=this.sun,p=h.shadow.camera,g=gi(l[0],o,l[1]);h.target.position.copy(g),h.position.copy(g).addScaledVector(Di,600),h.updateMatrixWorld(),h.target.updateMatrixWorld();const x=new at().lookAt(h.position,g,new F(0,1,0)).setPosition(h.position).invert(),m=new Si,f=e.pts.map(v=>v[0]),_=e.pts.map(v=>v[1]),y=Math.max(e.B.x0,Math.min(...f)-95),b=Math.min(e.B.x1,Math.max(...f)+95),A=Math.min(e.B.y1,Math.max(..._)+75);for(const v of[y,b])for(const S of[-50,A])for(const P of[o,o+45])m.expandByPoint(gi(v,P,S).applyMatrix4(x));p.left=m.min.x,p.right=m.max.x,p.bottom=m.min.y,p.top=m.max.y,p.near=10,p.far=1400,p.updateProjectionMatrix(),this.all.visible=!0,i.shadowMap.needsUpdate=!0;const M=new Ue;i.getSize(M),this.camera.position.set(0,900,0),this.camera.lookAt(0,0,-1),this.camera.updateMatrixWorld(),i.render(this.scene,this.camera),this.all.visible=!1,i.shadowMap.needsUpdate=!1}row=e=>e.kind?O_+e.v:e.v;write(e,t,i){const s=e.attributes,r=this.atlas.models[this.row(i)];s.aP.setXYZW(t,i.x,i.h,-i.y,i.scale),s.aD.setXYZW(t,r.r*i.wide,r.h,this.row(i),i.rot),s.aE.setXYZ(t,...i.exp),s.aM.setXY(t,i.tint,(i.rot>3.14?-1:1)*(e===this.imp?.geometry?this.see(i):1))}shrubs(e){const t=ol(this.leaf,{h:2,sway:.3}),i=new Vt,s=this.spec.n===0;[!1,!0].forEach((r,a)=>[0,1].forEach(l=>{const o=e.bushes.filter((p,g)=>p.flower===r&&g%2===l);if(!o.length)return;const c=pM(2+a*7+l,r,s?14:30),u=new Cr(c,t,o.length),d=new Float32Array(o.length*4),h=new Float32Array(o.length*3);o.forEach((p,g)=>{i.position.set(p.x,p.h,-p.y),i.rotation.set(0,p.rot,0),i.scale.set(p.scale*1.2,p.scale*(r?1.05:.9),p.scale*1.2),i.updateMatrix(),u.setMatrixAt(g,i.matrix);const x=Ze(1,.4,Math.min(1,e.sd(p.x,p.y).can));d.set([r?.5:.15+p.hue*.5,p.hue,p.rot,1],g*4),h.set([x,x,x],g*3)}),c.setAttribute("aT",new Yn(d,4)),c.setAttribute("aE",new Yn(h,3)),u.castShadow=!s,u.customDepthMaterial=new du({map:this.leaf,alphaTest:.4,side:bt}),u.frustumCulled=!1,this.hole.add(u)}))}stones(e){const t=ii(4),i=new Tl(1,2),s=i.attributes.position;for(let o=0;o<s.count;o++){const c=s.getX(o),u=s.getY(o),d=s.getZ(o),h=1+.28*Math.sin(c*3.1+d*2.3)*Math.cos(u*2.7+c)+.1*Math.sin(d*7+u*6);s.setXYZ(o,c*h,u*h*.62,d*h)}i.computeVertexNormals();const r=[];for(const o of e.bodies)o.line.forEach(c=>{for(let u=0;u<(o.creek?5:1);u++){const d=t()*6.28,h=o.w+.2+t()*1.4,p=c[0]+Math.cos(d)*h,g=c[1]+Math.sin(d)*h,x=e.sd(p,g);Math.abs(x.water)<1.3&&x.green>3&&r.push([p,g])}});if(!r.length)return;const a=new Cr(i,new Rl({color:10130308,emissive:8223344}),r.length),l=new Vt;r.forEach(([o,c],u)=>{const d=.18+t()**2.4*.62;l.position.set(o,e.hAt(o,c)+d*.05,-c),l.rotation.set(t(),t()*6,t()),l.scale.set(d*(1+t()*.7),d,d),l.updateMatrix(),a.setMatrixAt(u,l.matrix),a.setColorAt(u,new Ie().setScalar(.55+t()*.5))}),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,this.hole.add(a)}teeMarkers(e){const t=e.seed%4,i=[16052192,10251071,15779388,3104680][t];for(const s of[-1,1]){const r=new rt(t===1?new Hs(.1,.1,.42,16).rotateX(Math.PI/2):new Gs(.13,20,14),new Nc({color:i,roughness:.5}));r.position.copy(this.at([s*1.8,.6])).setY(e.hAt(s*1.8,.6)+.09),r.castShadow=!0,this.hole.add(r)}}at(e,t=0){return gi(e[0],this.course.hAt(e[0],e[1])+t,e[1])}path(e,t){return Iu(this.course,e,t)}roll(e,t=0){if(e.length<2)return e.map(g=>this.at([g[0],g[1]],.04));const i=e[0],s=e[e.length-1],r=s[0]-i[0],a=s[1]-i[1],l=r*r+a*a||1;let o=0,c=0;for(const g of e){const x=ze(((g[0]-i[0])*r+(g[1]-i[1])*a)/l,0,1),m=4*x*(1-x);o+=((g[0]-i[0])*a-(g[1]-i[1])*r)/Math.sqrt(l)*m,c+=m*m}const u=c?o/c/Math.sqrt(l):0,d=40,h=g=>{const x=g/d,m=4*x*(1-x)*u+yM(x)*t/Math.sqrt(l);return[i[0]+r*x+a*m,i[1]+a*x-r*m]};let p=Array.from({length:d+1},(g,x)=>this.course.hAt(...h(x)));for(let g=0;g<40;g++)p=p.map((x,m)=>m&&m<d?(p[m-1]+p[m+1])/4+x/2:x);return p.map((g,x)=>{const m=h(x);return gi(m[0],g+.04,m[1])})}addLine(e,t,i,s){const r=uM(e,t,i,s);return r.resize(this.w,this.h),this.lines.add(r),this.scene.add(r.group),r}removeLine(e){e&&this.lines.delete(e)&&(this.scene.remove(e.group),e.dispose())}clearLines(){for(const e of[...this.lines])this.removeLine(e)}get lineCount(){return this.lines.size}area(e){if(!e){mn.uZ.value.set(0,0,0,0);return}const t=e.heading*Math.PI/180;mn.uZ.value.set(e.c[0],e.c[1],e.rw,e.rl),mn.uZd.value.set(Math.sin(t),Math.cos(t),1,0)}arrows(e){mn.uArrows.value=e?1:0,Dt.uMist.value=e?1:0}size(e,t,i=this.pxScale){this.w=e,this.h=t,this.pxScale=i,this.renderer.setPixelRatio(Math.min(this.spec.dpr,window.devicePixelRatio||1)*i),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.lines.forEach(s=>s.resize(e,t))}pose(e){ds(this.camera,e,this.w,this.h),this.lodAt.distanceTo(e.eye)>12&&this.lod(e.eye)}thin(e,t=1){Dt.uClr.value.set(e?.x??0,e?.y??0,e?.z??0,e?t:0)}clearView(e,t=[0,0],i=!1){this.clear=[...i?this.clear:[],...e?[{eye:e.clone(),ball:t}]:[]],this.lodAt.set(1e9,0,0)}ghosts(e,t){this.veil=t.map(i=>[e,i]),this.lodAt.set(1e9,0,0)}veil=[];see(e){let t=1;for(const[i,s]of this.veil){const r=s[0]-i[0],a=s[1]-i[1],l=Math.hypot(r,a)||1,o=((e.x-i[0])*r+(e.y-i[1])*a)/l,c=Math.abs((e.x-i[0])*a-(e.y-i[1])*r)/l;o>-16&&o<l&&(t=Math.min(t,.2+.8*ze((c-4)/3)))}return t<.9&&Math.hypot(e.x-this.lodAt.x,e.y+this.lodAt.z)<60?0:t}lod(e){const t=this.course,i=this.spec.near,s=this.nearM.map(()=>0),r=this.imp.geometry,a=new Vt,l=this.clear;this.lodAt.copy(e);let o=0;const c=u=>l.some(d=>{const h=d.eye.x,p=-d.eye.z,g=d.ball[0]-h,x=d.ball[1]-p,m=g*g+x*x||1,f=ze(((u.x-h)*g+(u.y-p)*x)/m,0,1.05);return Math.hypot(u.x-h-g*f,u.y-p-x*f)<(f<.02?4.5:1.6)||Ou(u,d.eye,this.at(d.ball,.3))});for(const{t:u,d}of[...t.trees,...t.far.filter(h=>h.rim)].map(h=>({t:h,d:Math.hypot(h.x-e.x,h.y+e.z)})).sort((h,p)=>h.d-p.d)){if(c(u))continue;const h=this.row(u);if(d<i){const p=this.nearM[h],g=s[h]++,x=p.geometry.attributes;a.position.set(u.x,u.h,-u.y),a.rotation.set(u.lean[0],u.rot,u.lean[1]),a.scale.set(u.scale*u.wide,u.scale,u.scale*u.wide),a.updateMatrix(),p.setMatrixAt(g,a.matrix),x.aT.setXYZW(g,u.tint,0,u.rot*3,this.see(u)),x.aE.setXYZ(g,...u.exp)}else this.write(r,o++,u)}this.nearM.forEach((u,d)=>{u.count=s[d],u.visible=s[d]>0,u.instanceMatrix.needsUpdate=!0;for(const h of["aT","aE"])u.geometry.attributes[h].needsUpdate=!0}),r.instanceCount=o;for(const u of["aP","aD","aE","aM"])r.attributes[u].needsUpdate=!0}grass(e){if(this.blades&&(this.hole.remove(this.blades),this.blades.geometry.dispose(),this.blades.material.dispose(),this.blades=null),!e||!this.spec.blades||!this.course||!this.ground)return;const t=this.camera,i=new F;t.getWorldDirection(i);const s=2*Math.atan(Math.tan(t.fov*Math.PI/360)*Math.max(.7,t.aspect))+.25;this.blades=hM(this.course,this.ground,this.shared,t.position.x,-t.position.z,[i.x,-i.z],this.spec.blades,32,s),this.hole.add(this.blades)}flagAt(){return this.project(this.pinGroup.position.clone().add(new F(0,2*this.pinGroup.scale.x,0)))}project(e){const t=e.clone().project(this.camera);return{x:(t.x+1)/2*this.w,y:(1-t.y)/2*this.h,front:t.z<1}}map(e,t,i){const s=this.renderer,r=new Qs(-i.span/2*(e/t),i.span/2*(e/t),i.span/2,-i.span/2,1,1200),a=document.createElement("canvas"),l=s.getPixelRatio(),o=[this.imp,this.blades,this.ball,this.rivalBall,this.pinGroup,this.pinShade,...this.nearM,...[...this.lines].map(d=>d.group)].filter(d=>d&&d.visible);r.position.copy(gi(i.cx,600,i.cy)),r.up.set(Math.sin(i.rot),0,-Math.cos(i.rot)),r.lookAt(gi(i.cx,0,i.cy)),r.updateMatrixWorld();const c=mn.uZ.value.z,u=mn.uArrows.value;return mn.uZ.value.z=0,mn.uArrows.value=0,o.forEach(d=>{d.visible=!1}),this.tops.visible=!0,Dt.uHazeOn.value=0,s.setPixelRatio(1),s.setSize(e,t,!1),s.render(this.scene,r),a.width=e,a.height=t,a.getContext("2d").drawImage(s.domElement,0,0),mn.uZ.value.z=c,mn.uArrows.value=u,o.forEach(d=>{d.visible=!0}),this.tops.visible=!1,Dt.uHazeOn.value=1,s.setPixelRatio(l),s.setSize(this.w,this.h,!1),a}under(){const e=this.course,t=this.camera.position,i=new F;if(!e)return 0;this.camera.getWorldDirection(i);const s=1-gn(9,24,t.y-e.hAt(t.x,-t.z)),r=t.x+i.x*10,a=-t.z-i.z*10;if(s<=0)return 0;let l=0;for(let o=-2;o<=2;o++)for(let c=-2;c<=2;c++){const u=Math.round(r+c*7-e.B.x0),d=Math.round(a+o*7-e.B.y0);u>=0&&d>=0&&u<e.W&&d<e.L&&(l+=Math.min(1,e.K[(d*e.W+u)*4+2]*1.4))}return s*gn(.03,.4,l/25)}frame(e){{const l=this.camera.position,o=this.pinGroup.position,c=Math.atan2(l.z-o.z,o.x-l.x);let u=this.flagYaw-c;u-=Math.round(u/(2*Math.PI))*2*Math.PI;const d=u<0?-1:1,h=Math.min(Math.PI-.7,Math.max(.7,Math.abs(u)));this.pinGroup.rotation.y=c+d*h}Dt.uTime.value=e;const t=(l,o)=>this.h*l/(2*Math.tan(this.camera.fov*Math.PI/360)*o),i=this.camera.position.distanceTo(this.pinGroup.position);this.pinGroup.scale.setScalar(ze(34/t(2.5,i),Math.min(1,Math.max(.5,150/t(2.5,i))),3.4));for(const l of[this.ball,this.rivalBall])l.scale.setScalar(Math.max(1.4,7/t(.068,this.camera.position.distanceTo(l.position))));const s=this.flag.geometry.attributes.position,r=this.flag.geometry.attributes.color,a=.4+Dt.uWind.value*1.2;for(let l=0;l<s.count;l++){const o=this.f0[l*3]+.475,c=o*19.8-e*7*a;s.setZ(l,Math.sin(c)*.032*Math.min(1,o*2.2));const u=.86+.14*Math.cos(c+.6)-(this.f0[l*3+1]<-.27?.1:0);r.setXYZ(l,u,u,u),s.setY(l,this.f0[l*3+1]-o*o*Ze(.42,.08,Math.min(1,a/1.4)))}s.needsUpdate=r.needsUpdate=!0,this.renderer.toneMappingExposure=1+.75*this.under(),this.renderer.info.reset(),this.renderer.render(this.scene,this.camera)}stats(){return{tris:this.renderer.info.render.triangles,calls:this.renderer.info.render.calls}}dispose(){this.disposeHole(),this.lines.forEach(e=>this.removeLine(e)),this.atlas.dispose(),this.leaf.dispose(),this.shared.noise.dispose(),this.shared.turf.dispose(),this.renderer.dispose()}}function ro(n){let e=0,t=0;for(const i of n)e+=i,t=Math.max(t,i);return{fps:e?Math.round(n.length*1e3/e):0,worst:Math.round(t)}}function bM(n){const e=document.createElement("div");e.id="perf",document.getElementById("app").append(e);let t=0,i=0,s=[],r=[],a=0,l=!1;return document.addEventListener("visibilitychange",()=>{t=0,s=[]}),o=>{const c=n.flying(),u=t?o-t:0;if(t=o,c&&!l&&a++,l=c,u>0&&(s.push(u),s.length>300&&s.shift(),c&&r.push(u),r.length>2e4&&(r=r.slice(-1e4))),o-i<500)return;i=o;const d=ro(s.slice(-60)),h=ro(s),p=ro(r),g=n.stage();e.textContent=`Now ${d.fps} fps, worst ${h.worst} ms
${a?`Shots ${p.fps} fps, worst ${p.worst} ms`:"Shots: hit one first"}
Graphics ${g.tier}, ${Math.round(n.quality.scale*100)}%
Screen ${g.w} x ${g.h}`}}class wM{scale=1;simple;slow=0;times=[];median=0;constructor(e){this.simple=e}tier(){return this.simple||this.slow>=3?"low":"med"}sample(e){e>0&&e<250&&this.times.push(e)}judge(e){const t=this.times.sort((i,s)=>i-s);this.times=[],!(t.length<30)&&(this.median=t[t.length>>1],this.median>21&&(this.slow++,this.scale=Math.max(.6,this.scale*.82),e.size(e.w,e.h,this.scale)))}}const Gu=[2,2.6];function EM(n,e,t=!1){const i=n.option.kind==="putt"||n.option.kind==="tapin",s=n.option.carry;if(n.forced)return{flight:0,ground:.7,land:.7,cards:.7,end:1.35};const r=Gu[t?1:0];if(e)return{flight:.4,ground:0,land:.4,cards:.45,end:.45+r};const a=i||n.option.kind==="drop"?0:n.option.peak<6&&s>25?ze(.8+s/130,1,1.7):s>200?2.5:s>120?2.4:s>45?1.7:1.2,l=!i&&n.result.ground.length>1&&ga(n.option),o=i?1.5:l?ze((n.option.total-n.option.carry)*.035,.7,1.4):n.option.kind==="drop"?.3:n.result.ground.length?ze(.35+n.result.ground.length*.02,.5,.8):.1,c=Math.min(a,5.85-r-.1-o),u=c+o;return{flight:c,ground:o,land:u,cards:u+.1,end:u+.1+r}}const Or=(n,e)=>{if(n.length<2)return(n[0]??new F).clone();const t=ze(e,0,1)*(n.length-1),i=Math.min(n.length-2,Math.floor(t));return n[i].clone().lerp(n[i+1],t-i)};class AM{t;at=0;tracks=[];from;to;mine;low;st;reduced;constructor(e,t,i,s,r,a,l,o,c,u=!1){this.st=e,this.reduced=c,this.t=EM(i,c,u),this.from=l;const d=s&&Math.hypot(s.result.finish[0]-i.result.finish[0],s.result.finish[1]-i.result.finish[1])<.3,h=(x,m,f)=>{const _=C=>{const D=e.path(C,t.heightAt);return f&&D.forEach(L=>{L.x+=f}),D},y=_(x.result.flight),b=x.result.ground,A=x.option.kind==="putt"&&b.length?Uu(Math.hypot(x.result.finish[0]-x.from[0],x.result.finish[1]-x.from[1]),x.option.slope?.right??0):0,M=e.roll(b,A),v=M.map((C,D)=>{const L=D/Math.max(1,M.length-1)*(b.length-1),N=Math.min(b.length-1,Math.floor(L)),B=Math.min(b.length-1,N+1),G=k=>Math.max(0,k[2]-t.heightAt(k[0],k[1]));return C.clone().setY(C.y+Ze(G(b[N]),G(b[B]),L-N))}),S=e.at(x.result.finish);f&&(S.x+=f),!y.length&&!M.length&&(M.push(e.at(x.from),S.clone()),v.push(...M));const P=y[0]??M[0],T=[...y,...M.slice(y.length?1:0)];return T.length<2&&T.push(P.clone().setY(P.y+.01)),{air:y,run:v,end:S,line:e.addLine(T,m?2.8:2.4,m?16777215:9422079,{dash:!m}),ball:m?e.ball:e.rivalBall,hide:x.result.holed||x.result.end==="water"}};this.mine=h(i,r,0),this.tracks.push(this.mine),s&&this.tracks.push(h(s,!r,d?.4:0));for(const x of this.tracks)x.ball.visible=!0;const p=i.result.splash??i.result.finish,g=i.option.kind==="putt"||i.option.kind==="tapin";this.to=g?l:eM(e,p,i.from,a,o),!g&&s&&!s.result.holed&&Math.hypot(s.result.finish[0]-p[0],s.result.finish[1]-p[1])<45&&(this.to=this.both(this.to,e.at(p),e.at(s.result.finish))),g||(e.clearView(l.eye,i.from),e.clearView(this.to.eye,p,!0)),this.low=e.course.hAt(...p),this.step(0)}step(e){this.at=e;const{flight:t,ground:i}=this.t;for(const f of this.tracks){const _=t?ze(e/t,0,1):1,y=1-(1-_)**1.55,b=i?ze((e-t)/i,0,1):e>=t?1:0,A=1-(1-b)**2,M=f.air.length,v=f.run.length,S=M+Math.max(0,v-(M?1:0))-1;M&&_<1?f.ball.position.copy(Or(f.air,y)):b<1&&v>1?f.ball.position.copy(Or(f.run,A)):f.ball.position.copy(f.hide?Or(f.run.length?f.run:f.air,1):f.end),f.line.head(S<=0?1:_<1&&M?y*(M-1)/S:v>1?((M?M-1:0)+A*(v-1))/S:1),f.ball.visible=!(f.hide&&b>=1&&_>=1)}for(const f of this.tracks)f!==this.mine&&f.line.fade(1-ze((e-t-i)/.4,0,1));if(this.st.thin(this.mine.ball.position,this.reduced?1:gn(.1,.6,e)),this.reduced)return this.st.pose(e<this.t.flight?this.from:this.to),e>=this.t.end;if(!t)return this.st.pose(this.keep(io(this.from,this.to,gn(0,1,e/Math.max(.1,i))),this.mine.ball.position,1)),e>=this.t.end;const s=ze((this.mine.air.length?this.from.eye.distanceTo(this.mine.end)-60:0)/100,0,1)*Math.min(.5,t*.25),r=ze((e-s)/(t*.95-s*.4),0,1),a=r*r*(3-2*r),l=this.mine.ball.position,o=this.mine.air.at(-1)??this.mine.end,c=new F(o.x-this.from.eye.x,0,o.z-this.from.eye.z).normalize(),u=this.from.eye.distanceTo(o),d=Math.min(24,u*.3),h=Or(this.mine.air,1-(1-ze((e-.25)/t,0,1))**1.55),p=h.clone().addScaledVector(c,-d);p.y=Math.max(h.y+d*.24,this.low+d*.3,this.st.course.hAt(p.x,-p.z)+2.5);const g=gn(.12,.4,e/t),x=aa(p,l.clone().lerp(o,.35+.65*Math.max(g,.5*a)),42,Ze(.42,.62,g)),m=io(this.from,x,gn(0,.35,r));return this.st.pose(this.keep(io(m,this.to,gn(.5,1,(e-s)/(t+i*.7-s))),l,gn(0,.14,e))),e>=this.t.end}both(e,t,i){const s=this.st,r=new jt,a=h=>(ds(r,h,s.w,s.h),[t,i].every(p=>{const g=p.clone().project(r);return g.z<1&&Math.abs(g.x)<.86&&g.y<.72&&g.y>-.5})),l=t.clone().lerp(i,.5),o=new F(Math.sin(e.yaw),0,-Math.cos(e.yaw)),c=Math.max(8,t.distanceTo(e.eye));if(a(e))return e;let u=null,d=1/0;for(const h of[1,1.3,1.7,2.2,2.8,3.5]){const p=l.clone().addScaledVector(o,-c*h);p.y=Math.max(l.y,s.course.hAt(p.x,-p.z))+(e.eye.y-t.y)*h;const g=aa(p,l,42,.5);if(a(g)){const x=sl(s.course,p,l)+h*.5;x<d&&(d=x,u=g)}}return u??e}keep(e,t,i){const s=Math.tan(e.fov*Math.PI/360),r=Math.sin(e.yaw),a=Math.cos(e.yaw),l=(t.x-e.eye.x)*r+(e.eye.z-t.z)*a,o=!this.t.flight,c=o?1.2:9,u=e.eye.clone();if(l<c){const y=c-l;u.x-=r*y,u.z+=a*y,u.y+=y*.15}const d=t.x-u.x,h=u.z-t.z,p=Math.hypot(d,h),g=Math.atan(s*(this.st.w/this.st.h)*.72),x=Math.atan(s*Math.max(.1,.72-2*e.lift)),m=Math.atan(s*(.55+2*e.lift));o||(u.y+=i*(p<30?1:.75)*Math.max(0,t.y-u.y-p*Math.tan(Math.min(1.2,e.pitch+x))));let f=Math.atan2(d,h)-e.yaw;f-=Math.round(f/(2*Math.PI))*2*Math.PI;const _=Math.atan2(t.y-u.y,p)-e.pitch;return{...e,eye:u,yaw:e.yaw+i*(Math.max(0,f-g)+Math.min(0,f+g)),pitch:e.pitch+i*(Math.max(0,_-x)+(o?0:Math.min(0,_+m)))}}yards(){const e=this.mine.ball.position,t=this.mine.air[0]??this.mine.run[0];return Math.hypot(e.x-t.x,e.z-t.z)}time(){return this.at}finish(){this.step(this.t.end+1)}clear(){this.st.thin(null),this.tracks.forEach(e=>this.st.removeLine(e.line)),this.tracks=[]}}const TM=()=>new Worker(new URL(""+new URL("worker-BY_KioLS.js",import.meta.url).href,import.meta.url),{type:"module"});function RM(n){const e=TM();return e.onmessage=t=>n(t.data),{send:t=>e.postMessage(t),raw:t=>{}}}const CM=250;class PM{view=null;before=null;home="start";preparing=!1;connected=!1;ended="";away="";resumed=!1;overlay=null;playing=null;highlight=null;sent=null;last=-1;cardsAt=0;wasPick=!1;greet=!0;offset=0;out;constructor(e){this.out=e}hello(){this.greet=!0,this.out({t:"hello"})}receive(e,t){if(this.connected=!0,e.t==="elsewhere"){this.view=null,this.preparing=!1,this.reset(),this.greet=!0,this.away=e.text;return}if(e.t!=="error"&&(this.away=""),e.t==="preparing"){this.view=null,this.reset(),this.preparing=!0;return}if(e.t==="idle"){this.ended=e.ended?.text??"",this.preparing=!1,this.view&&(this.home="start"),this.view=null,this.greet=!1,this.reset();return}if(e.t==="error"){this.sent&&(this.sent=null);return}const i=e.state,s=this.view,r=!s||s.id!==i.id;if(!r&&i.seq<=s.seq&&!this.greet)return;const a=this.greet&&r;this.greet=!1,this.preparing=!1,r&&this.reset(),a&&i.phase!=="over"&&i.phase!=="intro"&&(this.resumed=!0);const l=i.match.history.at(-1),o=l?.beat??-1;r&&(this.last=a?o:-1),s&&i.match.beat!==s.match.beat&&(this.highlight=null,this.sent=null,this.overlay=null),this.view=i,this.offset=t-i.now,l&&o>this.last?(this.last=o,i.phase==="reveal"&&(this.before=r?i:s,this.playing=l,this.overlay=null)):a&&i.phase==="reveal"&&l&&this.out({t:"skip",beat:l.beat}),this.playing&&i.phase!=="reveal"&&(this.playing=null),i.highlighted&&!this.highlight&&i.match.options.some(c=>c.id===i.highlighted)&&(this.highlight=i.highlighted),i.phase==="over"&&(this.overlay=null),this.mark(t)}reset(){this.overlay=null,this.playing=null,this.before=null,this.highlight=null,this.sent=null,this.last=-1,this.wasPick=!1}mark(e){const t=this.screen()==="choose";t&&!this.wasPick&&(this.cardsAt=e),this.wasPick=t}screen(){const e=this.view;return this.away?"away":e?this.playing?"reveal":e.phase==="over"?"over":e.phase==="intro"?"intro":e.match.options.length?e.match.forced?"auto":e.match.myChoice||this.sent?.beat===e.match.beat?"locked":"choose":"watch":this.preparing?"preparing":this.home}option(){return this.view?.match.options.find(e=>e.id===this.highlight)??null}choice(){const e=this.view,t=e?.match.myChoice??this.sent?.id;return e?.match.options.find(i=>i.id===t)??null}clock(e){const t=this.view?.clock;if(!t||this.playing)return null;const i=e-this.offset;return i<t.normalEndsAt?{left:t.normalEndsAt-i,extra:!1,full:Math.max(1,t.normalEndsAt-t.now)}:{left:Math.max(0,t.endsAt-i),extra:!0,full:Math.max(1,t.endsAt-t.normalEndsAt)}}open(e){const t=this.screen();t==="reveal"||e==="map"&&t!=="choose"&&t!=="locked"||(this.overlay={k:e,beat:this.view?.match.beat??-1})}close(){this.overlay=null}pick(e){const t=this.view;return this.screen()!=="choose"||!t||!t.match.options.some(i=>i.id===e)||this.highlight===e?!1:(this.highlight=e,this.out({t:"highlight",beat:t.match.beat,optionId:e}),!0)}canHit(e){return this.screen()==="choose"&&!!this.option()&&e-this.cardsAt>=CM}hit(e){if(!this.canHit(e))return!1;const t=this.view,i=this.highlight;return this.sent={beat:t.match.beat,id:i},this.overlay=null,this.out({t:"lock",beat:t.match.beat,optionId:i}),this.mark(e),!0}done(e){const t=this.playing;t&&(this.playing=null,this.before=null,this.out({t:"skip",beat:t.beat}),this.mark(e))}takeOver(){this.away&&this.out({t:"takeover"})}teeOff(){this.screen()==="intro"&&this.out({t:"ready"})}leave(){this.overlay=null,this.out({t:"leave"})}finish(){this.screen()==="over"&&this.out({t:"close"})}rematch(){this.screen()==="over"&&this.out({t:"rematch"})}}const yi={bomber:{col:"#D9541E",tint:"#F7D9C6",curve:-15,run:12},surgeon:{col:"#1F4E8C",tint:"#CFDDF0",curve:0,run:13},shaper:{col:"#0E8074",tint:"#C6E6E0",curve:28,alt:-28,run:15},scrambler:{col:"#8A3FA0",tint:"#E6D3EC",curve:0,run:15},veteran:{col:"#8C6A1B",tint:"#EFE2BF",curve:0,run:30}},xt=(n,e=1.5,t="#20140d")=>`<path d="${n}" stroke="${t}" stroke-width="${e}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,ui=(n,e,t=1.7,i=2.2)=>`<ellipse cx="${n}" cy="${e}" rx="${t}" ry="${i}" fill="#20140d"/><circle cx="${n+.6}" cy="${e-.8}" r=".55" fill="#fff"/>`,LM=(n,e,t,i)=>`<path d="M${n-t} ${e}Q${n} ${e+1.4} ${n+t} ${e-.6}Q${n+t*.6} ${e+i} ${n} ${e+i}Q${n-t*.7} ${e+i} ${n-t} ${e}Z" fill="#fff" stroke="#6b2a1c" stroke-width="1.1" stroke-linejoin="round"/>`,di=(n,e)=>xt(`M${n-2.2} ${e+1}Q${n} ${e-2.2} ${n+2.2} ${e+1}`,1.7),Ls={bomber:n=>`${n==="pleased"?di(112,51)+di(121.5,51):ui(112,51)+ui(121.5,51)}${xt("M108.8 47.6Q111.500 45.900 114.500 47.200",1.6,"#8a5a18")}${xt(n==="beaten"?"M119.500 47.200Q122 46.800 124.500 48":"M119 46.200Q122 43.900 125 46",1.6,"#8a5a18")}${xt("M118 52.500Q119.800 55 117.300 55.400",1.1,"#C08A62")}${n==="beaten"?xt("M112 59.700Q117 60.600 121 58.700",1.6,"#6b2a1c"):LM(116.5,57.6,n==="pleased"?6.2:5.4,n==="pleased"?5:4)}<circle cx="108" cy="55.500" r="2" fill="#E59B78" opacity=".55"/>`,surgeon:n=>`${ui(114,55.5,1.5,1.9)}${ui(126,55.5,1.5,1.9)}<g fill="#DDE9F5" fill-opacity=".28" stroke="#0d0a08" stroke-width="1.700"><rect x="108.800" y="50" width="10" height="8.600" rx="2.800"/><rect x="121.200" y="50" width="9.600" height="8.600" rx="2.800"/></g>${xt("M118.800 53.200H121.200M108.800 53L104.500 52",1.7,"#0d0a08")}${xt("M120.500 58.500Q122.500 61.200 119.800 61.500",1.1,"#4a2a17")}${xt(n==="pleased"?"M114.500 64.300Q120 68 125.500 63.800":n==="beaten"?"M116 65.400H124":"M116 64.800Q120 66.900 124 64.600",1.6,"#2d150b")}`,shaper:n=>`${n==="pleased"?di(108.5,55.5)+di(118.5,55.5):`<ellipse cx="108.500" cy="55" rx="3" ry="2.200" fill="#fff"/><ellipse cx="118.500" cy="55" rx="3" ry="2.200" fill="#fff"/><circle cx="110" cy="55" r="1.700" fill="#20140d"/><circle cx="120" cy="55" r="1.700" fill="#20140d"/>${xt("M105.300 54.200Q108.500 51.600 111.500 54.200M115.400 54.200Q118.500 51.600 121.500 54.200",1.3)}`}${xt(n==="beaten"?"M106 51H111M116 51H121":"M105.500 51Q108.500 49.200 111.500 50.600M115.500 50Q119 47.600 122 49.800",1.4,"#2A1710")}${xt("M114 57.500Q115.800 60 113.200 60.300",1.1,"#8f5c38")}${xt(n==="beaten"?"M109.500 64.300Q113 64.800 117 63.800":n==="pleased"?"M107.500 62.500Q114 68 119.500 61.500":"M108.500 64Q114.500 65.800 119 61.500L120.200 61",1.7,"#7c2f22")}`,scrambler:n=>`${n==="pleased"?di(125.5,78)+di(136.5,78):`${ui(125.5,78.3,1.8,1.7)}${ui(136.5,78.3,1.8,1.7)}${xt("M122.500 77H128.700M133.500 77H139.700",1.9,"#6b4022")}`}${xt("M130.500 79Q133 82.500 129.800 82.700",1.2,"#6b4022")}${n==="beaten"?xt("M127 87.600Q131 87 135 87.300",1.7,"#C08B69"):`<path d="${n==="pleased"?"M124.200 85.200Q131.500 87 138.300 84.200Q136.500 92.300 131 92.200Q125.800 91.800 124.200 85.200Z":"M125.600 86.200Q131.300 87.700 136.800 85.200Q135 90.600 131 90.500Q127 90.200 125.600 86.200Z"}" fill="#5b1713" stroke="#C08B69" stroke-width=".9" stroke-linejoin="round"/>${xt(n==="pleased"?"M126 86.900Q131.500 88.300 136.800 86":"M127.200 87.300Q131.300 88.300 135.300 86.500",1.7,"#fff")}`}`,veteran:n=>`${n==="pleased"?di(94.5,55)+di(106,55):ui(94.5,55,1.5,1.9)+ui(106,55,1.5,1.9)+xt("M92.200 53.200Q94.500 51.700 96.800 53M103.700 53Q106 51.700 108.300 53.200",1.1)}${xt("M91.500 50.700Q94.500 49 97 50.300M103.500 50.300Q106 49 109 50.700",1.3,"#9aa0a3")}${xt("M89.500 55.800L87.900 54.800M89.600 57.600L88 58M111 55.800L112.600 54.800M110.900 57.600L112.500 58",.9,"#B08660")}${xt("M100.500 57Q102.300 59.800 99.600 60",1.1,"#B08660")}${xt(n==="beaten"?"M96 64.300H105":n==="pleased"?"M94 62.500Q100.500 68 107 62.500":"M95 63.300Q100.500 66.700 106 63.300",1.9,"#A8433A")}<circle cx="92.300" cy="60" r="2.100" fill="#DE9A7C" opacity=".5"/><circle cx="109.300" cy="60" r="2.100" fill="#DE9A7C" opacity=".5"/>`},fi=(n,e,t,i,s)=>{const r=e[0]-n[0],a=e[1]-n[1],l=Math.hypot(r,a)||1,o=-a/l,c=r/l,u=d=>d.toFixed(1);return`<path fill="${s}" d="M${u(n[0]+o*t)} ${u(n[1]+c*t)}A${t} ${t} 0 0 1 ${u(n[0]-o*t)} ${u(n[1]-c*t)}L${u(e[0]-o*i)} ${u(e[1]-c*i)}A${i} ${i} 0 0 1 ${u(e[0]+o*i)} ${u(e[1]+c*i)}Z"/>`},St=(n,e,t)=>n.slice(1).map((i,s)=>fi(n[s],i,e[s],e[s+1],t)).join(""),Ds=(n,e,t=1)=>`<path d="M${n}L${e}" stroke="#2b2b2b" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="${e[0]}" cy="${e[1]}" rx="${7*t}" ry="${4.6*t}" fill="#1b1b1b"/>`,Fn=(n,e,t=1,i="#f4f1e8")=>`<path fill="${i}" d="M${n-6*t} ${e-6}h${10*t}q${12*t} 3 ${13*t} 9h${-23*t}z"/>`,$u={bomber(n){const e="#EDC4A0",t="#D2A17A";return`
  ${Ds([64,52],[150,34],1.35)}
  ${St([[88,152],[74,198],[80,240]],[15,11,7],"#D3CCBB")}${St([[108,152],[122,196],[134,232]],[16,12,7],"#F3EEE2")}
  ${Fn(80,250,-1)}<g transform="rotate(38 136 240)">${Fn(134,246,1)}</g>
  ${St([[122,88],[98,64],[70,54]],[12,9,7],t)}
  <path fill="#D9541E" d="M72 86Q82 74 104 74Q128 74 134 90Q132 124 124 156Q100 166 76 156Q74 120 72 86Z"/><path fill="#A93E12" d="M112 74Q130 76 134 90Q132 124 124 156Q116 160 108 160Q120 120 112 74Z"/>
  ${St([[80,92],[56,76],[64,54]],[13,10,7.5],e)}<circle cx="66" cy="53" r="9.5" fill="#fff"/>
  ${fi([106,72],[110,58],9,9,t)}<ellipse cx="113" cy="46" rx="15" ry="18" fill="${e}"/><path fill="${t}" d="M103 57q9 11 20 2q-3 9 -11 9q-8 -2 -9 -11z"/>
  <path fill="#C9922E" d="M98 44Q88 60 96 84Q100 90 103 82Q100 64 106 52Z"/><path fill="#E0AE45" d="M97 48Q95 23 114 24Q131 25 129 41Q112 35 105 50Q101 54 97 48Z"/><path fill="#fff" d="M98 38Q112 30 129 38L146 41Q147 45 142 45L128 43Q112 37 99 44Z"/>${Ls.bomber(n)}`},surgeon(n){const e="#7A4A2C",t="#5E3820",i="#1F4E8C",s="#163A6B";return`
  ${Ds([118,152],[158,246],.9)}<circle cx="170" cy="248" r="3.6" fill="#fff"/>
  ${St([[86,150],[78,198],[74,240]],[12,9,6],"#1D232C")}${St([[102,150],[106,198],[104,240]],[13,9.5,6],"#2C3440")}${Fn(76,250)}${Fn(106,250)}
  ${St([[112,94],[122,124],[118,150]],[9,7,5.5],s)}
  <path fill="${i}" d="M80 88Q92 76 110 82Q122 88 118 104Q112 130 108 156Q94 162 78 154Q74 116 80 88Z"/><path fill="${s}" d="M80 88Q76 116 78 154Q84 158 90 158Q82 124 90 82Z"/>
  ${St([[94,94],[106,126],[118,150]],[10,7.5,5.5],i)}<circle cx="118" cy="151" r="7" fill="#fff"/>
  ${fi([104,82],[113,68],8,7.5,i)}<g transform="rotate(16 120 54)"><path fill="#17120f" d="M103 48Q103 64 109 66L112 52Z"/><ellipse cx="119" cy="55" rx="13" ry="16.5" fill="${e}"/><path fill="${t}" d="M110 64q8 9 18 3q-6 8 -12 5z"/><path fill="#F4F1E8" d="M103 48Q103 30 120 31Q135 32 134 45L150 49Q150 53 144 53L132 49Q116 45 103 50Z"/>${Ls.surgeon(n)}</g>`},shaper(n){const e="#C98F62",t="#A8714A",i="#0E8074",s="#0A5F56";return`
  ${Ds([140,84],[186,40],1.15)}
  ${St([[84,154],[62,196],[50,236]],[14,13,13],"#CBBE9F")}${St([[104,152],[116,198],[110,238]],[15,14,14],"#EADFC8")}${Fn(48,250,-1,"#7A4A28")}${Fn(110,250,1,"#7A4A28")}
  ${St([[118,92],[134,98],[140,84]],[11,8,6],s)}
  <path fill="${i}" d="M76 92Q90 74 114 80Q130 88 122 108Q114 132 112 158Q96 166 76 158Q70 122 76 92Z"/>
  <g stroke="#F2C14E" stroke-width="4" fill="none" opacity=".95"><path d="M76 108Q98 98 122 106M74 126Q96 118 116 124M75 144Q96 138 113 142"/></g><path fill="${s}" opacity=".55" d="M76 92Q70 122 76 158Q82 162 88 162Q78 124 88 82Z"/>
  ${St([[88,94],[112,112],[139,86]],[12,9,6],i)}${fi([126,98],[139,86],7,6,e)}<circle cx="141" cy="83" r="8" fill="#fff"/>
  <path fill="#2A1710" d="M100 46Q84 60 84 88Q80 104 90 108Q100 100 101 84Q106 70 108 52Z"/>${fi([102,80],[108,66],8,7.5,t)}<ellipse cx="112" cy="54" rx="13" ry="16.5" fill="${e}"/><path fill="#2A1710" d="M98 42Q97 62 102 68Q106 54 114 44Z"/>
  <path fill="#F4F1E8" d="M98 44Q100 26 113 26Q126 26 127 44Z"/><path fill="#DCD5C3" d="M88 47Q112 35 138 47Q136 53 112 47Q90 53 88 47Z"/><path d="M98 43Q113 37 127 43" stroke="${i}" stroke-width="4" fill="none"/>${Ls.shaper(n)}`},scrambler(n){const e="#A86F48",t="#875433",i="#8A3FA0";return`
  <path fill="#F1E6CD" d="M6 252Q60 236 110 246Q160 236 196 252V262H6Z"/>
  ${Ds([128,176],[160,240],1.05)}
  ${St([[70,170],[92,204],[66,240]],[15,12,7],"#29352C")}${St([[84,170],[118,200],[112,242]],[16,12,7],"#3B4A3E")}${Fn(68,250,1,"#B9A98C")}${Fn(114,250,1,"#B9A98C")}
  ${St([[118,112],[132,146],[128,174]],[10,8,6],t)}
  <path fill="${i}" d="M66 122Q84 92 116 98Q130 104 122 124Q104 152 94 180Q76 186 60 174Q58 148 66 122Z"/><path fill="#65297A" d="M66 122Q58 148 60 174Q66 179 74 181Q68 146 84 106Z"/>
  ${fi([102,112],[114,138],12,10,i)}${St([[114,138],[127,174]],[8.5,6],e)}<circle cx="128" cy="176" r="8" fill="#fff"/>
  ${fi([110,100],[124,86],8.5,8,t)}<g transform="rotate(22 132 74)"><path fill="#1E1511" d="M113 70Q111 86 119 90L122 72Z"/><ellipse cx="131" cy="75" rx="14" ry="17" fill="${e}"/><path fill="${t}" d="M122 86q8 7 18 1q-6 8 -12 6z"/><path fill="#1E1511" d="M122 84Q128 95 138 91Q144 87 145 80Q138 86 131 84Z"/><path fill="#E9B949" d="M113 66Q115 48 132 48Q147 49 147 66Z"/><path fill="#C8962B" d="M106 74Q112 62 130 62Q150 62 156 72Q154 77 131 70Q112 72 106 74Z"/>${Ls.scrambler(n)}</g>
  <g fill="#F1E6CD"><circle cx="172" cy="214" r="5"/><circle cx="184" cy="196" r="4"/><circle cx="176" cy="180" r="3"/><circle cx="190" cy="218" r="3.4"/><circle cx="166" cy="198" r="3"/><circle cx="192" cy="176" r="2.4"/></g><circle cx="186" cy="160" r="4.4" fill="#fff"/>`},veteran(n){const e="#E8C29B",t="#CBA078",i="#B98A1F",s="#8C6A1B";return`
  ${St([[86,152],[82,198],[78,240]],[14,10.5,7],"#443729")}${St([[104,152],[114,196],[124,240]],[14,10.5,7],"#5A4A3B")}${Fn(76,250,-1,"#2b211a")}${Fn(126,250,1,"#2b211a")}
  ${Ds([146,152],[154,248],1)}
  ${St([[78,94],[60,122],[78,146]],[11,9,7],"#B98A1F")}
  <path fill="${i}" d="M70 90Q84 76 98 78Q118 76 126 92Q128 126 120 160Q98 168 74 160Q68 124 70 90Z"/><path fill="${s}" d="M108 78Q120 78 126 92Q128 126 120 160Q112 164 104 164Q118 122 108 78Z"/><path fill="#F6F1E2" d="M88 78Q98 88 109 78L106 70H91Z"/><path d="M99 86V162" stroke="#5E4709" stroke-width="2.4"/><path d="M76 132h16M107 132h14" stroke="#5E4709" stroke-width="2.4" stroke-linecap="round"/>
  ${St([[120,94],[140,120],[146,148]],[11,9,7],s)}<circle cx="146" cy="150" r="8" fill="${e}"/><circle cx="80" cy="147" r="7.5" fill="${e}"/>
  <circle cx="79.500" cy="52.500" r="6.800" fill="#CDD1D3"/><path d="M75.500 50.500Q79 48 83 50.500M75 54Q79 52 83.500 54.500" stroke="#AEB4B7" stroke-width="1" fill="none"/>${fi([98,78],[99,66],7.5,7.5,t)}<path fill="#D9DBDC" d="M83 43Q81.500 53 85.500 60L92 60V43ZM117 43Q118.500 50 115.500 56L110 56V43Z"/><ellipse cx="100.500" cy="54.500" rx="13.600" ry="15.800" fill="${e}"/><path fill="${t}" d="M91 66.500q9 6.500 19 0q-3.500 6.500 -9.500 6.500q-6 0 -9.500 -6.500z" opacity=".55"/><ellipse cx="87.300" cy="56.500" rx="2.500" ry="3.700" fill="${e}"/><path d="M87.800 54.800Q86.200 56.500 87.600 58.300" stroke="#B08660" stroke-width=".9" fill="none"/><circle cx="87.300" cy="61.300" r="1.150" fill="#F2C14E"/><path fill="#E3E5E6" d="M88 45Q88.500 50 91.500 52.500Q95 48 104 46.500L104 43Z"/><path fill="#3E4A57" d="M83 44Q84 26 102 26Q119 27 118 43Z"/><path fill="#2C3641" d="M82 45Q100 36 122 44Q128 48 124 50Q102 43 84 49Z"/>${Ls.veteran(n)}`}},DM=(n,e="normal")=>`<svg viewBox="0 0 200 262" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${cn[n].name}"><ellipse cx="100" cy="252" rx="84" ry="8" fill="#0A0A0A" opacity=".18"/>${$u[n](e)}</svg>`,IM={bomber:[115,46],surgeon:[121,52],shaper:[112,50],scrambler:[128,74],veteran:[100,48]},ri=(n,e=36,t="normal",i=!0)=>{const[s,r]=IM[n];return`<svg viewBox="${s-25} ${r-24} 50 50" width="${e}" height="${e}" style="border-radius:50%;display:block;flex:none;background:${yi[n].tint};${i?`box-shadow:0 0 0 2.5px ${yi[n].col}`:""}" role="img" aria-label="${cn[n].first}">${$u[n](t)}</svg>`},NM=(n,e=150,t=210)=>{const i=yi[n],s=cn[n].carry[0],r=96,a=(t-6)/262,l=d=>e/2+d*a,o=d=>t-(d-r)*a,c=d=>{let h="";for(let p=0;p<=30;p++){const g=Math.max(r/s,p/30);h+=(p?"L":"M")+l(-d*Math.sin(Math.PI*g)*(.55+.75*g)).toFixed(1)+" "+o(s*g).toFixed(1)}return h},u=[200,250,300].map(d=>`<path d="M8 ${o(d)}Q${e/2} ${o(d)-7} ${e-8} ${o(d)}" stroke="#16241C" stroke-opacity=".20" fill="none"/><text x="9" y="${o(d)-3}" class="yd">${d}</text>`).join("");return`<svg viewBox="0 0 ${e} ${t}" width="100%" height="100%" aria-hidden="true"><path d="M${l(-13)} ${o(120)}Q${l(-24)} ${o(230)} ${l(-22)} ${o(372)}H${l(22)}Q${l(24)} ${o(230)} ${l(13)} ${o(120)}Z" fill="#97BE66" opacity=".55"/>${u}${i.alt?`<path d="${c(i.alt)}" stroke="${i.col}" stroke-width="3" fill="none"/>`:""}<path d="${c(i.curve)}" stroke="${i.col}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M${l(0)} ${o(s)}V${o(s+i.run)}" stroke="${i.col}" stroke-width="3" stroke-dasharray="1.5 5" stroke-linecap="round"/><circle cx="${l(0)}" cy="${o(s)}" r="4.5" fill="#fff" stroke="${i.col}" stroke-width="2.5"/></svg>`},UM=(n,e=150,t=44)=>{const i=yi[n],s=cn[n].carry[0],r=cn[n].peak.woods,a=(e-16)/345;return`<svg viewBox="0 0 ${e} ${t}" width="100%" height="100%" aria-hidden="true"><path d="M4 ${t-5.5}H${e-4}" stroke="#16241C" stroke-opacity=".3"/><path d="M${8+190*a} ${t-6}v-${29*a*1.8}" stroke="#6b4a30" stroke-width="2"/><ellipse cx="${8+190*a}" cy="${t-6-29*a*1.55}" rx="6" ry="${29*a*.6}" fill="#5E7F4A" opacity=".55"/><path d="M8 ${t-6}Q${8+s*a*.58} ${t-6-r*a*3.6} ${8+s*a} ${t-6}" fill="none" stroke="${i.col}" stroke-width="2.6"/><path d="M${8+s*a} ${t-6}h${i.run*a}" stroke="${i.col}" stroke-width="2.6" stroke-dasharray="1.5 4" stroke-linecap="round"/></svg>`},FM=(n,e=116)=>{const t=yi[n],i=cn[n].miss.woods.arrows,s=[0,26,38,50],r=(a,l)=>{const o=i[l];return o?`<g transform="rotate(${a} 60 60)"><path d="M60 47V${60-s[o]+7}" stroke="${t.col}" stroke-width="${o===1?3:7}" stroke-linecap="round"/><path d="M${60-(o===1?5:9)} ${60-s[o]+9}L60 ${60-s[o]-3}L${60+(o===1?5:9)} ${60-s[o]+9}Z" fill="${t.col}"/></g>`:""};return`<svg viewBox="0 0 120 120" width="${e}" height="${e}" aria-hidden="true"><circle cx="60" cy="60" r="58" fill="#C5D8A8"/><circle cx="60" cy="60" r="11" fill="#fff" stroke="#16241C" stroke-width="1.5"/><path d="M60 62V48l7 3-7 3" stroke="#16241C" stroke-width="1.5" fill="#FFD94A"/>${r(0,"long")}${r(180,"short")}${r(-90,"left")}${r(90,"right")}</svg>`};function OM(n,e,t,i=-1,s=null){const r=n.map((l,o)=>({x:l.x+(o%2?.5:-.5),y:l.y})),a=l=>{l.x=Math.min(t[2],Math.max(t[0],l.x)),l.y=Math.min(t[3],Math.max(t[1],l.y))};r.forEach(a);for(let l=0;l<400;l++){let o=!1;if(s)for(const[c,u]of r.entries()){let d=u.x-s.x,h=u.y-s.y;const p=Math.hypot(d,h);if(p>=31)continue;o=!0,Math.abs(d)<1&&(d=c%2?1:-1,h=.2);const g=Math.hypot(d,h),x=Math.max(.5,31.5-p)/g;u.x+=d*x,u.y+=h*x*(l>60?-1:1),a(u)}for(let c=0;c<r.length;c++)for(let u=c+1;u<r.length;u++){const d=r[c],h=r[u];let p=h.x-d.x,g=h.y-d.y;const x=Math.hypot(p,g);if(x>=e)continue;o=!0,x<.01&&(p=1,g=.3);const m=(e+.6-x)/2/(x<.01?1:x),f=c===i?.2:u===i?1.8:1,_=2-f;d.x-=p*m*f*1.2,d.y-=g*m*f,h.x+=p*m*_*1.2,h.y+=g*m*_,a(d),a(h),(Math.hypot(h.x-d.x,h.y-d.y)<.5||Math.abs(h.y-d.y)<2&&(d.x===h.x||d.x===t[0]||d.x===t[2]))&&(h.y+=e*.4*(h.y+e>t[3]?-1:1),a(h))}if(!o)break}return r}const Js=n=>n===0?"E":n>0?`+${n}`:`${n}`,Vu=n=>n.charAt(0).toUpperCase()+n.slice(1),Wu=["first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth"],BM={[-3]:"Albatross",[-2]:"Eagle",[-1]:"Birdie",0:"Par",1:"Bogey",2:"Double bogey"},Xu=(n,e)=>n===1?"Hole in one":BM[n-e]??`${n} strokes`,qu={tee:"On the tee",fairway:"On the fairway",rough:"In the rough",sand:"In the sand",trees:"In the trees",fringe:"On the fringe",green:"On the green",water:"In the water",holed:"Holed"},kM=n=>n<20?`${Math.max(1,Math.round(n*3))} ft`:`${Math.round(n)}`,js=n=>Yu(Math.round(n*36)),Yu=n=>n%12?n<12?`${n} in`:`${Math.floor(n/12)} ft ${n%12} in`:`${n/12} ft`,gh=(n,e,t)=>{const i=n.shots[0].yards[t];return e?Yu(Math.max(0,Math.round(n.totals[t]*36)-Math.round(i*36))):js(i)},kl=n=>`Double par is the limit, so the hole ends as ${Zu(n.holeScore)}.`,Zu=n=>n===8||n===11||n===18?`an ${n}`:`a ${n}`;function zM(n){const e=n.rival;if(!e||!n.me.finished||e.finished||e.holeIndex<0)return null;const t=n.course.length-e.holeIndex,i=n.me.total-e.scores.reduce((r,a)=>r+a,0),s=e.strokesOnHole;return{need:t>1?`Rival needs ${i} or fewer for the last ${t} holes to tie`:i-s===1?"Rival must hole this shot to tie":`Rival needs ${Zu(i)} or better to tie`,now:`${t>1?`On hole ${e.holeIndex+1}`:"On the last hole"}, ${s?`${s} stroke${s===1?"":"s"} so far`:"on the tee"}.`}}const HM=(n,e,t)=>{const i=e-n,s=t?"ends the run":"loses the match";return`Timeout ${n} of ${e}. ${i>1?`The ${Wu[e-1]} one ${s}.`:`One more ${s}.`}`},Ku=n=>{const e=Math.abs(n.down),t=Math.abs(n.right),i=e>2.4?"steep ":e<1.3?"gentle ":"";return`${e>.5?`${i}${n.down>0?"downhill":"uphill"}`:"level"}, ${t>.4?`breaks ${t>2.4?"hard ":""}${n.right>0?"right":"left"}`:"straight"}`};function GM(n,e){if(!n.mph)return"no wind";const t=((n.toward-e)%360+540)%360-180,i=Math.abs(t);return i<25?"behind you":i>155?"in your face":`from the ${t>0?"left":"right"}`}function $M(n,e){const t=n.me,i=n.options[0]?.kind==="putt",s=t.strokesOnHole,r=t.toPin;if(n.playoff){const a=cn[n.golfer].first;return{title:n.playoff.shot===1?`Your shot with ${a}. Pick a shot.`:`Now with ${a}. Pick a shot.`,sub:"Closest total wins."}}if(i){const a=Xu(s+1,e).toLowerCase(),l=n.options[0].feet??Math.round(r*3);return{title:`Putt for ${s+1>e+2?`a ${s+1}`:a}. Pick a shot.`,sub:`${l} feet to the hole${t.lie==="fringe"?", from the fringe":""}.`}}return{title:s===0?"Your tee shot. Pick a shot.":r<45?"Get it close. Pick a shot.":`Your ${Wu[s]??`${s+1}th`} shot. Pick a shot.`,sub:s===0?`On the tee. ${Math.round(r)} yd straight to the pin.`:`${Math.round(r)} yd to the pin. ${qu[t.lie]??""}.`}}const VM=(n,e)=>e.clubType&&e.kind!=="putt"?`${cn[n.golfer].miss[e.clubType].text}.`:"";function xa(n){const e=n.result,t=Jt[n.hole];return n.holeScore!==null?n.pickedUp&&!e.holed?`Picked up: ${n.holeScore} on ${t.name}`:`${Xu(n.holeScore,t.par)} on ${t.name}`:e.end==="water"?`In the ${e.splash&&ms(n.hole).waterNoun(e.splash[0],e.splash[1])||"water"}, +1`:e.end==="drop"?"Dropped, +1":qu[e.lie]??"At rest"}const WM=(n,e,t)=>{const i=Math.atan2(t[0]-e[0],t[1]-e[1])-Math.atan2(e[0]-n[0],e[1]-n[1]);return Math.atan2(Math.sin(i),Math.cos(i))};function XM(n,e,t){const i=n.option,s={...n.result,text:n.result.text.replace(" and kept going.",".").replace(", one penalty stroke.",".")},r=ms(n.hole),a=i.area.heading*Math.PI/180,l=Math.sin(a),o=Math.cos(a),c=[s.finish[0]-i.target[0],s.finish[1]-i.target[1]],u=c[0]*o-c[1]*l,d=(s.finish[0]-e[0])*l+(s.finish[1]-e[1])*o;if(i.kind==="tapin"||i.kind==="drop"||s.end==="water")return s.text;if(i.kind==="putt"){const v=i.slope?.down??0,S=i.name==="Give it a run",P=(s.finish[0]-e[0])*o-(s.finish[1]-e[1])*l,T=Math.abs(P)>.4?` on the ${P>0?"right":"left"}`:"";return s.holed?`${v>.5?"Rolled downhill":v<-.5?"Climbed the slope":S?"Held its line":"Rolled up gently"} and dropped in.`:d>.15?`${v>.5?"Ran downhill":S?"Held its line":"Rolled on"} and went past the hole${T}.`:`${v<-.5?"Slowed on the slope":"Lost pace"} and stopped short of the hole${T}.`}if(s.holed)return s.text;const h=s.ground.length>1?Math.hypot(s.ground.at(-1)[0]-s.ground[0][0],s.ground.at(-1)[1]-s.ground[0][1]):0,p=s.flight.map(v=>r.waterNoun(v[0],v[1])&&r.lieAt(v[0],v[1])==="water"?r.waterNoun(v[0],v[1]):"").find(Boolean);if(i.kind==="chip"||i.kind==="pitch"){if(s.lie==="sand"||s.lie==="trees")return s.text;const v=p?`Popped over the ${p}`:i.kind==="pitch"?"Floated up":"Chipped it low";return s.lie!=="green"?`${v}, but it ${d>0?"ran through":"stopped before"} the green.`:d>1?`${v} and ran past the flag.`:d<-1?`${v} and stopped short of the flag.`:`${v} and settled beside the flag.`}if(!s.onTarget)return s.text.replace(" and finished in the rough.",", into the long grass.").replace(/, (\d+ (ft|yd)|inches) away\.$/,".");const g=t.toward*Math.PI/180,x=t.mph>=5&&!/under most/.test(i.wind??""),m=Math.cos(g-a),f=Math.sin(g-a),_=i.curve==="draw"?-1:i.curve==="fade"?1:0,y=WM(n.from,s.finish,e),b=s.brushedTrees?"Clipped a branch":p?`Carried the ${p}`:i.clears.length?"Cleared the trees":_?Math.abs(y)>.2&&Math.sign(y)===_&&n.pinBefore>200?`${_<0?"Drew":"Faded"} round the corner`:`${_<0?"Drew in from the right":"Faded in from the left"}`:i.peak>=38?"Flew high":i.peak<20?"Stayed low":"Flew straight",A=x?Math.abs(f)>.6?_?Math.sign(f)===_?"helped round by the wind":"held up by the wind":Math.sign(f)===Math.sign(u)&&Math.abs(u)>2?`nudged ${f>0?"right":"left"} by the wind`:"held its line in the crosswind":m>.7?"with the wind behind it":m<-.7?"into the wind":"":"",M=s.lie==="green"?h>6?`ran up ${Math.abs(d)<4?"beside":d>0?"past":"towards"} the flag`:"landed softly on the green":h>14?"ran on down the hole":h<5?"stopped where it landed":"took a short hop forward";return s.lie==="green"||!A?`${b} and ${M}.`:`${b}, ${A}.`}const oa=n=>{if(n.option.kind==="drop")return"Dropped, +1";const e=n.option.feet??Math.round(n.pinBefore*3);return n.option.kind==="tapin"?"Tapped in":n.result.holed?`Rolls in the ${e}-footer`:`Missed from ${e} ft`};function Qu(n){const e=Jt[n],t=e.centreline,i=t[1],s=t[t.length-1],r=Math.atan2(i[0]-t[0][0],i[1]-t[0][1]),a=Math.atan2(s[0]-i[0],s[1]-i[1])-r,l=e.elevation.at(-1).z-e.elevation[0].z,o=[t.length>2&&Math.abs(a)>.14?`Bends ${a>0?"right":"left"}`:"Straight"];o.push(l>6?"uphill":l<-6?"downhill":"fairly level");const c=e.water.length?e.water.some(u=>u.w)?"creek in play":"pond in play":e.bunkers.length?`${e.bunkers.length} bunker${e.bunkers.length>1?"s":""}`:"no sand, no water";return`${o.join(", ")}. ${Vu(c)}.`}function qM(n){const e=n.result?.winner===n.seat?n.rival:n.me,t=e===n.me?n.rival:n.me,i=n.course.length,s=e.finished?0:i-e.holeIndex;return{by:e.total+s-t.total,left:s,least:s>0}}function YM(n,e){const t=n.result,i=e?"Rival":"You";switch(t.reason){case"left":return e?"Your rival left the match.":"You left the match.";case"timeouts":return`${i} ran out of time three times.`;case"playoff":{const s=n.playoff?.rounds.at(-1);return s?`Level after ${n.course.length} holes. Swap playoff: ${`you ${js(s.totals[n.seat])}, rival ${js(s.totals[1-n.seat])}`}.`:"Won in the playoff."}case"countback":return`Level after the playoff. ${e?"You":"Rival"} had the better score on the last hole that differed.`;case"lots":return"Level on everything. Decided by drawing lots.";default:{if(e===null||!n.rival)return"";const s=qM(n),r=`${s.least?"at least ":""}${s.by} stroke${s.by===1?"":"s"}`;return`${e?`Your rival is ${r} behind`:`You are ${r} behind`}${s.left>1?`, ${s.left} holes not finished`:s.left?", last hole not finished":""}.`}}}function ZM(n,e){if(e===null||!n.rival||n.result.reason!=="score"&&n.result.reason!=="clinched")return"";const t=n.me.scores,i=n.rival.scores;let s=-1,r=0;for(let a=0;a<Math.min(t.length,i.length);a++){const l=r;r+=e?i[a]-t[a]:t[a]-i[a],r>0&&l<=0?s=a:r<=0&&(s=-1)}return s<0?"":`Hole ${s+1}, ${Jt[n.course[s].id].name}, put ${e?"you":"your rival"} ahead for good: you ${t[s]}, rival ${i[s]}.`}const Ju="ABCD",Ye=n=>n.toFixed(1),ju=(n,e,t,i,s)=>`<circle cx="${Ye(n)}" cy="${Ye(e)}" r="${Ye(s?t*1.14:t)}" fill="${s?"#0F4A32":"#F6F1E4"}" stroke="${s?"#B4FF00":"#16241C"}" stroke-width="${s?2.2:.8}"/><text x="${Ye(n)}" y="${Ye(e+t*.38)}" text-anchor="middle" font-size="${Ye(t*1.12)}" font-weight="800" fill="${s?"#fff":"#16241C"}">${Ju[i]}</text>`;function KM(n){const e=n.w/n.h,t=n.opts.map(r=>{const a=ku(n.frame,e,r.target[0],r.target[1]);return{x:a[0]*n.w,y:a[1]*n.h}}),i=n.big?16:8.5,s=t.reduce((r,a)=>r+a.x,0)/(t.length||1)<n.w*.62?1:-1;return{spots:t,at:OM(t.map(r=>({x:r.x+s*(n.big?46:22),y:r.y})),n.big?48:17,[i+1,i+(n.big?78:1),n.w-i-1,n.h-i-(n.big?96:1)],n.sel)}}function ed(n){const{w:e,h:t,big:i}=n,s=e/t,r=(x,m)=>{const f=ku(n.frame,s,x,m);return[f[0]*e,f[1]*t]},a=t/n.frame.span,l=Jt[n.hole],o=r(...n.pin),c=r(...n.ball);let u="";const d=(x,m,f,_=12)=>`<text x="${Ye(x)}" y="${Ye(m)}" text-anchor="middle" font-size="${_}" font-weight="800" fill="#F6F1E4" stroke="#16241C" stroke-width="3" paint-order="stroke">${f}</text>`;if(i){const x=Math.hypot(n.ball[0]-n.pin[0],n.ball[1]-n.pin[1]);for(const _ of x>140?[100,200,300,400,500]:[25,50,100]){if(_>x+40)continue;const y=c[0]-o[0],b=c[1]-o[1],A=Math.atan2(b,y),M=_*a,v=T=>`${Ye(o[0]+Math.cos(A+T)*M)} ${Ye(o[1]+Math.sin(A+T)*M)}`,S=Math.min(.6,90/M);u+=`<path d="M${v(-S)}A${Ye(M)} ${Ye(M)} 0 0 1 ${v(S)}" stroke="#fff" stroke-width="1.6" stroke-dasharray="1 5" stroke-linecap="round" fill="none"/>`;const P=[o[0]+Math.cos(A+S)*M,o[1]+Math.sin(A+S)*M];u+=d(Math.min(e-18,Math.max(18,P[0])),P[1]+14,`${_}`,11.5)}const m=ms(n.hole),f=new Set;for(const _ of l.water){const y=_.p.reduce((v,S)=>[v[0]+S[0]/_.p.length,v[1]+S[1]/_.p.length],[0,0]),b=_.w?_.p[_.p.length>>1]:y,A=Vu(m.waterNoun(b[0],b[1])||"water"),M=r(...b);M[0]>20&&M[0]<e-20&&M[1]>80&&M[1]<t-90&&(u+=d(M[0],M[1]+4,A)),f.add(A)}l.bunkers.forEach(_=>{if(f.has("Sand"))return;const y=r(_[0],_[1]);y[0]>24&&y[0]<e-24&&y[1]>84&&(f.add("Sand"),u+=d(y[0],y[1]-_[3]*a-6,"Sand",11.5))})}const{at:h,spots:p}=KM(n);n.opts.forEach((x,m)=>{const f=p[m],_=m===n.sel,y=x.area.heading-n.frame.rot*180/Math.PI;u+=`<ellipse cx="${Ye(f.x)}" cy="${Ye(f.y)}" rx="${Ye(x.area.rw*a)}" ry="${Ye(x.area.rl*a)}" transform="rotate(${Ye(y)} ${Ye(f.x)} ${Ye(f.y)})" fill="${_?"#B4FF00":"#fff"}" fill-opacity="${_?.35:.1}" stroke="${_?"#B4FF00":"#fff"}" stroke-opacity="${_?1:.65}" stroke-width="${i?2:1}"/>`});const g=n.opts[n.sel];if(g){const x=[...g.preview.map(v=>r(v[0],v[1])),r(...g.target)],m=v=>"M"+v.map(S=>`${Ye(S[0])} ${Ye(S[1])}`).join("L"),f=r(...g.landing),_=x.map(v=>Math.hypot(v[0]-f[0],v[1]-f[1])),y=ga(g)?_.indexOf(Math.min(..._)):0,b=m(x),A=y?m(x.slice(y)):"",M=y?m(x.slice(0,y+1)):b;u+=`<path d="${b}" stroke="#0A0A0A" stroke-opacity=".5" stroke-width="${i?6:3.6}" fill="none" stroke-linejoin="round"/><path d="${M}" stroke="#B4FF00" stroke-width="${i?3.4:2}" fill="none" stroke-linejoin="round"/>${A?`<path d="${A}" stroke="#B4FF00" stroke-width="${i?3.4:2}" stroke-dasharray="${i?"6 5":"3 3"}" fill="none"/>`:""}`}if(u+=`<path d="M${Ye(o[0])} ${Ye(o[1])}v${i?-20:-12}" stroke="#fff" stroke-width="1.8"/><path d="M${Ye(o[0])} ${Ye(o[1]-(i?20:12))}l${i?11:7} ${i?4:2.6}l${i?-11:-7} ${i?4:2.6}z" fill="#FF5A36" stroke="#fff" stroke-width=".6"/>`,n.rival){const x=r(...n.rival);u+=`<circle cx="${Ye(x[0])}" cy="${Ye(x[1])}" r="${i?5:3}" fill="#8FC4FF" stroke="#16241C"/>`}return u+=`<circle cx="${Ye(c[0])}" cy="${Ye(c[1])}" r="${i?5.5:3.3}" fill="#fff" stroke="#16241C"/>`,n.opts.map((x,m)=>m).sort((x,m)=>+(x===n.sel)-+(m===n.sel)).forEach(x=>{const m=p[x],f=h[x];u+=`<path d="M${Ye(f.x)} ${Ye(f.y)}L${Ye(m.x)} ${Ye(m.y)}" stroke="${x===n.sel?"#B4FF00":"#F6F1E4"}" stroke-width="${i?1.8:1.1}"/><g ${i?`data-a="pick" data-v="${x}" style="cursor:pointer"`:""}>${i?`<circle cx="${Ye(f.x)}" cy="${Ye(f.y)}" r="24" fill="transparent"/>`:""}${ju(f.x,f.y,i?14:7,x,x===n.sel)}</g>`}),`<svg viewBox="0 0 ${e} ${t}" style="position:absolute;inset:0;width:100%;height:100%;font-family:var(--f)">${u}</svg>`}const QM=147.6;function JM(n){if(!n)return'<div class="tm off"></div>';const e=Math.ceil(n.left/1e3),t=!n.extra&&e<=5;return`<div class="tm ${t?"low":""}" role="timer"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="23.5" fill="none" stroke="${t?"#444":"#D3C9B0"}" stroke-width="4"/><circle cx="26" cy="26" r="23.5" fill="none" stroke="${t?"#fff":n.extra?"#8C6A1B":"#0F4A32"}" stroke-width="4" stroke-dasharray="${(QM*Math.min(1,n.left/n.full)).toFixed(1)} 200"/></svg><span>${e}</span>${n.extra?"<small>extra</small>":""}</div>`}function jM(n){const{view:e}=n,t=e.rival,i=(s,r)=>{const a=r?n.you:n.them,l=n.apart&&!e.playoff?`<small> thru ${s.thru}</small>`:"",o=!r&&n.ready?'<span class="st">Ready</span>':`<span class="m${a&&a.length>6?" w":""}">${a??Js(s.toPar)}</span>${l}`;return`<button class="pl ${r?"":"r"}" data-a="open" data-v="card" aria-label="Open the scorecard">${ri(s.golfer,32)}<div style="${r?"":"text-align:right"}"><b>${r?"You":"Rival"}</b>${o}</div></button>`};return`<div class="top">${i(e.me,!0)}<div id="clk"></div>${t?i(t,!1):`<button class="pl r" data-a="open" data-v="card" aria-label="Open the scorecard"><div style="text-align:right;padding-left:6px"><b>Hole</b><span class="m">${Math.min(e.course.length,e.me.thru+1)}/${e.course.length}</span></div></button>`}</div>`}function ey(n,e){const t=n.toward-e;return`<div class="wind"><svg width="30" height="30" viewBox="0 0 30 30"><circle cx="15" cy="15" r="14" fill="#EAE2CE"/>${n.mph?`<g transform="rotate(${t.toFixed(0)} 15 15)"><path d="M15 25V7M9 12l6-7 6 7" stroke="#1F4E8C" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`:'<circle cx="15" cy="15" r="3" fill="#1F4E8C"/>'}</svg><div><b>${n.mph} mph</b>${GM(n,e)}</div></div>`}function ty(n){const e=n.slope??{down:0,right:0},t=Math.atan2(e.right,e.down)*180/Math.PI;return`<div class="wind"><svg width="30" height="30" viewBox="0 0 30 30"><circle cx="15" cy="15" r="14" fill="#C5D8A8"/>${Math.hypot(e.down,e.right)<.5?'<path d="M8 15h14" stroke="#0F4A32" stroke-width="3" stroke-linecap="round"/>':`<g transform="rotate(${t.toFixed(0)} 15 15)"><path d="M15 24V7M9 12l6-7 6 7" stroke="#0F4A32" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`}</svg><div><b>${n.feet??""} ft</b>${Ku(e).replace(", ","<br>")}</div></div>`}const ny=(n,e)=>`<svg class="sh" viewBox="0 0 16 24"><path d="${n==="draw"?"M8 23Q16 12 7 3":n==="fade"?"M8 23Q0 12 9 3":"M8 23V3"}" stroke="${e?"#B4FF00":"#0F4A32"}" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="${n==="draw"?7:n==="fade"?9:8}" cy="3" r="2.6" fill="${e?"#fff":"#16241C"}"/></svg>`;function iy(n,e,t){const i=n.detail.split(", "),s=o=>o.replace(/\d+/g,c=>`<span class="m">${c}</span>`),r=n.name.length>19;let a,l;return n.kind==="putt"?(a=n.name==="Give it a run"?"Firm, can run past":"Soft, stops close",l=`${s(`${n.feet} ft`)}`):n.kind==="drop"?(a="Then a clear shot",l=n.leaves?`leaves ${s(`${n.leaves}`)}`:""):i.length>2&&i[1].startsWith("lands")?(a=i[0],l=s(i.slice(1).join(", "))):(a=i.slice(0,2).join(", "),a.length>26&&(a=a.replace(" straight","")),l=`${s(`${n.carry}`)} carry, ${n.atPin?ga(n)?`runs ${s(`${n.total-n.carry}`)}`:"at the pin":`leaves ${s(`${n.leaves}`)}`}`),`<button class="t ${t?"on":""} ${r?"long":n.name.length>15?"mid":""}" data-a="pick" data-v="${e}" aria-pressed="${t}"><i>${Ju[e]}</i>${ny(n.curve,t)}<b>${n.name}</b>${r?"":`${a}<br>`}${l}</button>`}function sy(n,e,t){const i=n.options[e],s=$M(n,t),r=n.options.length;let a;if(!i)a=`<h3>${s.title}</h3>${s.sub}<br>Tap one to see where it goes.`;else if(i.kind==="putt")a=`<h3>${i.feet} ft, ${Ku(i.slope??{down:0,right:0})}</h3>${i.name==="Give it a run"?"Firm: holds its line, runs on if it misses.":"Soft: takes the slope, stops near the hole."}`;else{const l=[i.lie,i.wind,VM(n,i).replace(/\.$/,"")].filter(Boolean).map(o=>`${o}.`).join(" ");a=`<h3 class="f${i.facts.join(". ").length>38?" ff":""}">${i.facts.length?`${i.facts.join(". ")}.`:i.kind==="drop"?"Costs one stroke.":"No trouble close to it."}</h3>${l}`}return`<div class="pan"><div class="hd">${a}</div><div class="tiles ${r%2?"odd":""}">${n.options.map((l,o)=>iy(l,o,o===e)).join("")}</div><button class="go" data-a="hit" ${i?"":"disabled"}>${i?"HIT":"Pick a shot"}</button></div>`}const ry=(n,e)=>`<div class="pan slim"><h3>${e?"Hitting":"Waiting for rival"}</h3><p>${n?`You play <b>${n.name}</b>.`:""} ${e?"":"Both shots go together."}</p></div>`,ay=(n,e=zM(n))=>`<div class="pan slim"><h3>${e?e.need:`You finished on ${n.me.total}`}</h3><p>${e?`You finished on ${n.me.total}. ${e.now}`:""}</p><button class="go alt" data-a="open" data-v="card">Scorecard</button></div>`,oy=(n,e)=>`<div class="rz"><div class="rc fl"><h4>${n.option.name}</h4><div class="d"><span id="yd">${e}</span>${n.option.kind==="putt"?"":" yd"}</div></div></div>`,vh=(n,e)=>{const t=n.swing.result,i=n.playoff!==null?n.playoff:n.swing.pickedUp?`${n.swing.holeScore}`:t.holed||n.swing.holeScore!==null?"":kM(t.toPin),s=n.playoff!==null?t.end==="water"?"counts as":"away":n.swing.pickedUp?"strokes":"to the pin";return`<div class="rc"><div class="av">${ri(n.swing.golfer,38,n.mood)}</div><h4>${e}${xa(n.swing)}</h4><p>${n.swing.pickedUp?kl(n.swing):XM(n.swing,n.pin,n.wind)}</p>${i?`<div class="d">${i}<small>${s}</small></div>`:""}</div>`},xh=(n,e)=>`<div class="rs">${ri(n.golfer,32)}<div class="sp"><span>Rival, hole ${n.holeIndex+1}: ${Jt[n.hole].name}</span><b>${n.pickedUp?`Picked up at double par: ${n.holeScore}`:xa(n)}</b></div><div class="m">${e}</div></div>`,td=n=>`<button class="x" data-a="${n}" aria-label="Back"><svg width="22" height="22" viewBox="0 0 22 22"><path d="M14 4L7 11l7 7" stroke="#16241C" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`,_h=(n,e,t)=>`<div class="seg">${t.map(([i,s])=>`<button data-a="${n}" data-v="${i}" class="${i===e?"on":""}" aria-pressed="${i===e}">${s}</button>`).join("")}</div>`,ly=(n,e="")=>`<div class="start"><div class="ttl"><h1>${Uh}</h1><p>Pick the shot. Fewest strokes wins.</p>${e?`<p class="end">${e}</p>`:""}</div><div class="pan"><div class="stk">
 <button class="opt ${n.mode==="1v1"?"on":""}" data-a="mode" data-v="1v1"><div><b>1v1 match</b><span>You and a rival. Same course, same wind.</span></div></button>
 <button class="opt ${n.mode==="tournament"?"on":""}" data-a="mode" data-v="tournament"><div><b>Tournament run</b><span>One round alone, then see the board.</span></div></button>
 ${_h("holes",n.holes,[[6,"6 holes"],[9,"9 holes"]])}${n.mode==="1v1"?_h("level",n.level,[["easy","Easy"],["medium","Medium"],["hard","Hard"]]):""}
 <button class="go" data-a="home" data-v="pick">Choose a golfer</button><div class="row lk"><button data-a="open" data-v="how">How to play</button><button data-a="open" data-v="settings">Settings</button></div></div></div></div>`;function cy(n){const e=cn[n],t=yi[n];return`<div class="sheet pick"><div class="row">${td("home")}<h1>Pick your golfer</h1></div>
 <div class="hero" style="background:${t.tint}"><div class="fig"><q>${e.quote}</q><div>${DM(n)}</div></div><div class="fc"><small>Driver, in yards</small><div class="fw">${NM(n)}</div><div class="hh">${UM(n)}</div></div></div>
 <div class="row"><div class="sp"><div class="role" style="color:${t.col}">${e.title}</div><div class="nm">${e.name}, ${e.age}</div></div><button class="tag big" data-a="home" data-v="detail">More</button></div>
 <div class="fx" style="border-color:${t.col}">${e.facts.map(i=>`<div>${i}</div>`).join("")}</div>
 <div class="who">${Ad.map(i=>`<button data-a="golfer" data-v="${i}" class="${i===n?"on":""}" style="--c:${yi[i].col}">${ri(i,36,"normal",i===n)}<span>${cn[i].title}</span></button>`).join("")}</div><button class="go" data-a="play">Play as ${e.title}</button></div>`}function hy(n){const e=cn[n],t=yi[n];return`<div class="sheet"><div class="row">${td("home-pick")}${ri(n,44)}<div class="sp"><h1 style="font-size:21px;line-height:24px">${e.name}</h1><div class="nm">${e.title}</div></div></div><div class="scr">
 <p class="bd2">${e.background} ${e.look}</p><h2>Best at</h2><p class="bd2">${e.strength}</p><h2>Watch out for</h2><p class="bd2">${e.weakness}</p><h2>Ball flight</h2><p class="bd2">${e.flight}</p>
 <h2>When a shot misses</h2><div class="row" style="align-items:center">${FM(n)}<ul>${["woods","irons","wedges"].map(i=>`<li>${e.miss[i].text}.</li>`).join("")}</ul></div>
 <h2>Carry by club, yards</h2><div class="clubs">${Ed.map((i,s)=>`<div><span>${i}</span><i style="width:${e.carry[s]/330*100}%;background:${t.col}"></i><b class="m">${e.carry[s]}</b></div>`).join("")}</div></div><button class="go" data-a="play">Play as ${e.title}</button></div>`}const uy=n=>`<div class="sheet ctr"><h1>${n}</h1><p>It carries on there, with the clock running. You can bring it to this tab.</p><button class="go" data-a="here">Play here</button></div>`,dy=(n,e)=>`<div class="sheet ctr">${ri(n,96)}<h1>${e?"Setting up the course":"Finding a rival"}</h1><p>One moment.</p></div>`;function fy(n,e=!1){const t=(i,s)=>`<div class="vs">${ri(i,52)}<b>${s}</b><span>${cn[i].title}</span></div>`;return`<div class="sheet"><h1>${Uh}</h1><div class="nm">${n.course.length} holes, par ${n.par}</div><div class="row vsr">${t(n.me.golfer,"You")}${n.rival?`<em>v</em>${t(n.rival.golfer,"Rival")}`:""}</div><div class="scr"><table class="cr"><tr><th>Hole</th><th></th><th>Par</th><th>Yards</th><th>Wind</th></tr>${n.course.map((i,s)=>`<tr><td>${s+1}</td><td><b>${Jt[i.id].name}</b><small>${Qu(i.id)}</small></td><td>${i.par}</td><td>${Jt[i.id].yards}</td><td>${i.wind.mph?`<svg width="16" height="16" viewBox="0 0 30 30" style="transform:rotate(${i.wind.toward}deg)"><path d="M15 26V5M8 12l7-8 7 8" stroke="#1F4E8C" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg> ${i.wind.mph}`:"0"}</td></tr>`).join("")}</table></div><button class="go" data-a="tee"${e?" disabled":""}>${e?"Walking to the tee":"Tee off"}</button></div>`}function ll(n,e=null){const t=e?.me??n.me.scores,i=e?e.them:n.rival?.scores??null,s=(l,o)=>l===void 0?"<td>-</td>":`<td><span class="${l<o?"bd":l>o?"bo":""}">${l}</span></td>`,r=l=>l.reduce((o,c)=>o+c,0),a=(l,o,c)=>{const u=c&&!e&&!c.finished&&c.strokesOnHole>0?c.strokesOnHole:0;return`<tr><td>${l}</td>${n.course.map((d,h)=>u&&h===o.length?`<td class="on">${u}+</td>`:s(o[h],d.par)).join("")}<td><b>${r(o)+u}${n.result&&c&&!c.finished&&!e?"+":""}</b></td></tr>`};return`<table class="sc"><tr><th>Hole</th>${n.course.map((l,o)=>`<th>${o+1}</th>`).join("")}<th>All</th></tr><tr><th>Par</th>${n.course.map(l=>`<th>${l.par}</th>`).join("")}<th>${n.par}</th></tr>${a("You",t,n.me)}${i?a("Rival",i,n.rival):""}</table><p class="key"><span class="bd">3</span> under par <span class="bo">5</span> over par</p>`}function py(n){const e=n.match,t=e.result,i=t.winner===null?null:t.winner===e.seat,s=n.board;if(e.mode==="tournament"){const c=s?.find(u=>u.you);return`<div class="sheet"><h1>${c?`You finished ${c.rank} of ${s.length}`:"Run ended"}</h1><p class="nm">${c?`${c.total} strokes, ${Js(c.toPar)}`:t.reason==="timeouts"?"You ran out of time three times, so this run does not count.":"You left early, so this run does not count."}</p>${ll(e)}${s?my(s):""}<div class="btns"><button class="go" data-a="again">Play again</button><button class="go alt" data-a="menu">Menu</button></div></div>`}const r=(c,u,d,h,p)=>`<div class="vs">${ri(c,84,d)}<b>${u}</b><strong class="m">${h}${p?"+":""}</strong>${p?"<span>not finished</span>":""}</div>`,a=r(e.me.golfer,"You",i?"pleased":"beaten",e.me.total,!e.me.finished),l=r(e.rival.golfer,"Rival",i?"beaten":"pleased",e.rival.total,!e.rival.finished),o=ZM(e,i);return`<div class="sheet res ${i?"won":""}"><h1>${i?"You win":"Rival wins"}</h1><p class="nm">${YM(e,i)}</p><div class="row vsr">${i?a+l:l+a}</div>${o?`<p class="dec">${o}</p>`:""}${ll(e)}<div class="btns"><button class="go ${i?"win":""}" data-a="again">Rematch</button><button class="go alt" data-a="menu">Menu</button></div></div>`}const Mh=n=>`<tr class="${n.you?"you":""}"><td class="m">${n.rank}</td><td>${ri(n.golfer,26,"normal",!1)}</td><td>${n.you?"You":n.name}</td><td class="m">${n.total}</td><td class="m">${Js(n.toPar)}</td></tr>`,my=n=>`<h2>Local practice board</h2><p class="nm">Other entries are bots.</p>${n[0]&&!n[0].you?`<table class="brd lead">${Mh(n[0])}</table>`:""}<div class="scr"><table class="brd">${n.slice(n[0]?.you?0:1).map(Mh).join("")}</table></div>`,_a=(n,e,t)=>`<div class="scrim" data-a="close"><div class="dlg" data-a="stay" role="dialog" aria-label="${n}"><h2>${n}</h2>${e}${t}</div></div>`,zl='<button class="go alt" data-a="close">Close</button>',gy=(n,e)=>_a("Scorecard",ll(n),`${e?'<div class="row lk"><button data-a="open" data-v="how">How to play</button><button data-a="open" data-v="settings">Settings</button><button data-a="open" data-v="leave">Leave</button></div>':""}${zl}`),ao=(n,e,t,i)=>`<button class="swr" data-a="set" data-v="${n}" role="switch" aria-checked="${t}"><span><b>${e}</b>${i}</span><i class="${t?"on":""}"></i></button>`,vy=(n,e)=>_a("Settings",ao("sound","Sound",n.sound,"Clubs, landings and the clock")+ao("reduce","Reduce motion",n.reduce,"Cuts instead of camera moves")+ao("simple","Simple graphics",n.simple,"For slower phones"),`${e?'<button class="go alt" data-a="open" data-v="leave">Leave the match</button>':""}${zl}`),xy=()=>_a("How to play",`<div class="scr"><ul class="how"><li>Fewest strokes wins.</li><li>Tap a shot to see where it goes. HIT plays it.</li><li>You and your rival hit at the same time, even on different holes.</li></ul><h3>The clock</h3><ul class="how"><li>You have 15 seconds for each shot, and 20 for the first shot on a hole.</li><li>After that, your extra time runs: 20 seconds for the whole match.</li><li>When that is gone, the shot you tapped is played, or one is picked for you. That is a timeout.</li><li>Your third timeout loses the match. In a tournament, the run does not count.</li></ul><h3>If you tie</h3><ul class="how"><li>A tied match goes to a playoff on a par 3. You both hit two shots: one with your golfer, one with your rival's.</li><li>Closest total to the flag wins. Still level? You play another, three at most.</li><li>After three, the better score on the last hole wins, then the hole before, and so on.</li><li>Tournaments have no playoff. Equal scores share a place.</li></ul><h3>Golf words</h3><ul class="how"><li><b>Par</b>: the usual number of strokes for a hole.</li><li><b>Carry</b>: how far the ball flies before it lands.</li><li><b>Lay up</b>: stop short on purpose.</li><li><b>Draw, fade</b>: curves left, curves right.</li><li><b>Picked up</b>: a hole stops at double par, penalties included. You take that score and move on.</li><li><b>Rough</b>: long grass. Harder to hit from.</li><li><b>Break</b>: the way a putt curves on a slope.</li></ul><p class="nm">Shots are listed longest first. The letter is an order, not a rating. Water costs one stroke.</p></div>`,zl),_y=n=>_a(n?"Leave this run?":"Leave the match?",`<p class="nm">${n?"The run will not count.":"Leaving counts as a loss."}</p>`,'<button class="go" data-a="close">Keep playing</button><button class="go alt" data-a="leave">Leave</button>'),Yr=36,My=(n,e,t,i=!1)=>i?[22,128,n-124,e-t-20]:[124,128,n-22,e-t-20];function yy(n,e,t,i){const s=n.length,r=[...n],a=[...n];for(let o=1;o<s;o++)r[o]=Math.max(r[o],r[o-1]+e[o-1]);for(let o=s-2;o>=0;o--)a[o]=Math.min(a[o],a[o+1]-e[o]);const l=r.map((o,c)=>(o+a[c])/2);for(let o=0;o<s;o++)l[o]=Math.max(l[o],o?l[o-1]+e[o-1]:t);for(let o=s-1;o>=0;o--)l[o]=Math.min(l[o],o<s-1?l[o+1]-e[o]:i);return l}const nd=(n,e,t,i)=>{const s=(r,a,l)=>(a.x-r.x)*(l.y-r.y)-(a.y-r.y)*(l.x-r.x);return s(n,e,t)*s(n,e,i)<0&&s(t,i,n)*s(t,i,e)<0},yh=(n,e,t)=>{const i=t.x-e.x,s=t.y-e.y,r=Math.max(0,Math.min(1,((n.x-e.x)*i+(n.y-e.y)*s)/(i*i+s*s||1)));return Math.hypot(n.x-e.x-i*r,n.y-e.y-s*r)},Sh=15.5,cl=(n,e)=>n.off===null&&(yh(e.at,n.at,n.top)<Sh||n.foot.y-n.top.y>3&&yh(e.at,n.top,n.foot)<Sh);function Sy(n,e,t){const i=(d,h)=>Math.hypot(d.at.x-h.at.x,d.at.y-h.at.y)>=Yr&&!cl(d,h)&&!cl(h,d)&&(d.off!==null||h.off!==null||!nd(d.at,d.top,h.at,h.top)),s=n.reduce((d,h)=>d+h.top.x,0)/n.length,r=Array.from({length:24},(d,h)=>h*Math.PI/12),a=n.map(d=>(d.off!==null?[d,...[-40,40,-80,80,-120,120].map(h=>({...d,at:{x:d.at.x,y:d.at.y+h}}))]:[34,46,60,78,100,130,170].flatMap(h=>r.map(p=>({...d,at:{x:d.top.x+Math.cos(p)*h,y:d.top.y-Math.sin(p)*h}})))).filter(h=>h.at.x>=e[0]&&h.at.x<=e[2]&&h.at.y>=e[1]&&h.at.y<=e[3]&&!(t&&Math.hypot(h.at.x-t.x,h.at.y-t.y)<32)).map(h=>({q:h,c:Math.hypot(h.at.x-h.top.x,h.at.y-h.top.y)+Math.max(0,h.at.y-h.top.y+20)*1.5-Math.sign(h.top.x-s)*(h.at.x-h.top.x)*.3})).sort((h,p)=>h.c-p.c).map(h=>h.q)),l=n.map((d,h)=>h).sort((d,h)=>a[d].length-a[h].length),o=[];let c=3e4;const u=d=>{if(d===l.length)return!0;for(const h of a[l[d]]){if(c--<0)return!1;if(o.every(p=>i(p,h))){if(o.push(h),u(d+1))return!0;o.pop()}}return!1};return u(0)?n.map(d=>o.find(h=>h.i===d.i)):null}function by(n,e,t,i,s=null,r=!1){const a=My(e,t,i,r),l=n.map(g=>{const x=g.top.front?g.top:{x:g.top.x>e/2?-999:e+999,y:t},m=!g.top.front||x.x<6||x.x>e-6||x.y>t-i||Ul(x,e,r);return{...g,top:{...g.top,y:Math.max(g.top.y,a[1]+24)},x:x.x,out:m,y:Math.min(a[3],Math.max(a[1],(m?Math.min(x.y,a[3]):x.y)-34)),ty:x.y}}),o=[];for(const g of l){const x=o.find(m=>Math.hypot(m[0].to[0]-g.to[0],m[0].to[1]-g.to[1])<=4&&m[0].out===g.out);x?x.push(g):o.push([g])}o.sort((g,x)=>g[0].x-x[0].x);const c=(g=0)=>{const x=o.map(_=>(_.length-1)*Yr/2),m=yy(o.map((_,y)=>Math.min(a[2]-x[y],Math.max(a[0]+x[y],_[0].x))),o.slice(1).map((_,y)=>x[y]+x[y+1]+Yr),a[0]+(x[0]??0),a[2]-(x.at(-1)??0)),f=[];return o.forEach((_,y)=>{let b=_[0].y;const A=_.map((M,v)=>m[y]-x[y]+v*Yr);if(g){const M=o.flat(),v=(o.length-1)/2;b=Math.max(a[1],Math.min(...M.map(S=>S.out?1e9:S.top.y),s?s.y:1e9,a[3])-[0,34,52,34,66][g])+(g>2?Math.abs(y-v)*14:0)}s&&A.some(M=>Math.hypot(M-s.x,b-s.y)<32)&&(b=s.y-33>=a[1]?s.y-33:Math.min(a[3],s.y+33)),_.forEach((M,v)=>{const S={x:A[v],y:b};f.push({i:M.i,top:M.top,foot:M.foot,to:M.to,at:S,off:M.out?Math.atan2(M.ty-b,M.x-S.x):null})})}),f},u=g=>{const x=g.filter(f=>f.off===null);let m=0;for(const f of x){m+=Math.hypot(f.at.x-f.top.x,f.at.y-f.top.y);for(const _ of x)f.i<_.i&&nd(f.at,f.top,_.at,_.top)&&(m+=1e4);for(const _ of g)f.i!==_.i&&cl(f,_)&&(m+=1e4)}return m};let d=c(),h=u(d);if(h<1e4)return d;const p=g=>g.length<2?[g]:g.flatMap((x,m)=>p([...g.slice(0,m),...g.slice(m+1)]).map(f=>[x,...f]));for(const g of p([...o]))for(let x=0;x<5;x++){o.splice(0,o.length,...g);const m=c(x),f=u(m)+x;f<h&&(h=f,d=m)}return h<1e4?d:Sy(d,a,s)??d}const pi=n=>document.getElementById(n),fs=pi("app"),je={gl:pi("gl"),tags:pi("tags"),top:pi("top"),side:pi("side"),note:pi("note"),pan:pi("pan"),over:pi("over")},la=new Map,kt=(n,e)=>la.get(n)===e?!1:(la.set(n,e),n.innerHTML=e,!0),wy=(n,e)=>{if(n.nodeType===3){n.nodeValue!==e.nodeValue&&(n.nodeValue=e.nodeValue);return}const t=n,i=e;for(const s of[...t.attributes])i.hasAttribute(s.name)||t.removeAttribute(s.name);for(const s of i.attributes)t.getAttribute(s.name)!==s.value&&t.setAttribute(s.name,s.value);id(t,i)},bh=n=>{const e=n.classList?.[0];return e==="on"?void 0:e},id=(n,e)=>{const t=[...n.childNodes],i=[...e.childNodes];i.forEach((s,r)=>{const a=t[r];a?a.nodeName!==s.nodeName||bh(a)!==bh(s)?a.replaceWith(s):wy(a,s):n.append(s)}),t.slice(i.length).forEach(s=>s.remove())},wh=(n,e)=>{if(la.get(n)===e)return!1;la.set(n,e);const t=document.createElement("template");return t.innerHTML=e,id(n,t.content),!0},Vs={get:(n,e)=>{try{return{...e,...JSON.parse(localStorage.getItem(n)??"{}")}}catch{return e}},set:(n,e)=>{try{localStorage.setItem(n,JSON.stringify(e))}catch{}}};let Ht=Vs.get("cm-settings",{sound:!0,reduce:matchMedia("(prefers-reduced-motion: reduce)").matches,simple:!1}),Lt=Vs.get("cm-setup",{mode:"1v1",holes:6,level:"medium",golfer:"bomber"});const $i=new wM(Ht.simple),Ee=new PM(n=>sd.send(n)),sd=RM(n=>{Ee.receive(n,performance.now())});let Se,si=null,Gt=1,Kt=1;const Is=new Map;function rd(n){Se?.dispose();const e=document.createElement("canvas");je.gl.replaceChildren(e),Se=new SM(e,n),si=null,ad()}function ad(){Gt=fs.clientWidth||360,Kt=fs.clientHeight||640,Se?.size(Gt,Kt,$i.scale),Jn=""}const Hl=n=>{const e=Is.get(n);return e||oM(n).then(t=>{if(Is.set(n,t),Is.size>4){for(const i of Is.keys())if(i!==n&&i!==Se.course?.id){Is.delete(i);break}}}),e??null};function Hi(n){if(n.playoff&&n.phase==="playoff")return n.playoff.setup;const e=n.me.finished&&n.rival&&!n.rival.finished?n.rival:n.me;return n.course[Math.min(n.course.length-1,Math.max(0,e.holeIndex))]}function od(n){const e=Hl(n.id);if(!e)return!1;const t=`${n.id}|${n.pin}|${n.wind.mph}|${n.wind.toward}`;if(si===t)return!0;const i=$i.tier();return i!==Se.tier&&rd(i),Se.setHole(e,n.pin,n.wind),si=t,hl="",!0}let Jn="",kn=null,ca=()=>kn,ei=0,Fi=0,er=!1,zt=null,ld=[],ha="",cd=0,tr=!1,ps=!1,vi=null;const hd=()=>je.pan.firstElementChild?.offsetHeight||272;function ud(n){const e=Hi(n);if(!od(e))return!1;const t=n.me.finished&&n.rival&&!n.rival.finished?n.rival:n.me,i=t.ball,s=n.options[0]?.kind==="putt"||t.lie==="green",r={panel:n.options.length>2?272:n.options.length?211:120,h:Kt},a=ms(e.id);tr=s,Se.ball.position.copy(Se.at(i)),Se.ball.visible=!0;const l=n.rival,o=l&&t!==l&&!l.finished&&(n.phase==="playoff"||l.holeIndex===t.holeIndex)&&l.strokesOnHole>0;Se.rivalBall.visible=!!o,o&&Se.rivalBall.position.copy(Se.at(Math.hypot(l.ball[0]-i[0],l.ball[1]-i[1])<.3?[l.ball[0]+.4,l.ball[1]]:l.ball));const c=n.options.map(h=>h.target),u=zi(i,e.pin);vi=!s&&c.length?aM({course:Se.course,ball:i,lie:t.lie,toPin:t.toPin,pin:e.pin,options:n.options,w:Gt,h:Kt,panel:r.panel,heightAt:a.heightAt,treeTop:a.treeTop}):null,er=vi?.mapRight??!1,Fi=0,ca=s?()=>Fu(Se,i,e.pin,r):vi?.make??((h,p=0)=>Dl(Se,i,h,t.toPin,r,t.lie,p)),ei=vi?.yaw??u,kn=ca(ei),cd=ei*180/Math.PI,zt=null,Se.ghosts(i,t.lie==="trees"&&vi?c:[]),Se.clearView(kn.eye,i),Se.pose(kn),Se.grass(!0),Se.arrows(s),ld=vi?.stems??[],ha="",ua=null,Se.clearLines(),dd(!1),ps=!0;const d=n.course[n.me.holeIndex+1];return d&&n.phase==="play"&&Hl(d.id),!0}let ua=null;function dd(n){const e=Ee.view?.match,t=Ee.option()??Ee.choice(),i=t?.id??null;if(n&&(i===ua||!ps))return;if(ua=i,Se.clearLines(),!e||!t){Se.area(null);return}t.kind!=="putt"&&t.kind!=="drop"?Se.area({c:t.target,rl:t.area.rl,rw:t.area.rw,heading:t.area.heading}):Se.area(null);const s=Se.at(t.target,.05),r=vi&&!tr?vi.pick(e.options.indexOf(t)):null,a=t.kind==="putt"||t.kind==="tapin"||!r?Se.roll(t.preview,Uu(Math.hypot(t.target[0]-e.me.ball[0],t.target[1]-e.me.ball[1]),t.slope?.right??0)):r.line;r&&(n&&!Ht.reduce?zt={a:ei,b:r.yaw,wa:Fi,wb:r.wide,t:0}:(ei=r.yaw,Fi=r.wide,kn=ca(ei,Fi),Se.pose(kn),zt=null)),a.length&&a.at(-1).distanceTo(s)>.5&&a.push(s);const l=r&&ga(t)?q_(a,t.landing):0;a.length>1&&Se.addLine(l?a.slice(0,l+1):a,3,11861760),l&&a.length-l>1&&Se.addLine(a.slice(l),3,11861760,{dash:!0}),ha=""}const Ey=()=>{const n=Se.flagAt();return n.front&&n.x>0&&n.x<Gt&&!Ul(n,Gt,er)&&n.y>60?n:null};function Ay(n){if(tr||!n.options.length||n.options[0].kind==="drop"){kt(je.tags,"");return}const e=Ey(),t=`${ei.toFixed(4)}|${Fi.toFixed(2)}|${er}|${Ee.highlight}|${Gt}|${Kt}|${Jn}|${e?`${Math.round(e.x)},${Math.round(e.y)}`:""}`;if(t===ha)return;ha=t;const i=n.options.findIndex(l=>l.id===Ee.highlight),s=by(n.options.map((l,o)=>({i:o,to:l.target,top:Se.project(ld[o]),foot:Se.project(Se.at(l.target,.2))})),Gt,Kt,hd(),e,er);let r="",a="";s.map((l,o)=>o).sort((l,o)=>+(s[l].i===i)-+(s[o].i===i)).forEach(l=>{const o=s[l],c=o.at,u=o.i===i,d=u?"#B4FF00":"#F6F1E4",h=o.foot.y-o.top.y>3;if(a+=ju(c.x,c.y,13.5,o.i,u),o.off!==null){const p=Math.cos(o.off),g=Math.sin(o.off),x=(m,f)=>`${(c.x+p*m-g*f).toFixed(1)} ${(c.y+g*m+p*f).toFixed(1)}`;r+=`<path d="M${x(26,0)}L${x(17,6.5)}L${x(17,-6.5)}z" fill="${d}" stroke="#0A0A0A" stroke-opacity=".45"/>`;return}r+=`${h?`<path d="M${o.top.x.toFixed(1)} ${o.top.y.toFixed(1)}L${o.foot.x.toFixed(1)} ${o.foot.y.toFixed(1)}" stroke="${d}" stroke-width="2" stroke-dasharray="2 4"/>`:""}<path d="M${c.x.toFixed(1)} ${c.y.toFixed(1)}L${o.top.x.toFixed(1)} ${o.top.y.toFixed(1)}" stroke="#0A0A0A" stroke-opacity=".35" stroke-width="4"/><path d="M${c.x.toFixed(1)} ${c.y.toFixed(1)}L${o.top.x.toFixed(1)} ${o.top.y.toFixed(1)}" stroke="${d}" stroke-width="2"/><circle cx="${o.top.x.toFixed(1)}" cy="${o.top.y.toFixed(1)}" r="3" fill="${d}"/>`}),kt(je.tags,`<svg viewBox="0 0 ${Gt} ${Kt}">${r}${a}</svg>`)}let hl="",fd=null,oo=null,pd=null,lo=null,Eh="";const md=(n,e,t,i,s)=>{const r=Hi(n),a=n.rival;return{hole:r.id,pin:r.pin,ball:n.me.ball,rival:a&&!a.finished&&a.holeIndex===n.me.holeIndex&&a.strokesOnHole>0?a.ball:null,opts:n.options.filter(l=>l.kind!=="drop"),sel:n.options.findIndex(l=>l.id===Ee.highlight),w:e,h:t,big:i,frame:s}},gd=(n,e,t)=>n.me.toPin<=130?nM(Se.course,n.me.ball,Hi(n).pin,n.options.map(i=>i.target),e,t):tM(Se.course,e,t);function Ty(n){const e=`${si}|${n.me.toPin<=130?n.beat:"all"}|${Se.tier}`;return e!==hl&&(hl=e,oo=gd(n,86/172,{top:.09,bottom:.06,side:.05}),fd=Se.map(258,516,oo)),`<button class="map" data-a="open" data-v="map" data-k="${e}" aria-label="Open the hole map">${ed(md(n,86,172,!1,oo))}</button>`}function Ry(n){const e=`${si}|${n.beat}|${Gt}|${Kt}`;if(e!==Eh){Eh=e,lo=gd(n,Gt/Kt,{top:.14,bottom:.16,side:.07});const i=Math.min(2,devicePixelRatio||1);pd=Se.map(Math.round(Gt*i),Math.round(Kt*i),lo)}const t=Ee.option();return`<div class="bigmap" data-k="${e}">${ed(md(n,Gt,Kt,!0,lo))}<div class="rz">${t?`<div class="rc fl"><h4>${t.name}</h4><div class="d">${t.kind==="putt"||t.kind==="tapin"?`${t.feet??Math.round(n.me.toPin*3)} ft<small>to the hole</small>`:t.carry?`${t.carry}<small>carry</small>`:`${t.leaves}<small>left after</small>`}</div></div>`:""}<button class="go" style="margin:0" data-a="close">Back to the ${n.me.lie==="tee"?"tee":"ball"}</button></div></div>`}const Ah=(n,e,t)=>{const i=n.querySelector(e);i&&t&&t.parentElement!==i&&i.prepend(t)};let We=null,Br=0;function Cy(n){const e=Ee.view.match,t=Ee.playing,i=t.swings[e.seat]??null,s=(e.rival?t.swings[1-e.seat]:null)??null,r=i??s;if(!r){Ee.done(n);return}const a=t.playoffRound!==null?e.playoff?.rounds.find(x=>x.shots.some(m=>m.swings[0].beat===t.beat))??null:null,l=a?.setup??e.course[r.holeIndex],o=!!i&&!!s&&i.hole===s.hole&&i.holeIndex===s.holeIndex;if(!od(l)){Br||=n,n-Br>2500&&(Br=0,Ee.done(n));return}Br=0,Se.clearLines(),Se.area(null),Se.arrows(r.option.kind==="putt"),kt(je.tags,""),zt=null,ua=null;const c=r.option.kind==="putt"||r.option.kind==="tapin",u={panel:150,h:Kt},d=ps&&kn&&i?kn:c?Fu(Se,r.from,l.pin,u):Dl(Se,r.from,zi(r.from,r.option.target),r.pinBefore,u,r.lieBefore),h=a?.shots.find(x=>x.swings[0].beat===t.beat)??null;We={r:new AM(Se,ms(r.hole),r,o?s:null,!!i,l.pin,d,u,Ht.reduce,!!i&&!!s),beat:t.beat,t0:n,mine:i,theirs:s,main:r,landed:!1,carded:!1,dist:h?gh(a,a.shots.indexOf(h),e.seat):null,theirDist:h?gh(a,a.shots.indexOf(h),1-e.seat):null,setup:l,shownAt:0},ps=!1,ln=[];const p=r.option.kind,g=p==="putt"||p==="tapin"?"putter":r.option.clubType==="woods"?"wood":r.option.clubType==="wedges"?"wedge":"iron";p!=="drop"&&os(g)}function da(n){const e=We?.main??null;We&&(We.r.clear(),We=null,Se.ball.visible=!0,$i.judge(Se)),e?.forced&&e.seat===Ee.view?.match.seat&&Ee.view.phase!=="over"&&(ln=[e.holeScore!==null?{html:`<b>${xa(e)}</b>${oa(e)}.${e.pickedUp?` ${kl(e)}`:""}`,until:n+3e3,keep:!0,first:!0}:{html:`<b>${oa(e)}</b>`,until:n+1800,keep:!0}]),Jn="";const t=Ee.view;t&&t.match.phase!=="over"&&ud(t.match)&&(Jn=fa()),Ee.done(n)}function Py(n){const e=n.result;os(e.holed?n.option.kind==="putt"||n.option.kind==="tapin"?"holed":"big":e.end==="water"?"water":e.end==="trees"||e.lie==="trees"?"trees":e.lie==="sand"?"sand":"turf")}let ln=[],Th="";const Ns=(n,e,t=!1)=>{ln=[...ln,{html:n,until:performance.now()+e,keep:t}].slice(-2)},Ly=()=>{const n=ln.find(s=>s.first),e=n??ln.at(-1);if(!e)return"";const t=ln.filter(s=>s!==e).map(s=>s.html.replace(/<b>(.*?)<\/b>/,(r,a)=>/[.!?]$/.test(a)?`${a} `:`${a}. `).replace(/<[^>]+>/g,"").trim()).join(" "),i=t?`<small>${t}</small>`:"";return`<div>${n?"":i}${e.html}${n?i:""}</div>`};function Dy(n){const e=Ee.view,t=Hi(n),i=`${e.id}|${n.playoff?.round??0}|${n.playoff?.shot??0}|${n.me.holeIndex}`;if(i!==Th&&Ee.screen()==="choose")if(Th=i,ln=ln.filter(s=>s.keep),n.playoff)if(n.playoff.shot===1){const s=n.playoff.rounds.at(-2);Ns(s?`<b>Level again: ${js(s.totals[0])} each</b>Round ${n.playoff.round} of the playoff, on a new hole.`:`<b>Level on ${n.me.total}. Swap playoff</b>You each hit both golfers. Closest total wins.`,4500)}else Ns(`<b>Now with ${cn[n.golfer].name.split(" ")[0]}</b>Same tee, same pin, same wind.`,3e3);else n.me.strokesOnHole===0&&Ns(`<b>Hole ${n.me.holeIndex+1}. ${Jt[t.id].name}</b>Par ${t.par}, ${Jt[t.id].yards} yards on the card. ${Qu(t.id)}`,1600);Ee.resumed&&(Ee.resumed=!1,Ns(`<b>Your ${n.rival?"match":"run"} is still on.</b>${n.rival?"The clock kept running.":""}`,3e3));for(const s of e.notices){const r=`${e.id}|${s.beat}|${s.seat}`;Rh.has(r)||(Rh.add(r),Ns(`<b>${s.seat===n.seat?s.text:"Your rival ran out of time."}</b>${s.seat===n.seat?HM(s.count,s.max,!n.rival):""}`,s.seat===n.seat?5e3:3200,s.seat===n.seat))}}const Rh=new Set,fa=()=>{const n=Ee.view.match,e=Hi(n);return`${Ee.view.id}|${n.beat}|${e.id}|${n.playoff?.round??0}|${n.me.finished?n.rival?.ball:""}|${Gt}x${Kt}|${n.options.length}`};let Ch=-1,Zr=0;function vd(n){const e=Ee.screen(),t=Ee.view?.match??null,i=Math.min(.05,(n-Zr)/1e3);let s=!0;if(e==="reveal"){if((!We||We.beat!==Ee.playing.beat)&&(We?.r.clear(),We=null,Cy(n)),We){const r=(n-We.t0)/1e3,a=We.r.step(r);$i.sample(n-Zr),!We.landed&&r>=We.r.t.land&&(We.landed=!0,Py(We.main)),!We.carded&&r>=We.r.t.cards&&(We.carded=!0,We.shownAt=n,os("card")),a&&(We.main.forced||n-We.shownAt>=Gu[We.mine&&We.theirs?1:0]*1e3||r>=5.95)&&da(n)}}else We&&da(n);if(!t)Ee.connected&&e!=="preparing"&&Uy(n);else if(Ee.screen()!=="reveal"){const r=fa();if(r!==Jn&&ud(t)&&(Jn=r),Jn===r)if(zt){zt.t+=i/.24;const a=1-(1-Math.min(1,zt.t))**3;ei=zt.a+(zt.b-zt.a)*a,Fi=zt.wa+(zt.wb-zt.wa)*a,kn=ca(ei,Fi),Se.pose(kn),zt.t>=1&&(zt=null)}else s=!1}e!=="intro"?Ws=!1:Ws&&ps&&Jn===fa()&&(Ws=!1,Ee.teeOff()),xd(n),(s||zt||n-Lh>30)&&(Lh=n,Se.course&&(Se.frame(Ht.reduce?3:n/1e3),Iy())),Zr=n}let Ph="";const rr=document.createElement("canvas");rr.id="bk";rr.width=64;rr.height=36;fs.before(rr);function Iy(){if(innerWidth<Gt+40||Ee.screen()==="reveal")return;const n=`${si}|${Gt}x${Kt}`;if(n===Ph||!Se.course)return;Ph=n;const e=je.gl.querySelector("canvas");e&&rr.getContext("2d").drawImage(e,0,e.height*.12,e.width,e.height*.5,0,0,64,36)}let Lh=0,kr="",Ws=!1;const Ny=(()=>{let n=null;return()=>{if(n!==null)return n;const e=ms("mirror"),t=Jt.mirror.pins[1],i=zi([0,0],t);let s=-1e9;for(let r=-1.2;r<=1.2;r+=.1){let a=-Math.abs(r)*3;for(let l=0;l<1;l+=.03){const o=e.lieAt(t[0]-Math.sin(i+r)*84*l,t[1]-Math.cos(i+r)*84*l);a+=o==="water"?1:o==="trees"?-3:0}a>s&&(s=a,n=i+r)}return n}})();function Uy(n){ps=!1;const e=Hl("mirror");if(!e)return;const t=Jt.mirror.pins[1];si!=="home"&&(Se.setHole(e,t,null),si="home",kr="",Se.ball.visible=Se.rivalBall.visible=!1,Se.area(null),Se.clearLines(),Se.arrows(!1));const i=`${Gt}x${Kt}`;if(kr===i&&Ht.reduce)return;const s=Ny(),r=Ht.reduce?0:Math.sin(n/9e3)*3,a=t[0]-Math.sin(s)*84+Math.cos(s)*r,l=t[1]-Math.cos(s)*84-Math.sin(s)*r,o=new F(a,e.hAt(...t)+8,-l),c=new F(t[0],e.hAt(...t)+1,-t[1]);kr!==i&&Se.clearView(o,t),kr=i,Se.pose(aa(o,c,44,.33))}function xd(n){const e=Ee.screen(),t=Ee.view?.match??null;fs.classList.toggle("calm",Ht.reduce);const i=!!t&&(e==="choose"||e==="locked"||e==="reveal"||e==="watch"||e==="auto");let s="";e==="start"?s=ly(Lt,Ee.ended):e==="pick"?s=cy(Lt.golfer):e==="detail"?s=hy(Lt.golfer):e==="preparing"?s=dy(Lt.golfer,Lt.mode==="tournament"):e==="away"?s=uy(Ee.away):e==="intro"&&t?s=fy(t,Ws):e==="over"&&Ee.view&&(s=py(Ee.view));const r=Ee.overlay,a=r?.k==="map"&&t&&Se.course&&si!=="home";if(r&&r.k!=="map"?s+=r.k==="card"&&t?gy(t,e!=="over"):r.k==="settings"?vy(Ht,i):r.k==="how"?xy():r.k==="leave"?_y(!t?.rival):"":a&&(s+=Ry(t)),wh(je.over,s)&&je.over.querySelector(".brd .you")?.scrollIntoView({block:"center"}),a&&Ah(je.over,".bigmap",pd),!i||!t){for(const m of[je.top,je.side,je.tags,je.pan,je.note])kt(m,"");return}const l=e==="reveal"&&!We?.carded&&Ee.before?Ee.before.match:t,o=l.playoff?.rounds.find(m=>e==="reveal"&&m.shots.some(f=>f.swings[0].beat===We?.beat))??l.playoff?.rounds.at(-1),c=m=>o?o.shots.length?js(o.totals[m]):"Level":null;kt(je.top,jM({view:l,ready:e!=="reveal"&&t.rivalReady,apart:!!l.rival&&l.rival.thru!==l.me.thru,you:c(t.seat),them:c(1-t.seat)}));const u=Ee.clock(n),d=document.getElementById("clk");d&&kt(d,JM(u));const h=u&&!u.extra?Math.ceil(u.left/1e3):-1;h!==Ch&&(h>0&&h<=5&&e==="choose"&&os("last5"),Ch=h);const p=m=>{je.pan.classList.toggle("still",!!je.pan.querySelector(".pan")&&m.includes('class="pan"')),wh(je.pan,m)};if(e==="reveal"){kt(je.side,""),kt(je.tags,"");let m="";if(We){const _=We,y=_.mine,b=_.theirs;if(_.main.forced&&(!y||y.forced))m=`<div class="rz">${_.carded?`<div class="rc fl"><h4>${_.main.holeScore!==null?`${y?"":"Rival: "}${xa(_.main)}`:oa(_.main)}</h4>${_.main.holeScore!==null?`<p>${oa(_.main)}.${_.main.pickedUp?` ${kl(_.main)}`:""}</p><div class="d">${_.main.holeScore}<small>${_.main.holeScore===1?"stroke":"strokes"}</small></div>`:""}</div>`:""}${_.carded&&y&&b&&b.holeIndex!==y.holeIndex?xh(b,Js(t.rival.toPar)):""}</div>`;else if(!_.carded)m=oy(_.main,0);else{const A=y&&b&&(y.hole!==b.hole||y.holeIndex!==b.holeIndex);m=`<div class="rz">${y?vh({swing:y,mood:y.holeScore!==null&&y.holeScore<Jt[y.hole].par?"pleased":y.result.penalty?"beaten":"normal",playoff:_.dist,pin:_.setup.pin,wind:_.setup.wind},""):""}${b?A||!y?xh(b,Js(t.rival.toPar)):vh({swing:b,mood:"normal",playoff:_.theirDist,pin:_.setup.pin,wind:_.setup.wind},"Rival: "):""}</div>`}}kt(je.pan,m?`${m}<button class="skipz" data-a="skip" aria-label="Skip"></button>`:"");const f=document.getElementById("yd");if(f&&We){const _=We.r.yards();f.textContent=We.main.option.kind==="putt"?`${Math.round(_*3)} ft`:`${Math.round(_)}`}kt(je.note,"");return}const g=t.options.findIndex(m=>m.id===Ee.highlight),x=Jn===fa();if(p(e==="choose"?sy(t,g,Hi(t).par):e==="locked"?ry(Ee.choice(),!t.rival):e==="watch"?ay(t):""),x&&e!=="watch"){const m=t.options[0];tr&&m&&m.kind==="putt"?kt(je.side,ty(m)):tr?kt(je.side,""):(kt(je.side,Ty(t)+ey(Hi(t).wind,cd)),Ah(je.side,".map",fd),je.side.classList.toggle("mr",er)),Ay(t)}else kt(je.side,""),kt(je.tags,"");Dy(t),ln=ln.filter(m=>m.until>n),je.note.style.bottom=`${hd()+12}px`,kt(je.note,Ly())}fs.addEventListener("click",n=>{const e=n.target.closest("[data-a]");if(!e)return;const t=e.dataset.a,i=e.dataset.v??"",s=performance.now();if(t!=="stay"){if(po(Ht.sound),t==="pick"){const r=Ee.view?.match,a=r?.options[+i];a&&Ee.pick(a.id)&&(os("tick"),dd(!0))}else if(t==="hit")Ee.hit(s)&&os("tick");else if(t==="skip")Ee.playing&&(We&&!We.carded?We.t0=s-We.r.t.cards*1e3:da(s));else if(t==="open")Ee.open(i);else if(t==="close")Ee.close();else if(t==="home")Ee.home=i||"start";else if(t==="home-pick")Ee.home="pick";else if(t==="mode"||t==="level"||t==="golfer")Lt={...Lt,[t]:i},Vs.set("cm-setup",Lt);else if(t==="holes")Lt={...Lt,holes:i==="9"?9:6},Vs.set("cm-setup",Lt);else if(t==="play")Ee.preparing=!0,sd.send(Lt.mode==="1v1"?{t:"new",mode:"1v1",holes:Lt.holes,golfer:Lt.golfer,level:Lt.level}:{t:"new",mode:"tournament",holes:Lt.holes,golfer:Lt.golfer});else if(t==="here")Ee.takeOver();else if(t==="tee")Ws=!0;else if(t==="leave")Ee.leave();else if(t==="again")Ee.rematch();else if(t==="menu")Ee.finish();else if(t==="set"){const r=i;Ht={...Ht,[r]:!Ht[r]},Vs.set("cm-settings",Ht),po(Ht.sound),$i.simple=Ht.simple}xd(s)}});for(const n of["pointerdown","click"])fs.addEventListener(n,()=>{Ee.screen()==="choose"&&(ln=ln.filter(e=>e.keep))},!0);addEventListener("resize",ad);document.addEventListener("visibilitychange",()=>{document.hidden||(Ee.playing&&da(performance.now()),Ee.hello())});setInterval(()=>{const n=performance.now();n-Zr>400&&vd(n)},500);rd($i.tier());po(Ht.sound);Ee.hello();const Fy=new URLSearchParams(location.search).get("perf")==="1"?bM({stage:()=>Se,quality:$i,flying:()=>!!We&&!We.carded}):null,_d=n=>{requestAnimationFrame(_d),Fy?.(n),vd(n)};requestAnimationFrame(_d);
