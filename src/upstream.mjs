// Pin the list for deterministic offline builds. Only identical links share a guide.
import fs from 'node:fs'
import assert from 'node:assert/strict'
const {commit,entries}=JSON.parse(fs.readFileSync(new URL('../research/upstream.json',import.meta.url)))
export const sourceNames = Map.groupBy(entries, e=>e.id)
export function checkSources(catalog){
 const guides=new Map(catalog.map(c=>[c.id,c]))
 assert.equal(guides.size,catalog.length,'Duplicate guide ID')
 const byLink=new Map()
 for(const e of entries){
  const guide=guides.get(e.id)
  assert(guide,'Missing guide for '+e.title)
  assert(['http:','https:'].includes(new URL(e.url).protocol))
  if(byLink.has(e.url))assert.equal(byLink.get(e.url),e.id,e.url)
  byLink.set(e.url,e.id)
  assert(sourceNames.get(e.id).some(r=>r.year===guide.year),'Check publication year for '+e.id)
 }
 assert.equal(byLink.size,sourceNames.size,'Different listed URLs must have their own guides')
}
export function upstreamMap(articles){
 checkSources(articles)
 const out=['# Reading list coverage','',
 'All '+entries.length+' entries in the [pinned reading list](https://github.com/awelist/awesome-ai-research-papers/blob/'+commit+'/README.md) lead to '+sourceNames.size+' distinct guides. The title and year on the left follow the list. Each guide cites the edition used for its diagrams.','',
 'The 1989 entry “Neural Networks and Deep Learning” points to the same Nature article as “Learning Representations by Back-Propagating Errors” (1986). Both names are searchable. The year filter uses the 1986 article. This internal index preserves the original categories. The public library organizes papers by subject. The Elements of Statistical Learning uses the first edition year in the catalog and follows the authors’ corrected second edition in the guide. The Illustrated Transformer is a reading companion to Jay Alammar’s web essay.','',
 'See the [topic index](PAPER-MAP.md) and [original figure index](FIGURE-MAP.md). The catalog adapts the work of awelist and contributors under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).','']
 for(const [category,rows] of Map.groupBy(entries,e=>e.category)){
  out.push('## '+category,'','| Year | Original list entry | Illustrated guide |','|---|---|---|')
  for(const {year,url,id,title} of rows)out.push('| '+year+' | ['+title.replaceAll('|','&#124;')+']('+url+') | ['+articles.find(a=>a.id===id).name+'](https://decodellms.com/papers/'+id+') |')
  out.push('')
 }
 return out.join('\n')
}
