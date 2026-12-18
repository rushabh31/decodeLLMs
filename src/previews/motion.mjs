// Times are absolute seconds from the start of the preview. Only the active tile is mounted.
const timed=(name,t,d,art,props='')=>
  `<g class="cue ${name}" style="--at:${t}s;--span:${d}s;${props}">${art}</g>`
export const motion={
  step:(n,art)=>timed(n===3?'appear':'beat',(n-1)*1.6,n===3 ? .14 : 1.6,art),
  show:(n,art)=>timed('appear',(n-1)*1.6,.26,art),
  move:(t,d,x,y,art)=>timed('travel',t,d,art,`--dx:${x}px;--dy:${y}px`),
  pop:(t,art)=>timed('arrive',t,.32,art),
  trace:(t,d,path)=>timed('draw',t,d,path.replace('<path ','<path pathLength="1" '))
}
