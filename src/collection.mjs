// The two lists share twelve papers. Keep their original route, year and saved ID.
import fs from 'node:fs'
import assert from 'node:assert/strict'
const read=url=>JSON.parse(fs.readFileSync(new URL(url,import.meta.url),'utf8'))
const {entries,commit}=read('../research/llm-top-100.json')
export const newGuides=new Map()
export const top100=new Map()
export const categories=new Map()
export const listName='LLM Top 100'
export const topicLabels=['Transformers','GPT models','Scaling laws','Open models','Architecture','Alignment','Prompting','Fine-tuning','Retrieval','Agents','Code','Multimodal','Long context','Reasoning','Inference','Evaluation']
export const topics=entries.filter((e,i)=>!i||e.topic!==entries[i-1].topic).map(e=>e.category)
export const sourceList='https://github.com/johnsonlee/llm.johnsonlee.io/blob/'+commit+'/llm-must-read-top-100-papers.md'
// The full concept is also indexed. Compact badges leave room for the year on phones.
const badges={
 3:'GPT-1',4:'Text to text',5:'RoBERTa',8:'Codex',9:'RLHF',10:'GPT-4',11:'Safety rules',
 14:'Emergence',15:'Metrics',16:'Data reuse',17:'LLaMA',18:'Llama 2',19:'Llama 3',20:'Sliding window',
 21:'MoE',22:'Latent attention',23:'DeepSeekMoE',24:'DeepSeek-R1',25:'Hybrid thinking',26:'Distillation',
 27:'FlashAttention',28:'FlashAttention-2',29:'GQA',30:'RoPE',31:'Mamba',32:'Ring Attention',33:'ModernBERT',
 34:'RLHF',35:'RLAIF',37:'GRPO',38:'SPIN',39:'DAPO',40:'Process reward',42:'Zero-shot CoT',43:'Tree of Thoughts',
 44:'Self-consistency',46:'Prompting',47:'Test-time scaling',48:'STaR',50:'QLoRA',51:'DoRA',52:'Prefix tuning',53:'PEFT',
 54:'LLaMA-Factory',56:'MTEB',57:'Late interaction',58:'GraphRAG',59:'RAGAS',60:'Self-RAG',61:'Hallucinations',
 62:'Tool use',63:'Skill library',64:'Agent memory',65:'SWE-bench',66:'Agent interfaces',67:'Agent workflows',
 68:'Agent simulation',69:'Code infilling',70:'DeepSeek-Coder',71:'AlphaCode',72:'Qwen2.5-Coder',73:'AlphaCodium',
 75:'LLaVA',76:'Gemini',77:'ColPali',78:'Pixtral',79:'Molmo',80:'ALiBi',81:'YaRN',82:'LongBench v2',
 83:'Self-Route',84:'MRCR',85:'Reasoning RL',86:'Reasoning',87:'Budget forcing',88:'Kimi k1.5',89:'LIMO',
 90:'Long CoT',91:'GPTQ',92:'AWQ',93:'PagedAttention',94:'Draft decoding',95:'Medusa',96:'FineWeb',
 97:'MMLU',98:'GPQA',99:'IFEval',100:'ARC-AGI'
}
for(const [i,row] of entries.entries()){
 assert.equal(row.n,i+1)
 let id=row.existing
 if(!id){
   const path='../collection/'+row.n+'.json'
   const item=read(path)
   id=item.id
   assert.match(id,/^[a-z0-9-]+$/)
   const {name,headline}=item
   row.keywords=item.concept
   const concept=badges[row.n]
   const c={id,name,concept,headline,category:row.category,year:row.year}
   assert(Object.values(c).every(Boolean),path)
   const lab=new URL('../experiments/'+row.n+'.mjs',import.meta.url)
   const experiment=(await import(lab)).default
   newGuides.set(id,{...item,experiment,...c,catalog:c,source:row.paper||row.url,row})
 }
 assert(!top100.has(id),'Duplicate Top 100 entry '+id)
 top100.set(id,row)
 categories.set(row.category,topicLabels[row.topic-1])
}
assert.equal(entries.length,100)
export function listMap(articles){
 const ids=new Map(articles.map(p=>[p.id,p]))
 const lines=['# LLM Must-Read Top 100','',
 'The [reading list]('+sourceList+') includes papers, reports and two web essays. This index keeps the original order. Each link opens the illustrated guide for the work at the listed URL. The library displays the source title and also indexes the list’s shorter name.','',
 '[Open the collection](https://decodellms.com/?category=LLM+Top+100#library)','']
 for(const [id,e] of top100){
   const a=ids.get(id)
   assert(a,'Missing guide '+id)
   if(e.existing)assert.equal(a.source.replace(/v\d+$/,''),e.url.replace(/v\d+$/,''),id)
   if(entries[e.n-2]?.category!==e.category)lines.push('','## '+e.category,'')
   lines.push(e.n+'. ['+a.title+'](https://decodellms.com/papers/'+id+') · [Listed source]('+e.url+')')
 }
 return lines.join('\n')+'\n'
}
