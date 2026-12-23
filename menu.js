// Food menu. To change a name, edit the text in the list at the bottom.
{
const E=(x,y,a,b,c,m='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" ${m}/>`;
const P=(d,c,m='')=>`<path d="${d}" fill="${c}" ${m}/>`;
const L=(d,c,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const leaf=(x,y,r=0,c='#3f9b3a')=>`<g transform="translate(${x} ${y}) rotate(${r})">${P('M0 0Q5-6 12 0Q5 6 0 0Z',c)}${L('M1 0H10','#ffffff70',.8)}</g>`;
const bowl=(c,food,top)=>E(60,84,38,4,'#0002')+P('M14 46C16 72 36 84 60 84S104 72 106 46Z',c)+P('M74 83C94 79 105 66 106 46H94C93 64 86 77 74 83Z','#0002')+E(60,46,46,15,'#fff')+E(60,46.5,41,12,food)+top;
const leg=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})">${L('M20 0H34','#fff3dc',6)}${E(36,-3,4,4,'#fff3dc')}${E(36,3,4,4,'#fff3dc')}${P('M22-4C14-15-12-17-15 0S14 15 22 4Z','#b9501a')}${P('M14-9C4-14-9-11-11-3C-3-8 6-9 14-9Z','#e58a3c')}${L('M-6-9L-2 10M3-11L7 9M12-8L14 6','#5b210c',2.5)}</g>`;
const meat=(x,y)=>P(`M${x} ${y}q4-9 13-6t8 8q-3 8-12 7t-9-9Z`,'#5a1f10')+P(`M${x+4} ${y-1}q4-5 10-3`,'none','stroke="#a5532f" stroke-width="2.5" stroke-linecap="round"');
let rice='';for(let i=0;i<70;i++){const a=i*2.4,r=Math.sqrt(i/70),x=60+36*r*Math.cos(a),y=32+17*r*Math.sin(a);rice+=L(`M${x.toFixed(1)} ${y.toFixed(1)}l${(5*Math.cos(i*1.7)).toFixed(1)} ${(3*Math.sin(i*1.7)).toFixed(1)}`,['#fffdf2','#ffe9a8','#f59a23'][i%3],2.4)}
const bottle=x=>`<g transform="translate(${x} 0)">${P('M9 12H19V20Q26 25 26 34V78Q26 84 20 84H8Q2 84 2 78V34Q2 25 9 20Z','#bfe6fb')}${P('M2 40H26V78Q26 84 20 84H8Q2 84 2 78Z','#6fc3f0')}<rect x="8" y="5" width="12" height="8" rx="2" fill="#1769aa"/><rect x="2" y="46" width="24" height="18" fill="#fff"/>${P('M14 49q7 8 0 12q-7-4 0-12','#1769aa')}${L('M7 30V40','#fff',3)}</g>`;
const chair=x=>L(`M${x} 56V84M${x} 70H${x+14}V84`,'#6B587C',3.5)+P(`M${x-2} 54h5v16h-5Z`,'#6B587C');
const pic={
biryani:bowl('#a8431c','#f3c55b',P('M20 45C22 22 42 11 60 11S98 22 100 45Q60 62 20 45Z','#f6d27a')+rice+leg(52,30,-18)+leaf(78,24,30)+leaf(84,28,-30)+leaf(28,36,-50)),
mutton:bowl('#7a4a22','#a5300f',E(48,43,22,5,'#d8571f')+meat(28,45)+meat(50,40)+meat(70,47)+L('M80 42l12-7','#fff3dc',5)+leaf(48,51,10)+leaf(66,39,-30)+leaf(38,40,60)),
grill:E(60,72,52,13,'#0002')+E(60,67,52,14,'#3b3b40')+E(60,65,46,11,'#55555c')+leg(40,54,-12)+leg(62,42,8)+leg(72,62,-6)+E(24,66,10,7,'#ffe14d')+E(24,66,7.5,5,'#fff6b8')+L('M17 66H31M24 61V71','#ffe14d',1.4)+leaf(48,72,10),
raita:bowl('#2b6f9e','#fbfaf3',E(44,43,9,4,'none','stroke="#c65a94" stroke-width="2.5"')+E(74,49,10,4,'none','stroke="#c65a94" stroke-width="2.5"')+E(62,41,7,3.4,'#a7d77c')+E(62,41,4.5,2,'#dcf2c2')+E(52,51,7,3.2,'#a7d77c')+E(52,51,4.5,2,'#dcf2c2')+leaf(82,42,-20)+leaf(28,48,20)),
gongura:bowl('#c8842b','#3f5a1c',E(50,43,24,5,'#5d7d28')+P('M34 47Q50 36 64 43Q50 42 36 50Z','#d3201f')+L('M64 43l6-3','#3f9b3a',3)+P('M62 52Q76 42 88 47Q76 47 64 55Z','#d3201f')+leaf(76,41,20,'#7fa83a')+leaf(44,52,-10,'#7fa83a')),
khatta:bowl('#5b2a52','#c9691a',E(46,43,20,4.5,'#eb9638')+E(70,48,9,5,'#8d2f5f')+P('M64 45q6-4 12-1','none','stroke="#c56a9a" stroke-width="2" stroke-linecap="round"')+E(40,48,9,5,'#8d2f5f')+leaf(52,42,-15)+leaf(80,42,30)+leaf(54,53,5)),
sweet:bowl('#d9a441','#f0a63a',[[40,42],[62,38],[82,43],[52,49],[73,50]].map(([x,y])=>E(x,y,11,10,'#7d2f12')+E(x-3,y-4,4,2.5,'#d07a45')).join('')+L('M60 33l5 2M39 37l4 2M52 44l5 1','#8ecb4b',2.5)),
icecream:P('M42 46L60 88L78 46Z','#dc9440')+L('M48 58L66 74M54 72L74 54M46 50L70 64M58 82L77 48','#a9641f',1.6)+E(47,42,15,14,'#ff8fb8')+E(73,42,15,14,'#8b4a2b')+E(60,24,17,16,'#fff1c4')+P('M43 25C44 8 76 8 77 25Q72 31 68 25Q63 33 58 26Q52 32 43 25Z','#c0392b')+E(60,8,5,5,'#e6192e')+E(41,37,4,3,'#ffd0e1'),
drinks:E(60,85,34,4,'#0002')+L('M64 40L78 6H90','#e6192e',4)+P('M36 24H84L78 84H42Z','#eaf7fd')+P('M37.4 36H82.6L78 84H42Z','#5a1d0d')+P('M44 38l12-2 2 11-12 2ZM62 42l12 2-2 11-12-2ZM48 56l11 3-3 10-11-3Z','#ffffff75')+L('M42 30L46 76','#ffffffa0',3)+E(80,26,10,10,'#ffe14d')+E(80,26,7,7,'#fff6b8'),
tent:P('M6 86H114V89H6Z','#0002')+P('M14 40H22V86H14ZM98 40H106V86H98Z','#8c5a2b')+P('M4 42L60 6L116 42Z','#F3BF4C')+P('M60 6L36 42H4ZM60 6L84 42H60Z','#6B587C')+P('M4 42H116Q112 54 104 42Q96 54 88 42Q80 54 72 42Q64 54 56 42Q48 54 40 42Q32 54 24 42Q14 54 4 42Z','#2C2830')+chair(32)+chair(54)+chair(76),
water:E(60,85,40,4,'#0002')+bottle(28)+bottle(62)};
const food=[['biryani','Chicken biryani','#ffe3b0'],['mutton','Mutton curry','#ffd2bd'],['grill','Chicken fry (BBQ grilled)','#ffd9a0'],['raita','Raita','#cfe9f7'],['gongura','Gongura','#dcecc0'],['khatta','Khatta','#ecd6ea'],['sweet','Sweet','#fff0b8'],['icecream','Ice cream','#ffd9e7'],['drinks','Cool drinks','#cdeef0']];
const more=[['tent','Tent and chairs','#e6dcf5'],['water','Water bottles','#d5ecfa']];
const cards=a=>'<ul>'+a.map(([k,n],i)=>`<li style="background:${['#e9e3ee','#fbeac2'][(i+(i>>1))%2]}"><svg viewBox="0 0 120 92" aria-hidden="true">${pic[k]}</svg><b>${n}</b></li>`).join('')+'</ul>';
document.getElementById('menu').innerHTML=`<style>#menu{background:#fff;color:#2C2830;padding:8px 0 44px}#menu h2{font-size:32px;margin:0 0 14px}#menu h2+ul+h2{margin-top:32px}#menu ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:12px}#menu li{border-radius:18px;padding:14px 10px;text-align:center;line-height:1.25}#menu li:last-child:nth-child(odd){grid-column:1/-1}#menu li svg{max-width:170px;margin:0 auto 8px}</style><div class="w"><h2>Food menu</h2>${cards(food)}<h2>Also arranged</h2>${cards(more)}</div>`;
}
