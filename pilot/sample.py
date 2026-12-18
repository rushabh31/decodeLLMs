from playwright.sync_api import sync_playwright
from pathlib import Path
import json
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 t=b.new_page()
 t.set_content('<script>'+Path('fox.js').read_text()+Path('sampler.js').read_text()+'</script>')
 t.evaluate('drawingsReady.then(()=>true)')
 runs={}
 for seed in range(1,40):
  j=t.evaluate('''seed=>{sample(seed);return templates.findIndex(a=>a.every((x,i)=>Math.abs((x+1)*127.5-path.at(-1)[0].data[i+Math.floor(i/3)])<1))}''',seed)
  print(seed,j,flush=True)
  if j in runs:continue
  runs[j]=t.evaluate('''seed=>{
   function pic(d){bc.putImageData(d,0,0);return buf.toDataURL('image/webp',.92)}
   let state={},estimate={}
   for(let [x,avg,t] of path){
    if([1000,975,950,925,900,875,850,825,800,775,750,725,700,675,650,625,600,575,550,525,500,475,450,425,400,375,350,325,300,275,250,225,200,175,150,125,100,75,50,25,0].includes(t)){
     state[t]=pic(x);estimate[t]=pic(avg)
    }
   }
   return {seed,state,estimate}
  }''',seed)
  if len(runs)>=3 and 0 in runs:break
 assert 0 in runs
 Path('runs.json').write_text(json.dumps([runs[0]]+[v for k,v in runs.items() if k!=0][:2]))
