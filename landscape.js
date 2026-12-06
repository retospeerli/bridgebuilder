// Seeded, cached landscape: each level has its own eroded rock faces and vegetation.
const landscape=document.createElement('canvas');landscape.width=W;landscape.height=H;let landscapeLevel=-1;
function drawLandscape(i,l,r){if(landscapeLevel!==i){landscapeLevel=i;paintLandscape(i>=100?i-100:i,l,r)}ctx.drawImage(landscape,0,0);ctx.save();ctx.beginPath();ctx.rect(l,478,r-l,H-478);ctx.clip();ctx.strokeStyle='#d9f5ed55';ctx.lineWidth=1.4;for(let j=0;j<28;j++){let x=l+((j*79+performance.now()*.013)%(r-l)),y=483+(j*23)%74;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+13,y-3,x+29,y);ctx.stroke()}ctx.restore();}
function paintLandscape(i,l,r){const g=landscape.getContext('2d');let seed=817+i*829;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};const poly=(pts,c)=>{g.beginPath();pts.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=c;g.fill()};const stroke=(pts,c,w)=>{g.beginPath();pts.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=c;g.lineWidth=w;g.stroke()};const grad=(y1,y2,a,b)=>{let t=g.createLinearGradient(0,y1,0,y2);t.addColorStop(0,a);t.addColorStop(1,b);return t};let desert=i>=6&&i<=8,alpine=i>=9||i===2;
g.fillStyle=grad(0,H,desert?'#e9ae78':'#80b6cd','#f7eee0');g.fillRect(0,0,W,H);
// clouds, atmospheric ridges and angular distant mountains
for(let j=0;j<9;j++){let x=rnd()*W,y=25+rnd()*100;g.fillStyle='#fff9e44a';g.beginPath();g.ellipse(x,y,45+rnd()*70,7+rnd()*8,0,0,Math.PI*2);g.fill()}
for(let k=0;k<3;k++){let pts=[[0,H]];for(let x=-40;x<=W+50;x+=30){let y=140+k*46+Math.sin(x*.009+k*2+i)*55+Math.sin(x*.023+k)*30+rnd()*22;pts.push([x,y]);}pts.push([W,H]);poly(pts,[ '#91a9af','#819c9c',desert?'#aa8870':'#5d8581'][k]);if(alpine&&k===0){for(let j=2;j<pts.length-2;j++){let [x,y]=pts[j];if(y<115)poly([[x-20,y+20],[x,y],[x+23,y+21],[x+5,y+14],[x-4,y+24]],'#e6ebdf')}}}
// River runs along the valley floor.
g.fillStyle=grad(425,H,desert?'#567f85':'#427e91','#214f65');g.fillRect(0,450,W,H);for(let j=0;j<180;j++){let x=rnd()*W,y=460+rnd()*100;stroke([[x,y],[x+8+rnd()*28,y+rnd()*2]],'#b7e3e124',1)}
for(const side of [-1,1]){let bank=side===-1?l:r,outer=side===-1?0:W;let face=[[bank,Y],[bank+side*9,Y+29],[bank+side*22,Y+61],[bank+side*23,Y+100],[bank+side*45,Y+132],[bank+side*30,Y+161],[bank+side*13,Y+185],[bank-side*12,Y+212],[bank-side*36,H]];let top=[[outer,Y-8],[bank+side*95,Y-8],[bank+side*28,Y],[bank,Y]];let outline=[...top,...face.slice(1),[outer,H]];
poly(outline,grad(Y,H,desert?'#c68b60':'#8f8b79',desert?'#694536':'#484f50'));g.save();g.beginPath();outline.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();
// Irregular rock strata and fractured polygonal facets, clipped to the cliff silhouette.
for(let j=0;j<16;j++){let y=Y+j*18-8,pts=[];for(let x=Math.min(outer,bank)-50;x<=Math.max(outer,bank)+50;x+=25)pts.push([x,y+Math.sin(x*.031+j*.7)*8+rnd()*9]);let band=pts.concat(pts.slice().reverse().map(([x,y])=>[x,y+5+rnd()*8]));poly(band,j%3===0?'#292f353b':'#fff0cb18');stroke(pts,'#3a3d3c44',1.4)}
for(let j=0;j<110;j++){let x=Math.min(outer,bank)-30+rnd()*(Math.abs(outer-bank)+60),y=Y+rnd()*260,w=12+rnd()*48,h=8+rnd()*35;poly([[x,y],[x+w*.8,y-4],[x+w,y+h*.6],[x+w*.2,y+h]],rnd()<.5?'#182b3020':'#fff2cc19');if(j%4===0)stroke([[x,y],[x+w*.3,y+h*.4],[x+w*.1,y+h]],'#272d3445',1)}g.restore();
stroke(face,desert?'#e0ac79':'#c0b6a0',2.5);poly([...top,[bank+side*8,Y+9],[bank+side*60,Y+6],[outer,Y+6]],desert?'#c8a075':'#70844e');
// Pine trees on the ledges above the road and along the far banks.
for(let j=0;j<Math.floor(Math.abs(outer-bank)/28);j++){let x=outer+(bank-outer)*rnd(),y=Y-12,sz=12+rnd()*30;if(Math.abs(x-bank)<65||desert)continue;g.fillStyle='#534b3d';g.fillRect(x-1,y-sz*.15,3,sz*.2);for(let k=0;k<3;k++){let yy=y-sz+k*sz*.23;poly([[x,yy],[x-sz*(.18+k*.055),yy+sz*.53],[x+sz*(.18+k*.055),yy+sz*.53]],['#315a4c','#3d6550','#476e54'][k])}}
// Approach road and embedded abutment.
stroke([[outer,Y],[bank,Y]],'#252e32',13);stroke([[outer,Y-6],[bank,Y-6]],'#e5d5aa',1.5);g.fillStyle='#b8b7a7';g.fillRect(bank+(side===-1?-12:0),Y-4,12,18);}
}
