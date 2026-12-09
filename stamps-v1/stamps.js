// 자동 생성 파일: python3 Tools/build_stamps.py (원본 Design/stamp-art.js, Data/stamps.json)
(()=>{
// 단어왔어 우표 그림. 글자는 넣지 않는다(액면가·이름은 앱이 시스템 글꼴로 그린다).
// Tools/build_stamps.py가 이 파일로 앱에 넣을 벡터 PDF를 만든다.
// 우표 한 장의 좌표: 가로 100, 세로 124. 그림 영역은 translate(17 31) scale(.66) 안의 0~100 정사각형.
const N='#17335B',R='#E5493A',T='#14614E',V='#684693',G='#E2B33C',K='#FFF9EF',B='#8A5531',S='#3D6FB6';
const FIELD={w:'#E3F3EE',d:'#FBE7DD',r:'#F0E9FA',f:'#FCF1C9'};
const SERIES_NAMES={w:['단어 우표','익힌 단어 수'],d:['공부한 날 우표','단어를 만난 날 (하루 빠져도 괜찮아요)'],r:['완주 우표','단어 묶음 전체'],f:['처음 우표','처음 해 본 일']};
const sw=(x,y,s,c=N)=>`<g transform="translate(${x} ${y}) scale(${s})"><path fill="${c}" d="M40,50C38,36 32,24 26,16C38,20 52,30 58,42Z"/><path fill="${c}" d="M44,58C42,70 36,80 30,86C42,82 54,72 58,58Z"/><path fill="${c}" d="M12,46C24,50 34,52 42,51C48,44 55,38 63,38C69,38 73,42 75,46L82,48.5L74,50C71,57 63,61 53,61C44,62 30,65 12,68C22,63 30,59 34,56C28,53 20,49 12,46Z"/><path fill="${K}" d="M44,56C54,58 64,56 73,50C70,57 62,61 52,61C48,61 46,59 44,56Z"/><circle cx="67" cy="44" r="2.4" fill="${K}"/><circle cx="67.6" cy="44" r="1.3" fill="${c}"/><ellipse cx="62" cy="48.5" rx="2.6" ry="1.8" fill="${K}"/><g transform="rotate(-10 86 51)"><rect x="78" y="45" width="16" height="11" rx="1.5" fill="${R}"/><path d="M78,46L86,52L94,46" stroke="${K}" stroke-width="1.3" fill="none"/></g></g>`;
const star=(x,y,r,c)=>{let p='';for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,q=i%2?r*.45:r;p+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+','+(y+q*Math.sin(a)).toFixed(1)}return `<path d="${p}Z" fill="${c}"/>`};
const env=(x,y,w,h,rot,c=R)=>`<g transform="rotate(${rot} ${x+w/2} ${y+h/2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w*.06}" fill="${c}"/><path d="M${x},${y+2}L${x+w/2},${y+h*.58}L${x+w},${y+2}M${x},${y+h}L${x+w*.38},${y+h*.5}M${x+w},${y+h}L${x+w*.62},${y+h*.5}" stroke="${K}" stroke-width="${w*.05}" fill="none"/></g>`;
const waves=y=>`<path d="M6,${y}q8,-6 16,0t16,0t16,0t16,0t16,0t16,0" stroke="${S}" stroke-width="3" fill="none"/>`;
const leaves=(cx,cy,r,n,c,a0,a1)=>{let o='';for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/(n-1),x=cx+r*Math.cos(a),y=cy+r*Math.sin(a);o+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="3.4" fill="${c}" transform="rotate(${(a*180/Math.PI+90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}return o};
let petals='';for(let i=0;i<12;i++)petals+=`<ellipse cx="50" cy="22" rx="5.5" ry="12" fill="${G}" transform="rotate(${i*30} 50 38)"/>`;
const M={
env:env(14,28,72,48,-8),
swallow:sw(0,2,1),
box:`<path d="M30,86V34A20,20 0 0 1 70,34V86Z" fill="${R}"/><rect x="38" y="38" width="24" height="4" rx="2" fill="${N}"/><circle cx="50" cy="62" r="9" fill="${K}"/>${sw(41.5,53.5,.17)}<rect x="24" y="86" width="52" height="8" rx="2" fill="${N}"/>`,
plane:`<path d="M10,82C22,92 28,70 40,72" stroke="${N}" stroke-width="2.5" stroke-dasharray="4 4" fill="none"/><path d="M10,50L92,18L62,86L48,62Z" fill="${K}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/><path d="M48,62L92,18M48,62L52,78L62,86" stroke="${N}" stroke-width="3" fill="none" stroke-linejoin="round"/>`,
light:`<path d="M58,22L98,8V40Z" fill="${G}" opacity=".45"/><path d="M42,22L2,8V40Z" fill="${G}" opacity=".45"/><path d="M40,30H60L66,88H34Z" fill="${K}" stroke="${N}" stroke-width="3"/><path d="M39,44H61L62.4,56H37.6ZM36.6,68H63.4L64.8,80H35.2Z" fill="${R}"/><rect x="42" y="20" width="16" height="10" fill="${G}" stroke="${N}" stroke-width="3"/><path d="M38,20H62L50,9Z" fill="${N}"/>${waves(94)}`,
balloon:`<path d="M50,10C72,10 82,28 78,44C74,58 60,66 56,72H44C40,66 26,58 22,44C18,28 28,10 50,10Z" fill="${R}"/><path d="M50,10C58,24 58,58 54,72H46C42,58 42,24 50,10Z" fill="${K}"/><path d="M45,72L45,80M55,72L55,80" stroke="${N}" stroke-width="2"/><rect x="42" y="80" width="16" height="11" rx="2" fill="${N}"/><path d="M8,32a7,7 0 0 1 12,-4a6,6 0 0 1 10,4Z" fill="#fff" opacity=".9"/><path d="M74,82a6,6 0 0 1 10,-3a5,5 0 0 1 9,3Z" fill="#fff" opacity=".9"/>`,
boat:`<path d="M51,14V70" stroke="${N}" stroke-width="3"/><path d="M54,16V64H84Z" fill="${K}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/><path d="M48,22V64H22Z" fill="${R}"/><path d="M16,70H86L74,84H28Z" fill="${N}"/>${waves(92)}`,
mount:`<circle cx="72" cy="28" r="12" fill="${G}"/><path d="M6,88L38,40L70,88Z" fill="${T}"/><path d="M32,88L62,30L94,88Z" fill="${N}"/><path d="M62,30L54,46L58,43L62,48L66,43L70,46Z" fill="${K}"/>`,
globe:`<path d="M18,48A32,32 0 0 0 82,48" stroke="${N}" stroke-width="3" fill="none"/><circle cx="50" cy="46" r="27" fill="#BFE3D6" stroke="${N}" stroke-width="3"/><path d="M36,30C44,28 46,36 42,40C38,44 44,50 38,56C32,54 28,44 30,36Z M56,26C64,26 72,34 72,42C66,44 64,50 58,48C54,42 60,36 54,32Z M54,58C60,56 66,60 62,68C56,70 52,64 54,58Z" fill="${T}"/><ellipse cx="50" cy="46" rx="12" ry="27" stroke="${N}" stroke-width="2" fill="none"/><path d="M23,46H77" stroke="${N}" stroke-width="2"/><path d="M50,80V88M38,92H62" stroke="${N}" stroke-width="4" stroke-linecap="round"/>`,
all:`${leaves(50,50,36,7,T,Math.PI*.55,Math.PI*1.25)}${leaves(50,50,36,7,T,Math.PI*.45,-Math.PI*.25)}${star(50,16,7,G)}${sw(20,24,.62)}`,
sprout:`<path d="M50,66V40" stroke="${T}" stroke-width="4"/><path d="M50,50C40,38 28,40 24,46C32,52 44,54 50,50Z" fill="${T}"/><path d="M50,44C60,30 74,32 78,36C70,44 58,48 50,44Z" fill="#2E8A6E"/><path d="M32,66H68L63,90H37Z" fill="${R}"/><rect x="29" y="62" width="42" height="7" rx="2" fill="#C23A2D"/>`,
coffee:`<path d="M40,30c-4,-6 4,-10 0,-16M52,30c-4,-6 4,-10 0,-16" stroke="${N}" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="82" rx="36" ry="7" fill="${K}" stroke="${N}" stroke-width="3"/><path d="M74,48C88,46 88,66 72,66" stroke="${N}" stroke-width="4" fill="none"/><path d="M24,40H76V58C76,72 66,80 50,80C34,80 24,72 24,58Z" fill="${K}" stroke="${N}" stroke-width="3"/><ellipse cx="50" cy="40" rx="26" ry="5" fill="#4A2C1C" stroke="${N}" stroke-width="3"/>`,
pencil:`<path d="M12,86C26,78 34,90 46,82S66,80 74,84" stroke="${N}" stroke-width="2.5" fill="none" stroke-linecap="round"/><g transform="rotate(-38 50 46)"><rect x="8" y="38" width="12" height="16" rx="2" fill="${R}"/><rect x="18" y="38" width="7" height="16" fill="#B9C2CF"/><rect x="25" y="38" width="48" height="16" fill="${G}" stroke="${N}" stroke-width="2"/><path d="M73,38L90,46L73,54Z" fill="${K}" stroke="${N}" stroke-width="2" stroke-linejoin="round"/><path d="M84.5,43.4L90,46L84.5,48.6Z" fill="${N}"/></g>`,
book:`<path d="M50,30C40,23 22,23 10,28V80C22,75 40,75 50,82Z" fill="${K}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/><path d="M50,30C60,23 78,23 90,28V80C78,75 60,75 50,82Z" fill="${K}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/><path d="M18,40C26,37 34,37 42,40M18,50C26,47 34,47 42,50M18,60C26,57 34,57 42,60M58,40C66,37 74,37 82,40M58,50C66,47 74,47 82,50" stroke="${S}" stroke-width="2" fill="none"/><path d="M70,26V46L74,42L78,46V25" fill="${R}"/>`,
moon:`<circle cx="50" cy="50" r="40" fill="${N}"/><path d="M60,22A30,30 0 1 0 78,62A23,23 0 1 1 60,22Z" fill="${G}"/>${star(72,30,5,K)}${star(30,70,3.5,K)}${star(80,46,3,K)}`,
tree:`<path d="M10,90H90" stroke="${N}" stroke-width="3"/><rect x="45" y="54" width="10" height="36" fill="${B}"/><circle cx="32" cy="50" r="15" fill="#2E8A6E"/><circle cx="68" cy="50" r="15" fill="#2E8A6E"/><circle cx="50" cy="36" r="22" fill="${T}"/><circle cx="58" cy="28" r="5" fill="#2E8A6E"/>`,
sun:`<path d="M50,52V92" stroke="${T}" stroke-width="4"/><path d="M50,74C40,64 30,66 26,70C34,78 44,78 50,74Z" fill="${T}"/>${petals}<circle cx="50" cy="38" r="10" fill="${B}"/>`,
rainbow:`${[[40,R],[33,G],[26,T],[19,S]].map(([r,c])=>`<path d="M${50-r},82A${r},${r} 0 0 1 ${50+r},82" stroke="${c}" stroke-width="7" fill="none"/>`).join('')}<path d="M2,86a8,8 0 0 1 14,-6a7,7 0 0 1 12,6Z M72,86a8,8 0 0 1 14,-6a7,7 0 0 1 12,6Z" fill="#fff" stroke="${N}" stroke-width="2"/>`,
year:`<path d="M50,50V16A34,34 0 0 1 84,50Z" fill="#F4B6C2"/><path d="M50,50H84A34,34 0 0 1 50,84Z" fill="#2E8A6E"/><path d="M50,50V84A34,34 0 0 1 16,50Z" fill="${R}"/><path d="M50,50H16A34,34 0 0 1 50,16Z" fill="#B9D3EE"/><circle cx="50" cy="50" r="34" fill="none" stroke="${N}" stroke-width="3"/><circle cx="50" cy="50" r="13" fill="${K}" stroke="${N}" stroke-width="3"/>${star(50,50,7,G)}`,
badge:`<path d="M38,60L28,92L40,86L46,96L52,66Z M62,60L72,92L60,86L54,96L48,66Z" fill="${V}"/>${(()=>{let p='';for(let i=0;i<24;i++){const a=Math.PI/12*i,q=i%2?26:31;p+=(i?'L':'M')+(50+q*Math.cos(a)).toFixed(1)+','+(42+q*Math.sin(a)).toFixed(1)}return `<path d="${p}Z" fill="${R}"/>`})()}<circle cx="50" cy="42" r="21" fill="${K}"/>${star(50,43,14,G)}`,
bag:`<path d="M38,26C38,12 62,12 62,26" stroke="${N}" stroke-width="4" fill="none"/><rect x="24" y="24" width="52" height="66" rx="16" fill="${V}"/><rect x="32" y="56" width="36" height="26" rx="6" fill="#B79BE0" stroke="${N}" stroke-width="2.5"/><rect x="24" y="40" width="52" height="7" fill="#553A7D"/><rect x="46" y="38" width="8" height="11" rx="2" fill="${G}"/>`,
board:`<rect x="12" y="20" width="76" height="52" rx="3" fill="${B}"/><rect x="17" y="25" width="66" height="42" fill="#24503F"/><path d="M27,58L34,36L41,58M29.6,50H38.4M47,36V58M47,36H53A5.2,5.2 0 0 1 53,46.6H47M47,46.6H54A5.7,5.7 0 0 1 54,58H47M75,40A9,10 0 1 0 75,54" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M24,72L18,92M76,72L82,92" stroke="${B}" stroke-width="4"/><rect x="58" y="69" width="10" height="3" fill="#fff"/>`,
cap:`<path d="M28,50V66C28,76 72,76 72,66V50L50,58Z" fill="#0E2442"/><path d="M50,24L92,40L50,56L8,40Z" fill="${N}"/><path d="M50,40L80,48V68" stroke="${G}" stroke-width="2.5" fill="none"/><path d="M76,68H84L86,80H74Z" fill="${G}"/><circle cx="50" cy="40" r="3" fill="${G}"/>`,
case:`<path d="M38,36V28C38,24 62,24 62,28V36" stroke="${N}" stroke-width="4" fill="none"/><rect x="14" y="36" width="72" height="48" rx="7" fill="#9C5B2E"/><path d="M14,54H86" stroke="#6E3E1E" stroke-width="3"/><rect x="44" y="49" width="12" height="11" rx="2" fill="${G}" stroke="${N}" stroke-width="2"/>`,
letter:`<rect x="16" y="42" width="68" height="44" rx="4" fill="#C23A2D"/><rect x="26" y="18" width="48" height="50" rx="2" fill="#fff" stroke="${N}" stroke-width="2.5"/><path d="M33,30H67M33,38H67M33,46H58" stroke="${S}" stroke-width="2.5"/><path d="M16,46L50,70L84,46V86H16Z" fill="${R}"/><path d="M16,86L42,64M84,86L58,64" stroke="${K}" stroke-width="2.5"/>`,
sound:`<path d="M14,40H30L56,18V82L30,60H14Z" fill="${N}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/><path d="M66,36A20,20 0 0 1 66,64M74,26A34,34 0 0 1 74,74" stroke="${R}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
again:`<path d="M24,44A28,28 0 0 1 74,34" stroke="${R}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M80,20L80,42L60,38Z" fill="${R}"/><path d="M76,56A28,28 0 0 1 26,66" stroke="${T}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M20,80L20,58L40,62Z" fill="${T}"/>${env(38,40,24,17,0,N)}`,
share:`${env(10,26,50,34,-12,T)}${env(40,44,50,34,10)}<circle cx="65" cy="61" r="9" fill="#C23A2D" stroke="${K}" stroke-width="2"/><path d="M65,66C59,62 60,57 63,57C64.5,57 65,58.5 65,58.5C65,58.5 65.5,57 67,57C70,57 71,62 65,66Z" fill="${K}"/>`,
root:`<path d="M6,58H94" stroke="${N}" stroke-width="3"/><circle cx="34" cy="30" r="20" fill="${T}"/><rect x="31" y="40" width="6" height="18" fill="${B}"/><path d="M34,58C34,68 24,72 18,84M34,58C36,70 34,78 36,90M34,58C38,66 48,70 52,80" stroke="${B}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="64" cy="66" r="15" fill="#fff" fill-opacity=".5" stroke="${N}" stroke-width="5"/><path d="M75,77L90,92" stroke="${N}" stroke-width="7" stroke-linecap="round"/>`,
puzzle:`<path d="M16,26H40C38,16 54,16 52,26H76V50C86,48 86,64 76,62V86H16Z" fill="${V}"/><g transform="translate(6 -6)"><path d="M54,58H78V90H54V78C64,80 64,66 54,68Z" fill="${R}"/></g><path d="M40,26C38,16 54,16 52,26" fill="none"/>`,
dawn:`<path d="M14,76A36,36 0 0 1 86,76Z" fill="${G}"/>${[0,1,2,3,4].map(i=>{const a=Math.PI*(1.1+i*.2);return `<path d="M${(50+44*Math.cos(a)).toFixed(1)},${(76+44*Math.sin(a)).toFixed(1)}L${(50+54*Math.cos(a)).toFixed(1)},${(76+54*Math.sin(a)).toFixed(1)}" stroke="${G}" stroke-width="4" stroke-linecap="round"/>`}).join('')}<path d="M4,76H96" stroke="${N}" stroke-width="3"/>${sw(44,2,.48)}`,
night:`<circle cx="50" cy="50" r="40" fill="${N}"/><path d="M40,18A22,22 0 1 0 60,50A17,17 0 1 1 40,18Z" fill="${G}"/>${star(70,26,4,K)}${star(78,44,3,K)}${env(46,52,32,22,-6)}`
};

// 테두리 구멍은 마스크 대신 한 개의 경로로 그린다(PDF에서 그림이 비트맵으로 바뀌지 않게).
const PERF=(()=>{const r=3.3,a=`A${r},${r} 0 0 0 `;const xs=[...Array(11)].map((_,i)=>(i+1)*100/12),ys=[...Array(14)].map((_,i)=>(i+1)*124/15);const f=v=>v.toFixed(2);let d=`M${r},0`;
 xs.forEach(x=>d+=`L${f(x-r)},0${a}${f(x+r)},0`);d+=`L${100-r},0${a}100,${r}`;
 ys.forEach(y=>d+=`L100,${f(y-r)}${a}100,${f(y+r)}`);d+=`L100,${124-r}${a}${100-r},124`;
 xs.slice().reverse().forEach(x=>d+=`L${f(x+r)},124${a}${f(x-r)},124`);d+=`L${r},124${a}0,${124-r}`;
 ys.slice().reverse().forEach(y=>d+=`L0,${f(y+r)}${a}0,${f(y-r)}`);return d+`L0,${r}${a}${r},0Z`})();
// 아직 못 받은 우표: 그림을 흑백으로 바꾸고 종이색에 22%만 섞는다(투명도·필터 없이).
const ghost=svg=>svg.replace(/#([0-9A-Fa-f]{6})\b/g,(_,h)=>{const n=parseInt(h,16),y=.3*(n>>16)+.59*(n>>8&255)+.11*(n&255),bg=[0xEF,0xE9,0xDE];return '#'+bg.map(c=>Math.round(c*.78+y*.22).toString(16).padStart(2,'0')).join('')}).replace(/fill="#fff"/g,'fill="#EAE4D9"');
function stampArt(st,locked){
 const f=locked?'#EFE9DE':FIELD[st.series],art=locked?ghost(M[st.motif]):M[st.motif];
 return `<svg viewBox="0 0 100 124" width="100" height="124" xmlns="http://www.w3.org/2000/svg"><path d="${PERF}" fill="${locked?'#F7F3EC':'#FFFDF8'}"/><rect x="7" y="7" width="86" height="110" rx="1.5" fill="${f}" stroke="${locked?'#BDB5A8':N}" stroke-width=".8"${locked?' stroke-dasharray="2.2 2"':''}/><g transform="translate(17 31) scale(.66)">${art}</g><line x1="12" y1="98" x2="88" y2="98" stroke="${locked?'#BDB5A8':N}" stroke-width=".4" opacity=".6"/></svg>`;
}
function swallowArt(){return `<svg viewBox="0 0 100 124" width="100" height="124" xmlns="http://www.w3.org/2000/svg">${sw(0,12,1)}</svg>`}
const STAMPS=[
{"id":"w10","series":"w","denomination":"10","unit":"단어","title":"영단어 10","goal":10,"condition":"영단어 10개를 익히면","brag":"영단어 10개를 익혔어요","motif":"env"},
{"id":"w50","series":"w","denomination":"50","unit":"단어","title":"영단어 50","goal":50,"condition":"영단어 50개를 익히면","brag":"영단어 50개를 익혔어요","motif":"swallow"},
{"id":"w100","series":"w","denomination":"100","unit":"단어","title":"영단어 100","goal":100,"condition":"영단어 100개를 익히면","brag":"영단어 100개를 익혔어요","motif":"box"},
{"id":"w300","series":"w","denomination":"300","unit":"단어","title":"영단어 300","goal":300,"condition":"영단어 300개를 익히면","brag":"영단어 300개를 익혔어요","motif":"plane"},
{"id":"w500","series":"w","denomination":"500","unit":"단어","title":"영단어 500","goal":500,"condition":"영단어 500개를 익히면","brag":"영단어 500개를 익혔어요","motif":"light"},
{"id":"w1000","series":"w","denomination":"1000","unit":"단어","title":"영단어 1,000","goal":1000,"condition":"영단어 1,000개를 익히면","brag":"영단어 1,000개를 익혔어요","motif":"balloon"},
{"id":"w2000","series":"w","denomination":"2000","unit":"단어","title":"영단어 2,000","goal":2000,"condition":"영단어 2,000개를 익히면","brag":"영단어 2,000개를 익혔어요","motif":"boat"},
{"id":"w3000","series":"w","denomination":"3000","unit":"단어","title":"영단어 3,000","goal":3000,"condition":"영단어 3,000개를 익히면","brag":"영단어 3,000개를 익혔어요","motif":"mount"},
{"id":"w5000","series":"w","denomination":"5000","unit":"단어","title":"영단어 5,000","goal":5000,"condition":"영단어 5,000개를 익히면","brag":"영단어 5,000개를 익혔어요","motif":"globe"},
{"id":"w7452","series":"w","denomination":"7452","unit":"단어","title":"모든 단어","goal":7452,"condition":"영단어 7,452개를 익히면","brag":"영단어 7,452개를 모두 익혔어요","motif":"all"},
{"id":"d1","series":"d","denomination":"1","unit":"일","title":"첫날","goal":1,"condition":"단어를 공부한 날이 1일이 되면","brag":"단어를 만난 날 1일","motif":"sprout"},
{"id":"d3","series":"d","denomination":"3","unit":"일","title":"사흘","goal":3,"condition":"단어를 공부한 날이 3일이 되면","brag":"단어를 만난 날 3일","motif":"coffee"},
{"id":"d7","series":"d","denomination":"7","unit":"일","title":"일주일","goal":7,"condition":"단어를 공부한 날이 7일이 되면","brag":"단어를 만난 날 7일","motif":"pencil"},
{"id":"d14","series":"d","denomination":"14","unit":"일","title":"두 주","goal":14,"condition":"단어를 공부한 날이 14일이 되면","brag":"단어를 만난 날 14일","motif":"book"},
{"id":"d30","series":"d","denomination":"30","unit":"일","title":"한 달","goal":30,"condition":"단어를 공부한 날이 30일이 되면","brag":"단어를 만난 날 30일","motif":"moon"},
{"id":"d50","series":"d","denomination":"50","unit":"일","title":"50일","goal":50,"condition":"단어를 공부한 날이 50일이 되면","brag":"단어를 만난 날 50일","motif":"tree"},
{"id":"d100","series":"d","denomination":"100","unit":"일","title":"100일","goal":100,"condition":"단어를 공부한 날이 100일이 되면","brag":"단어를 만난 날 100일","motif":"sun"},
{"id":"d200","series":"d","denomination":"200","unit":"일","title":"200일","goal":200,"condition":"단어를 공부한 날이 200일이 되면","brag":"단어를 만난 날 200일","motif":"rainbow"},
{"id":"d365","series":"d","denomination":"365","unit":"일","title":"1년","goal":365,"condition":"단어를 공부한 날이 365일이 되면","brag":"단어를 만난 날 365일","motif":"year"},
{"id":"r0","series":"r","denomination":"100","unit":"문제","title":"대표 100문제","goal":100,"condition":"대표 100문제를 모두 익히면","brag":"대표 100문제를 모두 익혔어요","motif":"badge"},
{"id":"r1","series":"r","denomination":"1800","unit":"단어","title":"중학 영어","goal":1800,"condition":"중학 영어 1,800개를 모두 익히면","brag":"중학 영어를 모두 익혔어요","motif":"bag"},
{"id":"r2","series":"r","denomination":"2250","unit":"단어","title":"고등 영어","goal":2250,"condition":"고등 영어 2,250개를 모두 익히면","brag":"고등 영어를 모두 익혔어요","motif":"board"},
{"id":"r3","series":"r","denomination":"1750","unit":"단어","title":"대학·학술 영어","goal":1750,"condition":"대학·학술 영어 1,750개를 모두 익히면","brag":"대학·학술 영어를 모두 익혔어요","motif":"cap"},
{"id":"r4","series":"r","denomination":"1652","unit":"단어","title":"업무 영어","goal":1652,"condition":"업무 영어 1,652개를 모두 익히면","brag":"업무 영어를 모두 익혔어요","motif":"case"},
{"id":"fletter","series":"f","denomination":"첫","unit":"","title":"첫 편지","goal":1,"condition":"첫 문제를 풀면","brag":"단어왔어의 첫 편지를 받았어요","motif":"letter"},
{"id":"fsound","series":"f","denomination":"첫","unit":"","title":"첫 소리","goal":1,"condition":"발음 듣기를 처음 쓰면","brag":"처음으로 발음을 들었어요","motif":"sound"},
{"id":"fagain","series":"f","denomination":"첫","unit":"","title":"다시 만난 단어","goal":1,"condition":"7일 뒤 복습을 처음 맞히면","brag":"7일 만에 다시 만난 단어를 맞혔어요","motif":"again"},
{"id":"fshare","series":"f","denomination":"첫","unit":"","title":"첫 공유","goal":1,"condition":"\"이 문제 친구에게 보내기\"를 처음 쓰면","brag":"친구에게 처음 문제를 보냈어요","motif":"share"},
{"id":"froot","series":"f","denomination":"10","unit":"개","title":"어원 탐험가","goal":10,"condition":"어원 설명을 10개 보면","brag":"어원 10개를 살펴봤어요","motif":"root"},
{"id":"fblank","series":"f","denomination":"100","unit":"개","title":"빈칸 달인","goal":100,"condition":"예문 빈칸 문제를 100개 맞히면","brag":"빈칸 문제를 100개 맞혔어요","motif":"puzzle"},
{"id":"fdawn","series":"f","denomination":"첫","unit":"","title":"아침 제비","goal":1,"condition":"오전 7시 전에 문제를 풀면","brag":"아침 7시 전에 단어를 만났어요","motif":"dawn"},
{"id":"fnight","series":"f","denomination":"첫","unit":"","title":"밤 편지","goal":1,"condition":"밤 11시 뒤에 문제를 풀면","brag":"밤 11시에 단어를 만났어요","motif":"night"}
];
const INK='#17335B',MUTE='#A39B8E',FONT="-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic',sans-serif";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// 앱(StampArt.draw)과 같은 자리에 글자를 그린다. 좌표는 우표 한 장 100×124 기준.
function stampSVG(st,locked){
 const c=locked?MUTE:INK,big=st.denomination.length>3?12:14;
 const text=`<g font-family="${FONT}" fill="${c}"><text x="12" y="23" font-weight="800"><tspan font-size="${big}">${esc(st.denomination)}</tspan>`+
  (st.unit?`<tspan dx="1.2" font-size="6" font-weight="700">${esc(st.unit)}</tspan>`:'')+`</text>`+
  `<text x="50" y="107" text-anchor="middle" font-size="${st.title.length>6?6.4:7.4}" font-weight="700">${esc(st.title)}</text>`+
  `<text x="50" y="114" text-anchor="middle" font-size="4.6" font-weight="700" opacity=".7">단어왔어</text></g>`;
 return stampArt(st,locked).replace(' width="100" height="124"','').replace(/<\/svg>$/,text+'</svg>');
}
window.WordArrivalStamps={STAMPS,SERIES_NAMES,stampSVG};
})();
