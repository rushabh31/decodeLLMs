// A teaching reference belongs beside the particular experiment it informed.
// It is separate from the primary citations attached to original figure numbers.
export function visualReading({title,url,lesson}){
 const esc=PI.escape
 return `<aside class="visual-reading" aria-label="Related illustrated explanation">
 <strong>Compare the diagrams</strong>
 <p>${esc(lesson)}</p>
 <a href="${esc(url)}" target="_blank" rel="noopener">${esc(title)} ↗</a>
 </aside>`
}

export function validateReading(id,reading,html){
 if(!reading?.title || !reading.lesson || !reading.label || new URL(reading.url).protocol!=='https:')
   throw Error('Incomplete visual reading for '+id)
 if(html.split('class="visual-reading"').length!==2)
   throw Error(id+' needs one illustration matching '+reading.label)
}

export function readingMap(articles){
 const lines=['# Illustrated explanations and original exercises','',
  'Use the first link to try a decodeLLMs exercise. The second opens the illustrated explanation that informed it. Some sources explain a shared technique or one part of a larger paper. The original publications, results and figure numbers are indexed in the [paper map](PAPER-MAP.md) and [figure map](FIGURE-MAP.md).','']
 for(const [category,group] of Map.groupBy(articles,a=>a.category)){
   lines.push('## '+category,'')
   for(const {id,name,reading} of group){
     const {title,url,lesson,anchor}=reading
     lines.push('### ['+name+'](https://decodellms.com/papers/'+id+'#'+anchor+')','',
       '['+title+']('+url+')','',lesson,'')
   }
 }
 return lines.join('\n')
}
