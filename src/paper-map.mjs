// Emit a browsable chapter index from exactly the same records as the live guides.
export function paperMap(articles){
 const sum=f=>articles.reduce((n,a)=>n+f(a),0)
 const map=['# Inside the papers','',
  'Start with an illustrated guide or jump to a specific question. Each question has a companion source link. The page numbers count PDF sheets from the first page of the cited edition. Some PDF readers ignore the page link, so the section or figure label is included too.','',
  articles.length+' guides · '+sum(a=>a.topics.length)+' deeper sections · '+sum(a=>a.tables)+' tables · '+sum(a=>a.figures)+' illustrations · '+sum(a=>a.controls)+' sliders · '+articles.length+' everyday examples','',
  'An [index of the original figures](FIGURE-MAP.md) pairs each PDF page with its interactive illustration. The [visual review](VISUAL-REVIEW.md) explains the teaching goals.',
  '',
  'These are teaching guides. Worked examples illustrate the methods. Experimental results come from the cited publications. See the [Transformer audit](TRANSFORMER-AUDIT.md) for a section-by-section comparison.','']
 const groups=Map.groupBy(articles,a=>a.category)
 for(const [category,group] of groups) {
   map.push('## '+category,'')
   for(const a of group){
     const url='https://decodellms.com/papers/'+a.id
     map.push('### ['+a.title+']('+url+')','',a.authors+' · '+a.year+' · [Original source]('+a.source+')','')
     map.push('Everyday example · ['+a.everyday.question+']('+url+'#'+a.everyday.anchor+')','')
     map.push('A closer look · ['+a.clarification.heading+']('+url+'#'+a.clarification.anchor+')','')
     for(const t of a.topics)map.push('- ['+t.heading+']('+url+'#'+t.anchor+') — ['+t.ref+(t.source.includes('#page=')?' · PDF p. '+t.source.split('#page=')[1]:'')+']('+t.source+')')
     map.push('')
   }
 }
 return map.join('\n')
}
