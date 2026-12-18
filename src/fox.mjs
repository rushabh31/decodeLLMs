// The decodeLLMs fox, taking a closer look. The book and glasses are drawn
// around the same muzzle and tufts as the fox in the diffusion lesson.
const star = (x,y,size,color) => `<g transform="translate(${x} ${y}) scale(${size})"><path fill="${color}" d="M0 -13Q1 -2 11 0Q1 1 0 13Q-1 1 -11 0Q-1 -2 0 -13Z"/></g>`
export const readingFox = `<svg class="scene" viewBox="0 -7 490 253" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
<ellipse cx="240" cy="224" rx="226" ry="9" fill="#ede9ff"/>
<g stroke-linecap="round" stroke-linejoin="round">
  <g class="fox-network"><g transform="translate(354 44) rotate(-13 52 35)">
    <path d="M0 12L48 0 96 12 48 36 0 12V58L48 0 96 58 48 36 0 58 48 72 96 12V58L48 72 0 12" fill="none" stroke="#ad9ee9" stroke-width="2.5"/>
    <path class="signal" stroke="#6b44d6" stroke-width="3" d="M0 58L48 36 96 12M0 12L48 0 96 58" pathLength="200" fill="none" stroke-dasharray="19 181" opacity="0"/>
    <g fill="#19b8a0"><circle cy="12" r="7.5"/><circle cy="58" r="7.5"/></g>
    <g fill="#8666ec"><circle cx="48" r="8.5"/><circle cx="48" cy="36" r="8.5"/><circle cx="48" cy="72" r="8.5"/></g>
    <g fill="#fb9e39"><circle cx="96" cy="12" r="7.5"/><circle cx="96" cy="58" r="7.5"/></g>
  </g></g>
  <g class="fox-chart"><g transform="translate(33 76) rotate(-12)">
    <path d="M0 0V56H76" stroke="#9388bb" stroke-width="3" fill="none"/>
    <path d="M7 44C29 45 31 2 45 13Q61 26 73 3L73 49H7Z" fill="#daf5f1"/>
    <path d="M7 44C29 45 31 2 45 13Q61 26 73 3" fill="none" stroke="#16aa99" stroke-width="4"/>
    <path class="trace" d="M7 44C29 45 31 2 45 13Q61 26 73 3" pathLength="100" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="14 86" opacity="0"/>
    <circle cx="73" cy="3" r="6" fill="#16aa99"/>
  </g></g>
  <g class="idea">
  <text x="86" y="48" fill="#6340cc" transform="rotate(-10 86 48)" style="font:600 34px Pen,cursive">Aha!</text>
  <path d="M146 49l14 6M151 33l14 12M159 67l-11 1" stroke="#805cdf" stroke-width="3.4"/>
  </g>
  <g fill="#77d5ba">
    <path d="M58 214C15 209 0 178 15 180Q32 180 58 214M53 208C29 200 12 139 34 151Q48 155 53 208"/>
    <path d="M409 218C419 173 445 146 453 165Q458 177 409 218M416 219C442 191 478 178 475 194Q473 207 416 219"/>
  </g>
  <path d="M397 222Q433 144 418 147Q405 143 397 222M411 222Q478 217 462 207Q447 201 411 222" fill="#26b29e"/>
  <g class="fox-tail">
  <path d="M276 198C339 180 373 190 385 121C440 170 398 236 304 222Z" fill="#e25416"/>
  <path d="M274 210C321 158 363 183 385 121Q397 206 274 210" fill="#ff842f"/>
  <path d="M337 171Q372 161 385 121Q411 142 407 173L396 166 390 183 377 168 364 178 358 164 351 174Z" fill="#fff4da"/>
  <path d="M346 171Q376 160 385 121Q379 162 363 168L358 164 351 174Z" fill="#fffbe9"/>
  </g>
  <path d="M178 125Q128 187 164 219H319Q353 194 300 125Z" fill="#ec601a"/>
  <g class="fox-head"><g transform="rotate(4 241 105)">
    <g class="ear-left">
      <path d="M174 91Q162 38 176 10Q198 15 222 46Z" fill="#ff832d"/>
      <path d="M182 78Q174 57 180 26Q199 40 210 59Z" fill="#d9501b"/>
      <path d="M184 68L182 46 191 54 192 46 204 62Z" fill="#ffb46a"/>
    </g>
    <g class="ear-right">
      <path d="M264 46Q289 16 312 10Q322 43 309 91Z" fill="#ff832d"/>
      <path d="M276 57Q291 35 305 26Q312 50 300 77Z" fill="#d9501b"/>
      <path d="M281 61L294 45 294 54 304 45 299 68Z" fill="#ffb46a"/>
    </g>
    <path d="M147 116L161 101L153 101Q176 81 185 63Q198 39 242 39Q286 40 299 66Q312 86 329 100L320 100L335 116Q292 159 242 159Q182 159 147 116Z" fill="#ff832d"/>
    <path d="M219 45Q242 41 231 29Q251 32 253 41L264 34 262 49" fill="#ff832d"/>
    <path d="M222 54Q234 48 240 51L234 57 248 54" stroke="#ffac56" fill="none" stroke-width="4"/>
    <path d="M147 116Q196 91 242 122Q285 92 335 116Q316 141 288 146L298 149Q241 175 184 149L193 145Q172 142 147 116Z" fill="#fff8df"/>
    <g fill="#fa956f"><ellipse cx="185" cy="121" rx="10" ry="5.5"/><ellipse cx="297" cy="121" rx="10" ry="5.5"/></g>
    <path d="M175 119l2-3m5 5 2-3m118 2 2-3m5 1 2-3" stroke="#fff1c5" stroke-width="2"/>
    <g class="fox-gaze">
     <g class="fox-eyes" fill="#242237">
      <ellipse cx="209" cy="100" rx="7" ry="9"/><ellipse cx="274" cy="100" rx="7" ry="9"/>
      <g fill="#fff"><circle cx="211" cy="97" r="2.6"/><circle cx="276" cy="97" r="2.6"/><circle cx="206" cy="103" r="1.1"/><circle cx="271" cy="103" r="1.1"/></g>
     </g>
    </g>
    <g fill="#242237">
      <path d="M228 118Q227 110 242 111Q257 110 255 118Q242 136 228 118"/>
    </g>
    <path d="M234 116Q237 114 241 115" stroke="#71617c" stroke-width="2.5" fill="none"/>
    <path d="M191 91Q195 82 203 82M262 91Q266 82 274 82" stroke="white" stroke-opacity=".7" stroke-width="3.5" fill="none"/>
    <g stroke="#29243c" fill="none">
      <path d="M242 123V128M233 132Q239 134 242 128Q245 134 251 132" stroke-width="2.6"/>
      <g stroke-width="4">
        <circle cx="206" cy="98" r="23"/><circle cx="277" cy="98" r="23"/>
        <path d="M170 87L183 93M230 96Q241 89 253 96M300 92L312 85"/>
      </g>
    </g>
  </g></g>
  <g class="fox-book">
  <path d="M242 161Q204 135 155 135L157 145L242 174L331 142 330 131Q276 134 242 161" fill="#fff6dd" stroke="#e5cab4" stroke-width="2.5"/>
  <path d="M242 161Q204 144 153 138M242 161Q287 143 332 136" stroke="#f2ddc6" fill="none" stroke-width="2.5"/>
  <path class="leaf" d="M242 162Q282 133 330 131L332 139Q283 144 242 169Z" fill="#fffcf1" stroke="#e3c5a6" stroke-width="1.4" opacity="0"/>
  <path d="M238 161L147 139 155 209 236 229H248L329 208 338 136 246 161" stroke="#5035b2" stroke-width="6" fill="#8264ed"/>
  <path d="M242 161H246L338 136 329 208 246 229H242" fill="#6547cf"/>
  <path d="M237 163V227Q242 230 247 227V163Z" fill="#472fa7"/>
  <path d="M162 149L226 165M259 166L322 148" stroke="#af96ff" stroke-width="2.5" opacity=".7"/>
  <g class="book-star">${star(289,182,1.5,'#fff3bc')}${star(302,169,.58,'#fff3bc')}
  </g>
  <path d="M179 213L192 217V237L185 231 179 234Z" fill="#fcad37"/>
  <path d="M144 194Q133 169 151 166Q167 164 168 177Q169 187 158 192Q151 196 144 194M337 193Q351 168 332 165Q315 164 316 178Q317 190 337 193" fill="#342a43"/>
  <path d="M148 179l6-2M329 176l6 2" stroke="#66536d" stroke-width="3"/>
  </g>
  <g transform="translate(31 202) scale(.81 1)">
    <path d="M0 0H99Q110 9 99 21H0Z" fill="#fff3df" stroke="#7758dc" stroke-width="5"/>
    <path d="M0 0H89Q99 10 89 21H0Q-7 11 0 0" fill="#9479ef"/>
    <path d="M8 7H22M8 13H36" stroke="#d7cafd" stroke-width="2.5"/>
    <path d="M127 -20H29Q20 -9 29 -1H127" fill="#fff3df" stroke="#13a18e" stroke-width="5"/>
    <path d="M127 -20H43Q34 -9 43 -1H127Q133 -11 127 -20" fill="#37c6ad"/>
    <path d="M111 -18V-4M116 -18V-4" stroke="#127d79" stroke-width="3"/>
    <g transform="rotate(5 103 -20)">
      <path d="M14 -38H89Q97 -29 89 -19H14" fill="#fff7ea" stroke="#f08a34" stroke-width="5"/>
      <path d="M14 -38H77Q84 -27 77 -19H14Q9 -28 14 -38" fill="#ffbc47"/>
      <path d="M21 -29H39" stroke="#fff3c9" stroke-width="3"/>
    </g>
  </g>
  <g class="fox-spark">${star(18,48,.87,'#ffb929')}${star(127,119,1.15,'#ffb929')}${star(361,20,.76,'#ffb929')}${star(465,121,1.1,'#ffb929')}
  </g>
  <g class="fox-spark small-stars">${star(65,140,.53,'#ad94fa')}${star(332,34,.55,'#ad94fa')}${star(346,117,.66,'#ad94fa')}
  </g>
</g>
</svg>`
