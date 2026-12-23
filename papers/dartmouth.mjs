export default {
  id:'dartmouth', year:1955,
  title:'A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence',
  authors:'John McCarthy, Marvin L. Minsky, Nathaniel Rochester and Claude E. Shannon',
  source:'https://raysolomonoff.com/dartmouth/boxa/dart564props.pdf',
  intro:"Turn “Bring the green book from the reading room” into several tests. The library helper is an invented way to try the Dartmouth proposal’s idea that distinct parts of intelligent behavior can be studied separately.",
  sections:[
    {
      heading:"What would the helper have to do?",
      text:"Split the request into an object, its color and a place. Test whether the helper understands those clues while it is still at the desk. In another test give it the destination and see whether it follows the route. This lets you find out where a failed request broke down. The proposal suggests that features of intelligence might be described precisely enough for a machine to act them out, or **simulate** them. It calls for ten researchers to spend two months on questions like these in summer 1956.",
      figure:{
        alt:'A written request leads through a sequence of jobs toward finding a green book.',h:205,label:'Library task step',min:1,max:3,step:1,value:1,
        draw(v,g){
          const {text,rect,path,flow}=g
          return text(128,34,'Read the request',22)+text(320,34,'Choose a place',22)+text(523,34,'Find the book',22)
            +rect(66,62,125,98,v===1?'#dceaff':'#f2f0f7',8)+path('M91 87H167M91 109H160M91 131H143','#285db5',4)
            +(v>=2?flow(201,110,251,110):'')+rect(264,62,113,98,v===2?'#e6ddff':'#f2f0f7',8)+path('M288 137V87H347V111H315V137','#6746ce',4)
            +(v===3?flow(387,110,442,110):'')+path('M483 71H552V149H483Q472 146 472 136V84Q472 71 483 71Z','#00796e',3,v===3?'#c8f2e6':'#f2f0f7')
            +path('M485 149V80M496 103H536','#00796e',3)
        },
        readout:v=>['Identify the green book as the requested object and the reading room as the place.','Use the room name to select which shelves to check.','Compare the objects on a shelf to the clues for the green book.'][v-1],
        note:"Invented library task. The proposal supplies a conjecture and research agenda."
      }
    },
    {
      heading:"How can a new word reuse a rule?",
      text:"Teach the helper that both a book and a map can be a “loan item.” Once it recognizes something as a map, it can apply the borrowing rule for loan items. A chair has no path to that rule. The proposal asks whether learning a new word can include learning the consequences of phrases using that word.\nA reference volume may look like a book and still need to stay inside. A useful helper has to check the local policy too.",
      figure:{
        alt:'Choosing an object reveals whether a rule licenses calling it a loan item.',h:203,label:'Object in front of the helper',min:1,max:3,step:1,value:1,
        draw(v,g){
          const {text,tag,flow,rect,path}=g
          const noun=['Book','Map','Chair'][v-1], valid=v<3
          return rect(36,36,147,123,'#dceaff',9)
            +[path('M74 90V56H145V93H75Z','#285db5',3,'#fff'),path('M68 61L93 51L118 62L147 53V88L118 97L93 86L68 97Z','#285db5',3,'#fff'),path('M91 57H121V79H137V97H107V108M131 97V108','#285db5',4)][v-1]
            +text(109,143,noun,24,'#285db5')+flow(197,99,267,99)
            +tag(420,99,valid?'Loan item':'Rule gives no match',valid?'#c8f2e6':'#f2f0f7',valid?'#00796e':'#555571',271,55,23)
        },
        readout(v){return v<3?'The '+['book','map'][v-1]+' satisfies the toy loan-item rule.':'The supplied rules do not classify a chair as a loan item.'},
        note:"In this example the helper checks whether the object meets the borrowing rule. The proposal’s Topic 2 asks how a program could use language to work out what to do."
      }
    },
    {
      heading:"Which clue survives when the book turns?",
      text:"From above, the helper sees a flat green rectangle. From the edge, it may see the spine and a stack of page edges, with little of the cover visible. From an angle the outline changes again. An **abstraction** preserves useful properties across changes that do not alter what we mean by “book.” A painted storage box can share the color, but opening it would reveal very different evidence.\nThe proposal discusses concept formation with hypothetical neuron nets and separately asks researchers to classify forms of abstraction. The book views help make those questions testable.",
      figure:{
        alt:'Several stylized views occupy fixed positions. A focus marker points to the current clue used to identify the same object.',h:204,label:'View of the same book',min:1,max:3,step:1,value:1,
        draw(v,g){
          const {text,path,rect,line}=g
          return [110,320,530].map((x,i)=>{
            const shape=[rect(x-34,66,68,66,'#dceaff',4,'#285db5',2),path('M'+(x-70)+' 81H'+(x+70)+'V111H'+(x-70)+'Z','#285db5',3,'#dceaff'),
              path('M'+(x-54)+' 73l72-15 37 51-76 20Z','#285db5',3,'#dceaff')][i]
            return (v===i+1?rect(x-87,33,174,129,'#e6ddff',8):'')+shape
              +text(x,188,['Cover','Page edges','Angled view'][i],22,v===i+1?'#6746ce':'#555571')
          }).join('')
        },
        readout(v){return ['A cover provides shape and color.','The edge view shows the pages.','An angled view changes the outline while preserving other clues.'][v-1]},
        note:"Invented book views. The proposal mentions earlier work on neuron nets and leaves open how to form such concepts."
      }
    },
    {
      heading:"Can a correct shelf test still miss the book?",
      text:"Suppose the machine knows how to check any individual shelf. With two rooms of three shelves each, testing everywhere may take six checks. A reliable rule that points to the reading room limits that to three. A bad hint can prevent a correct checker from seeing the shelf that holds the book.\nTry both views and count the candidates. The proposal distinguishes finding a good procedure from having a mechanical way to verify a proposed answer.",
      figure:{
        alt:'Two rooms each hold three shelves. A location rule eliminates the need to check the second room.',h:216,label:'Use the room rule',min:0,max:1,step:1,value:1,
        draw(v,g){
          const {text,rect,line}=g
          return [0,1].map(i=>{
            const x=37+i*303,skip=v&&i
            return text(x+130,35,i?'Workroom':'Reading room',24)
              +Array.from({length:3},(_,j)=>rect(x+j*88,64,71,65,skip?'#f2f0f7':'#c8f2e6',7)
                +line(x+9+j*88,113,x+62+j*88,113,skip?'#b6b2c6':'#00796e',4)
                +text(x+36+j*88,102,j+1,23,skip?'#777388':'#00796e')).join('')
          }).join('')+text(320,189,'Up to '+(v?3:6)+' checks',24,'#6746ce')
        },
        readout(v){return v?'The clue leaves three shelves in the search.':'Both rooms remain in the search, so up to six checks are needed.'},
        note:"Invented shelf search. The three-check guarantee assumes the room clue is right.",
      },
      aside:{
        title:'How could a bad shortcut hurt?',
        ref:'Proposal, topic 4',
        formula:'2 rooms × 3 shelves = 6 candidate locations',
        body:"A goal test says whether a particular shelf holds the requested item. A search rule selects which shelf to test. Logging both misses and checks can expose a shortcut that looks fast because it skipped the correct location."
      }
    },
    {
      heading:"When does changing a rule count as improvement?",
      text:"If the helper keeps checking the wrong room, try one other plausible route. After finding a book, adjust the preference for the successful route, then test with another request. If a route fails, keep the result and let the next trial use it as evidence. The paper proposes self-improvement and asks whether guided randomness can help get past an unproductive routine. Our particular update rule is invented.\nThe full proposal describes seminars, exchange of prior work and small-group investigations. Its research statements give different starting points for testing this broad conjecture.",
      figure:{
        alt:'A route trial branches to a successful rule update or back to another attempt when no book is found.',h:211,label:'Outcome of the route trial',min:0,max:1,step:1,value:1,
        draw(v,g){
          const {text,tag,flow,path}=g
          return tag(111,73,'Try a route','#e6ddff','#4935a0',158,48,22)+flow(196,73,231,73)
            +tag(320,73,'Check the result','#dceaff','#285db5',171,48,21)+flow(411,73,447,73)
            +tag(530,73,v?'Update rule':'Try again',v?'#c8f2e6':'#ffdeeb',v?'#00796e':'#b52e62',158,48,21)
            +path(v?'M528 105V148H111V104L104 113M111 104L118 113':'M528 105V129H111V104L104 113M111 104L118 113',v?'#00796e':'#b52e62',3)
            +text(320,188,v?'Book found: favor this route next time':'Book absent: try another route',22,v?'#00796e':'#b52e62')
        },
        readout:v=>v?'The helper found the book, so it updates its rule to favor this route.':'This route failed. The helper tries another route with no successful rule update.',
        note:"Invented route trial for topics 5 and 7. Finding the book supplies success feedback."
      }
    }
  ],
  takeaway:"The Dartmouth team asked whether computers could learn or solve problems. A test of one of their ideas needs a clear job, clues the machine can use, and a way to tell whether its next try is better.",
  check:{
    question:"A room rule cuts search from six shelves to three, but books sometimes end up in the workroom. How would you compare a strict one-room rule and a rule that falls back to searching both?",
    answer:"Use the same requests and record success and checks for each rule. If the strict rule finds six of eight books and the fallback finds all eight, report that gain beside its added work. Work count alone cannot tell whether the faster policy found the intended object."
  }
}
