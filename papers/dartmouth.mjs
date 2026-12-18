export default {
  id:'dartmouth', year:1955,
  title:'A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence',
  authors:'John McCarthy, Marvin L. Minsky, Nathaniel Rochester and Claude E. Shannon',
  source:'https://raysolomonoff.com/dartmouth/boxa/dart564props.pdf',
  intro:'A library helper receives “Bring me the green book from the reading room.” In 1955, what would it take to turn a goal like that into a research problem?',
  sections:[
    {
      heading:'Break the request into jobs',
      text:'The helper has to interpret a sentence, recognize a book among other objects, choose a route and respond if the book is missing. The Dartmouth proposal brings problems like these into one research program. The authors conjectured that features of intelligence could be described precisely enough for machines to simulate. They proposed a two-month study for ten researchers in summer 1956.\nAs you follow the invented library task, notice how each small job can be made precise enough to try.\n\nStart the illustrated sequence with the written card. “Green” describes the object and “reading room” narrows where it might be. The helper still has to connect those words to what its sensors can see and to possible actions. If it cannot find anything on the shelf, it needs a rule for what to try next.\n\nBreaking the request apart helps turn a large claim about intelligence into experiments. You can test sentence interpretation with the machine still at the desk. Then you can test navigation with a room already named. The integrated request asks whether those partial successes can work together.',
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
        note:'Invented library task. The proposal states a conjecture and identifies questions for investigation.'
      }
    },
    {
      heading:'Give the words implications',
      text:'Suppose the helper learns that books and maps both count as items people can borrow. Add a new term, “loan item,” and rules that connect it to things the helper already knows.\n\nNow the request “bring a loan item” can match a labeled book without a separate copy of the rule for every title. The proposal describes this kind of generalization as admitting a new word and rules for what sentences containing it imply or follow from.\n\nTry the map and the chair. Both can be seen, but the lending rules apply to the map because it belongs to a category the library treats as loanable. A new novel can be handled by the same rule once the system identifies it as a book. The ability to reuse a rule is what makes the new word useful.\n\nThere is another step between recognizing an item and deciding what to do. The helper has to know the current local rule. A reference volume might look like another book while a library policy prevents it from leaving the room.',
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
        note:'Toy language rules. The proposal’s language topic suggests an approach and says it had yet to be worked out precisely.'
      }
    },
    {
      heading:'Look for a feature across different views',
      text:'A book viewed flat and a book viewed from the side can look different. An **abstraction** retains something useful across those changes. For the helper, a flat rectangle can be a weak clue, and a spine with a row of page edges can be a stronger clue. The proposal asks how networks of hypothetical neurons might form concepts and separately calls for a classification of different kinds of abstraction.\n\nTry the edge view. The green cover may be mostly hidden, yet the thin layers along the exposed edge offer another clue. Rotate to the angled view and the apparent outline changes again. The challenge is to recover enough stable information across appearances to use the same “book” concept in a rule.\n\nNow consider a green storage box. It could satisfy a simple color check and still fail a test for pages. This makes a concept useful for prediction as well as recognition. If an object is a book, turning it or opening it should reveal certain other features.',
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
        note:'Invented views of one book. The proposal poses concept formation as a question and credits earlier work on neuron nets.'
      }
    },
    {
      heading:'Count the checks the helper makes',
      text:'Suppose a sensor can check a shelf reliably. That gives a test for whether a proposed location is correct. The helper could try every shelf in order. If two rooms each contain three shelves, this takes up to six checks. If a trustworthy location rule names one room, it takes at most three. The proposal distinguishes a problem whose answer can be checked mechanically from the challenge of finding an efficient calculation.\n\nImagine the helper can ask one question per shelf. Use the diagram to count what stays in play with and without the reading-room hint. Without the hint, either row could contain the book and there are six possible checks. Keeping only the reading room halves the worst-case count under the assumption that the hint is always right.\n\nThe goal test asks whether a shelf has the requested item. The search plan determines which shelf to test next. The checker can be perfectly accurate each time it is used and still miss the item if the plan never visits its shelf.',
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
        note:'Toy search space. Cutting the number of checks depends on the clue being reliable.',
      },
      aside:{
        title:'How could a bad shortcut hurt?',
        ref:'Proposal, topic 4',
        formula:'2 rooms × 3 shelves = 6 candidate locations',
        body:'The check tells you whether a candidate is correct. A rule using the room name can reduce the candidates, but if it removes the actual location, the search will miss the book. Keep the goal test separate from the procedure for choosing candidates.'
      }
    },
    {
      heading:'Turn an idea into something the group could study',
      text:'If the helper repeatedly looks in the wrong room, it could test a different route and change its rule after a successful attempt. The proposal puts **self-improvement** on the agenda and asks whether guided randomness could help escape an unproductive routine. A random move alone supplies no test of success.\nThe full plan says participants would exchange prior work, meet in regular seminars and work alone or in small groups. The document sets a direction. It does not report that anyone built this helper or solved machine intelligence in two months.\n\nTry the successful outcome and see the helper favor the route that found the book. If the route failed, the same movement plan has supplied information, but success needs to remain open. The helper could try an alternate shelf order or check the other room. Track whether any revised behavior improves the next search and at what cost.\n\nGuided variation means choosing a new route within a set of plausible moves. Random action can generate new candidates. The feedback from finding a book tells the machine which candidates were worth trying.',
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
        note:'A toy operationalization of proposed topics 5 and 7. The proposal does not specify this learning rule.'
      }
    }
  ],
  takeaway:'The Dartmouth proposal treated several aspects of intelligence as research problems that might be described precisely enough for machines to simulate.',
  check:{
    question:'The helper checks fewer shelves after adding a room rule, but the book can sometimes be left in the workroom. What should the researchers measure next?',
    answer:'Measure whether the book is found as well as how many checks are made. Retaining a fallback search lets the helper keep the shortcut when the clue is right and still look elsewhere when it fails.\n\nGive both policies the same requests and keep track of two outcomes. For example, out of eight books, a one-room-only search could find six while a fallback finds all eight. The second policy may check extra shelves. Recording both missing books and work spent tells you whether the extra search is justified.'
  }
}
