const levels=[['Der Waldbach',240,1600,1],['Die Felsschlucht',320,2200,1.2],['Alpental',400,2800,1.4],['Schmalspur',440,1750,1.3],['Windige Kante',500,2400,1.55],['Tiefe Kluft',560,2350,1.8],['Sandpiste',480,2100,1.6],['Mesa-Crossing',540,2500,1.9],['Glutwind',600,2700,2.1],['Uferblick',520,2450,1.7],['Gletscherbach',600,2700,2],['Die letzte Überfahrt',660,3050,2.4]];
const mats=[{name:'Fahrbahn',price:12,k:.85,cap:7,col:'#394652',width:12},{name:'Holz',price:7,k:.65,cap:5,col:'#986039',width:7},{name:'Stahl',price:20,k:.95,cap:11,col:'#657d8a',width:6},{name:'Seil',price:5,k:.8,cap:8,col:'#ad7915',width:3}];

levels.forEach((l,i)=>{l[2]=Math.max(l[2],Math.round(l[1]*8));});
