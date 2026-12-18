// All drawings in the toy data distribution are built from these paths.
function foxSvg(i=0){
 const [bg,leaf,shadow,coat,ear]=[
 ['#e0d9ff','#9991dc','#b5a6ec','#ff802d','#dc4c15'],
 ['#d6f2ee','#509d91','#99d7c6','#f37d28','#c74214'],
 ['#fae1d5','#df988c','#f4b995','#ad6749','#7c372c'],
 ['#cce9fc','#739cca','#9ccfea','#fffaf0','#9aa6bc'],
 ['#fce8ad','#ba832c','#efc66e','#f56324','#c84212'],
 ['#304377','#7791cc','#526aa6','#ff9637','#df501b'],
 ['#f9d9ea','#ce88b7','#e9b1c8','#d85525','#96351c'],
 ['#b5e8cd','#3c9470','#71c8a3','#ef882d','#c64d1d']][i]
 const cream='#fffae6',ink='#242237',tail=i%2?'translate(260 0) scale(-1 1)':''
 const star=(x,y,s)=>'<path transform="translate('+x+' '+y+') scale('+s+')" fill="#fffef3" d="M0 -13 Q1 -1 10 0 Q1 1 0 13 Q-1 1 -10 0 Q-1 -1 0 -13Z"/>'
 const eyes=i%3===1?'<path d="M74 114q8 10 16 0M143 114q8 10 16 0" fill="none" stroke="'+ink+'" stroke-linecap="round" stroke-width="5"/>':'<g fill="'+ink+'"><ellipse cx="84" cy="111" rx="6" ry="8"/><ellipse cx="149" cy="111" rx="6" ry="8"/></g><g fill="white"><circle cx="86" cy="108" r="1.9"/><circle cx="151" cy="108" r="1.9"/></g>'
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 260" width="520" height="520">
 <rect width="260" height="260" fill="${bg}"/>
 ${star(209,56,1.23)}${star(29,92,.85)}${star(111,29,.55)}${star(235,99,.65)}
 <path fill="${shadow}" d="M0 224 Q31 192 94 212 T260 211V260H0Z"/>
 <g fill="${leaf}">
 <path d="M42 218Q-7 199 11 183Q23 177 42 218M44 212Q12 151 32 153Q49 156 44 212M47 220Q51 163 67 178Q75 190 47 220"/>
 <path d="M217 211Q208 153 226 155Q241 158 217 211M222 218Q240 163 255 180Q264 194 222 218"/>
 <ellipse cx="136" cy="229" rx="87" ry="8"/></g>
 <g transform="${tail}">
 <path fill="${ear}" d="M119 210C163 189 198 179 202 116C242 143 237 199 209 219Q188 236 135 229Z"/>
 <path fill="${coat}" d="M121 218C151 168 185 195 201 116Q237 195 189 213Z"/>
 <path fill="${cream}" d="M168 166Q194 151 201 116Q232 136 229 175L216 163L214 179L201 163L189 172L185 160Z"/>
 <path fill="${coat}" d="M81 144Q18 220 84 230H162Q201 205 151 139Z"/>
 <path fill="${ear}" d="M70 189Q76 205 87 204L90 228Q64 225 70 189M161 191Q169 210 149 226L144 207Z"/>
 <path fill="${cream}" d="M84 144Q76 167 99 198L98 187L116 211L131 187L131 198Q155 166 148 140Z"/>
 <g fill="${ink}"><path d="M86 203L104 210L108 229Q76 236 83 222L87 218ZM129 210L146 203L144 218Q161 234 126 229Z"/></g>
 <g transform="rotate(${[-3,7,3,-6,8,-9,0,5][i]} 116 120)">
 <path d="M52 94Q41 49 52 23Q75 28 98 58L138 58Q163 29 184 23Q192 54 181 96Z" fill="${coat}"/>
 <path fill="${ear}" d="M58 88Q50 66 56 38Q76 54 83 70ZM151 66Q168 43 179 38Q184 65 175 88Z"/>
 <path fill="${coat}" d="M29 126L42 111L34 111Q55 96 66 73Q78 53 117 51Q159 53 171 77Q183 99 200 111L191 111L204 126Q169 166 116 166Q58 164 29 126Z"/>
 <path fill="${cream}" d="M29 126Q75 104 116 134Q156 105 204 126Q180 154 159 154L167 158Q115 181 65 158L74 154Q51 151 29 126Z"/>
 <g fill="#f59873"><ellipse cx="65" cy="131" rx="10" ry="5"/><ellipse cx="167" cy="131" rx="10" ry="5"/></g>
 ${eyes}
 <path d="M103 129Q102 121 116 122Q130 121 129 129Q116 147 103 129" fill="${ink}"/>
 <path d="M116 134V139M107 143Q113 145 116 139Q119 145 125 143" stroke="${ink}" fill="none" stroke-width="2.6" stroke-linecap="round"/>
 </g></g>
 ${star(209,239,.6)}${star(27,219,.55)}
 </svg>`
}
function canvas(w,h=w){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function rng(s){return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)+.5)/4294967296}
function gauss(r){return Math.sqrt(-2*Math.log(r()))*Math.cos(Math.PI*2*r())}
const beta=[0],ab=[1]
for(let i=1;i<=1000;i++){beta[i]=.0001+.0199*(i-1)/999;ab[i]=ab[i-1]*(1-beta[i])}
const foxes=Array.from({length:8},(_,i)=>{const el=new Image();el.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(foxSvg(i));return el})
const drawingsReady=Promise.all(foxes.map(img=>img.decode()))
