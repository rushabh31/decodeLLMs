// Compare two built editions. Use a separate build of the earlier commit so
// that the checks include authored HTML, the special pilot and the catalog.
import {readFileSync} from 'node:fs'
import {join,resolve} from 'node:path'
import assert from 'node:assert/strict'

const before=process.argv[2],after=process.cwd()
assert(before&&resolve(before)!==after,'Pass the directory containing the earlier build.')
const read=(root,file)=>readFileSync(join(root,file),'utf8')
const catalog=root=>JSON.parse(read(root,'coverage.json')).articles
const previous=catalog(before),current=catalog(after)
const links=(html,re)=>new Set([...html.matchAll(re)].map(m=>m[1]))
const figures=article=>new Set(article.topics.flatMap(t=>t.animations.flatMap(a=>a.refs.map(r=>JSON.stringify(r)))))
const base=url=>url.replace(/#page=\d+$/,'')
const sections=html=>new Map([...html.matchAll(/<section [^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)]
 .map(([,id,body])=>[id,(body.match(/<p(?: [^>]*)?>.*?<\/p>/gs)||[]).join(' ')
 .replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()]))
const counts={guides:0,originalIds:0,externalLinks:0,changedPageLinks:0,sourceFigures:0,mainSections:0,topics:0,unchangedTopics:0}
const pending=[]
assert.deepEqual(previous.map(a=>a.id),current.map(a=>a.id),'Guide order or membership changed')
for(const [i,doc] of current.entries()){
 const old=previous[i],id=doc.id
 for(const key of ['concept','name','category','title','year','authors','source','figures','controls','tables'])
   assert.equal(doc[key],old[key],id+' '+key)
 assert.equal(doc.reading.url,old.reading.url,id+' visual reading')
 assert.deepEqual(doc.topics.map(t=>t.anchor),old.topics.map(t=>t.anchor),id+' topics')
 assert.deepEqual(figures(doc),figures(old),id+' source figure IDs or sheets')
 counts.sourceFigures+=figures(old).size
 const [original,updated]=[before,after].map(root=>read(root,'dist/papers/'+id+'.html'))
 const ids=html=>links(html,/<[^>]+?\sid="([^"]+)"/g)
 const destinations=ids(updated)
 for(const anchor of ids(original)){
   assert(destinations.has(anchor),id+' lost #'+anchor)
   counts.originalIds++
 }
 const urls=html=>links(html,/\bhref="([^"]+)"/g)
 const now=urls(updated)
 for(const url of urls(original)){
   if(url.startsWith('#')){
     assert(destinations.has(url.slice(1)),id+' missing destination '+url)
     continue
   }
   if(url.includes('/assets/')||url.startsWith('data:'))continue
   if(url.startsWith('https:'))counts.externalLinks++
   if(now.has(url))continue
   assert(base(url)!==url&&[...now].some(u=>base(u)===base(url)),id+' lost '+url)
   console.log(id+' updated source page · '+url)
   counts.changedPageLinks++
 }
 const oldSections=sections(original),newSections=sections(updated)
 const intro=html=>html.match(/<p class="intro">.*?<\/p>/s)?.[0]
 assert(intro(updated)&&intro(original),id+' missing intro')
 if(intro(updated)===intro(original))pending.push(id+' intro')
 for(const [key,text] of oldSections){
   if(!text||key.startsWith('paper-'))continue
   assert(newSections.get(key),id+' empty section '+key)
   if(key.startsWith('step-')||id==='diffusion'&&key!=='check')counts.mainSections++
   if(newSections.get(key)===text)pending.push(id+'#'+key)
 }
 for(const {anchor} of doc.topics){
   const b=oldSections.get(anchor),a=newSections.get(anchor)
   assert(a&&b,id+' empty section '+anchor)
   counts.topics++
   if(a===b){
     counts.unchangedTopics++
     pending.push(id+'#'+anchor)
   }
 }
 counts.guides++
}
console.log(counts)
if(process.argv.includes('--rewrite'))
 assert.equal(pending.length,0,'Unchanged explanations include '+pending.slice(0,5).join(', '))
