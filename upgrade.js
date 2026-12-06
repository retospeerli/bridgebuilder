// Camera, mission tools and vehicle settings.
let camera={z:1,x:0,y:0},panMode=false,panDrag=null,forceMode=false,simSpeed=1,paused=false;
const vehicles=[{name:'Kleinwagen',weight:.65,speed:1.8,color:'#3f91d2',length:36},{name:'Lieferwagen',weight:1,speed:1.35,color:'#e4b64c',length:56},{name:'Lastwagen',weight:1.7,speed:1.05,color:'#bd6049',length:68}];
let vehicleIndex=1,convoy=1,customTheme=0;
const sandbox=()=>lev===12;
const vehicle=()=>vehicles[vehicleIndex];
function cameraReset(){camera={z:1,x:0,y:0};$('zoom').textContent='100 %'}
function zoomAt(z,x=W/2,y=H/2){let old=camera.z;z=clamp(z,1,3);camera.x=clamp(x-(x-camera.x)*z/old,W*(1-z),0);camera.y=clamp(y-(y-camera.y)*z/old,H*(1-z),0);camera.z=z;$('zoom').textContent=Math.round(z*100)+' %'}
function screenPoint(e){let r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
point=e=>{let p=screenPoint(e);return{x:(p.x-camera.x)/camera.z,y:(p.y-camera.y)/camera.z}};
cv.addEventListener('wheel',e=>{e.preventDefault();let p=screenPoint(e);zoomAt(camera.z*Math.exp(-e.deltaY*.0015),p.x,p.y)},{passive:false});
const oldDown=cv.onpointerdown,oldMove=cv.onpointermove,oldUp=cv.onpointerup;
cv.onpointerdown=e=>{if(panMode||e.button===1||e.shiftKey){panDrag={p:screenPoint(e),x:camera.x,y:camera.y};cv.setPointerCapture(e.pointerId);return}oldDown(e)};
cv.onpointermove=e=>{if(panDrag){let p=screenPoint(e);camera.x=clamp(panDrag.x+p.x-panDrag.p.x,W*(1-camera.z),0);camera.y=clamp(panDrag.y+p.y-panDrag.p.y,H*(1-camera.z),0);return}oldMove(e)};
cv.onpointerup=e=>{if(panDrag){panDrag=null;return}oldUp(e)};cv.addEventListener('pointercancel',()=>panDrag=null);
$('plus').onclick=()=>zoomAt(camera.z*1.25);$('minus').onclick=()=>zoomAt(camera.z/1.25);$('zoom').onclick=cameraReset;$('pan').onclick=()=>{panMode=!panMode;$('pan').classList.toggle('active',panMode);cv.style.cursor=panMode?'grab':'crosshair'};
$('forces').onchange=e=>{forceMode=e.target.checked; $('forcelegend').hidden=!forceMode;$('stresslegend').hidden=forceMode};
$('speed').onchange=e=>simSpeed=+e.target.value;$('pause').onclick=()=>{if(mode==='test'){paused=!paused;$('pause').textContent=paused?'▶ Weiter':'Ⅱ Pause'}};
$('vehicle').onchange=e=>vehicleIndex=+e.target.value;$('convoy').onchange=e=>convoy=+e.target.value;
levels.push(['Freie Werkstatt',400,1000000,1]);
$('customapply').onclick=()=>{if(mode==='test')return;levels[12]=['Freie Werkstatt',+$('span').value,1000000,1];customTheme=+$('theme').value;landscapeLevel=-1;load(12)};
const baseLoad=load;load=i=>{baseLoad(i);cameraReset();paused=false;$('pause').textContent='Ⅱ Pause';$('custom').hidden=!sandbox();$('next').hidden=true;vehicleIndex=i<2?0:i<6?1:2;if(sandbox())vehicleIndex=1;$('vehicle').value=vehicleIndex;convoy=1;$('convoy').value=1; $('lesson').textContent=sandbox()?'Experimentiere frei mit Spannweite, Material und Fahrzeugen.':lessons[i]};
const lessons=['Verbinde die Ufer. Teste zuerst eine einfache Fahrbahn und verstärke sie mit Dreiecken.','Vergleiche eine Fachwerkbrücke mit einer unverstärkten Fahrbahn.','Nutze die unteren Felsanker für zusätzliche Abstützung.','Spare Material durch kurze, sinnvoll angeordnete Träger.','Vergleiche Zugseile mit starren Stäben.','Baue eine Konstruktion, die auch in der Mitte stabil bleibt.','Verteile die Last auf mehrere Dreiecke.','Prüfe, welche Träger auf Zug und welche auf Druck beansprucht werden.','Teste deine Brücke mit einem schwereren Fahrzeug.','Experimentiere mit einem Fachwerk oberhalb der Fahrbahn.','Verstärke gezielt die am stärksten belasteten Stellen.','Kombiniere deine Erkenntnisse zu einer tragfähigen Brücke.'];
const baseRefresh=refresh;refresh=()=>{baseRefresh();if(sandbox())$('money').textContent=cost().toLocaleString('de-CH')+' CHF · frei';for(let id of ['vehicle','convoy','customapply'])$(id).disabled=mode==='test';$('pause').disabled=mode!=='test';if(mode!=='test'){paused=false;$('pause').textContent='Ⅱ Pause'}};
