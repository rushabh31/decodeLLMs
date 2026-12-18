export default [
  {
    id:'s1', at:'step-3', heading:'Does a ten-token cap buy a ten-token reply?',
    text:'Imagine paying for every token the route planner reads or writes. You give it a five-token puzzle and set a hard limit of ten thinking tokens. How many tokens might appear on the bill?\nKeep three separate counts. The puzzle is the **input**. The model spends eight tokens considering routes before it offers to stop. Those eight count against the thinking allowance. The program can accept that stop because the maximum leaves two tokens unused and we have set no minimum.\nThe planner still needs to tell you which route to take. Suppose that takes another four tokens. Before revealing the final row, predict which counter will change when the directions appear.',
    figure:{
      kind:'tiles', label:'Tokens in each part of the exchange', names:['Puzzle','Thinking','Directions'],
      frames:[[5,0,0],[5,8,0],[5,8,4]],
      captions:['The five input tokens are already present before the planner writes anything.','The planner stops thinking at eight. It has used eight of its ten permitted thinking tokens.','Four answer tokens bring generated output to twelve. The thinking counter stays at eight.'],
      note:'Toy token counts that omit formatting and separators. Providers can price different parts of a request differently.'
    },
    after:'The exchange contains 5 + 8 + 4 = 17 tokens. A service with a separate limit of ten generated tokens in total would have room for just two answer tokens after that same reasoning. Always check which part a quoted budget covers.'
  },
  {
    id:'kimi-k15', at:'step-1', heading:'Why does a shared wall cost two corrections?',
    text:'Draw two square rooms side by side. Each side measures seven meters. The rooms share one complete wall, and you want the length of a single walk around the outside of the building.\nWalking around each room separately gives 4 × 7 = 28 meters per room. Adding those walks gives 56 meters. Imagine marking the shared wall with chalk each time a walk touches it. The first walk leaves one mark and the second leaves another.\nThat wall lies entirely inside the building. Try removing just one seven-meter length from the total. How many chalk marks are still included in the count?',
    figure:{
      kind:'bars', label:'Meters counted on each walk', names:['Room A','Room B','Total'],
      frames:[[28,28,56],[21,28,49],[21,21,42]],
      captions:['The two room walks contribute 28 meters each. The internal wall appears twice.','Removing seven meters from room A leaves 49 meters. Room B still counts the wall.','Remove the second copy. The two outer portions contribute 21 meters each, for 42 meters.'],
      note:'An invented floor plan. Each room row contributes to the total shown beneath it.'
    },
    after:'Check by a different route. The building is a rectangle fourteen meters long and seven wide, so its perimeter is 14 + 7 + 14 + 7 = 42 meters. The second calculation tests the assumption that caused the error in the first.'
  },
  {
    id:'limo', at:'step-1', heading:'Which line makes the familiar formula useful?',
    text:'A ladder reaches a window eight meters above level ground. Its foot sits six meters from the wall. A student remembers the Pythagorean theorem, yet the sketch shows only a ladder, a window and two measurements. Where is the triangle?\nDrop a line straight down from the window to the ground. Connect its lower end to the foot of the ladder. The vertical drop and the horizontal ground meet at a right angle. The ladder is opposite that angle, making it the **hypotenuse**, the long side we need to find.\nThe theorem adds the squares of the two perpendicular lengths. What should replace the missing value in the last row before we take a square root?',
    figure:{
      kind:'grid', label:'From the sketch to the squared lengths', names:['Meters','Squared'],rows:['Ground','Height','Ladder'],
      frames:[[[6,36],[8,null],[null,null]],[[6,36],[8,64],[null,null]],[[6,36],[8,64],[10,100]]],
      captions:['The ground segment measures six meters. Its square is 6 × 6 = 36.','The vertical segment contributes 8 × 8 = 64. These sides meet at a right angle.','The ladder’s squared length is 36 + 64 = 100. A ten-meter ladder fits because 10 × 10 = 100.'],
      note:'Invented geometry exercise. Blank cells are still to be calculated. The right column is in square meters.'
    },
    after:'A sloping yard could break this argument. Six meters measured along a slope may no longer be perpendicular to the wall. A useful demonstration teaches the learner to check that angle before trusting the arithmetic.'
  },
  {
    id:'long-cot', at:'step-1', heading:'Can the right total hide two mistakes?',
    text:'The inventory sheet lists 18, 12 and 9 boxes. The answer key says 39. Suppose the robot copies 21 for the first aisle and 9 for the second. Its written calculation, 21 + 9 + 9 = 39, passes a checker that sees only the final number.\nRecalculate that line as many times as you like. The addition works. The vulnerable step was copying the counts, so a useful check goes back to the inventory sheet and compares each row with its source.\nFix the first aisle only. Will the total move closer to the key, stay the same or move farther away?',
    figure:{
      kind:'grid', label:'Reconcile the aisle counts', names:['A','B','C','Total'], rows:['Sheet','Robot'],
      frames:[[[18,12,9,39],[21,9,9,39]],[[18,12,9,39],[18,9,9,36]],[[18,12,9,39],[18,12,9,39]]],
      captions:['Both totals say 39. An extra three boxes in A conceal a shortage of three in B.','Correcting A alone lowers the total to 36 and exposes the remaining mistake.','Restoring B to 12 brings the total back to 39. Now every aisle also matches.'],
      note:'Fictional counts. The top row stays fixed so each correction can be checked against the source.'
    },
    after:'The first and last attempts earn identical credit under a final-number check. To find out whether a model learned to reconcile its counts, try fresh inventories where copying errors rarely cancel, or examine the aisle comparisons directly.'
  },
  {
    id:'rag', at:'step-2', heading:'How does a gap of 0.4 turn into a 60–40 split?',
    text:'The two retrieval scores are 8 and 7.6. Dividing 8 by their sum would give roughly 51%. Where does the larger advantage for the lakes passage come from?\n**Softmax** turns a difference in scores into a ratio of weights. It raises the number e, about 2.718, to each score. The weights are large, but we can shrink both by the same factor without changing their shares. Think of replacing a 6-to-4 vote with a 3-to-2 vote. Both give the winner 60%.\nDivide both weights by the smaller one, e raised to 7.6. Dividing powers of the same number subtracts their exponents. The lakes passage gets e raised to 8 − 7.6 = 0.4, about 1.49. The moon passage gets 1. Divide 1.49 by their total of 2.49 to get about 0.60. Predict what happens if the lakes passage pulls a full point ahead.',
    figure:{
      kind:'shares',label:'Retrieval shares as the score gap grows',names:['Lakes %','Moon %'],
      frames:[[50,50],[60,40],[73,27]],
      captions:['Two scores of 7.6 give identical weights. Each passage gets half the total.','At 8 versus 7.6, the lakes passage has about 1.49 times as much weight, or 60% of the total.','At 8.6 versus 7.6, its advantage grows to a factor of about 2.72. It gets 73%.'],
      note:'Two toy passages, with percentages rounded to whole numbers. The moon score stays at 7.6.'
    },
    after:'Scores of 98 and 97.6 would give the same split as 8 and 7.6. Neither pair tells us whether the passages actually contain the answer. Their weights describe how strongly the search favors one over the other.'
  },
  {
    id:'colbert', at:'step-2', heading:'Can one passage word win two rows?',
    text:'A shopper searches for “waterproof hiking boots.” Imagine a very short product description containing only “trail shoes.” With three clues and two passage words, must one clue go unmatched?\nColBERT starts a fresh comparison for each clue. Read across a row to find its largest number, then start the next row with both columns available again. A winning passage word stays in the running for later rows.\nLet “waterproof” have weak matches of 0.2 and 0.1. Its contribution is still 0.2. Now suppose “hiking” matches “trail” strongly. Predict whether using “trail” twice costs the second row anything.',
    figure:{
      kind:'grid',label:'Which word wins each query row?',names:['Trail','Shoes','Best'],rows:['Dry','Hiking','Boots'],
      frames:[[[0.2,0.1,0.2],[null,null,null],[null,null,null]],[[0.2,0.1,0.2],[0.8,0.3,0.8],[null,null,null]],[[0.2,0.1,0.2],[0.8,0.3,0.8],[0.3,0.9,0.9]]],
      captions:['Trail wins the waterproof row by a narrow margin. Even its best match is weak.','Trail wins again for hiking. The full 0.8 counts despite the earlier match.','Shoes wins for boots. Adding just the Best column gives 0.2 + 0.8 + 0.9 = 1.9.'],
      note:'Invented similarities for three query clues. “Dry” abbreviates the waterproof clue. Blank cells await comparison.'
    },
    after:'A score of 1.9 can come from two good matches and one very weak one. If waterproofing is essential, inspect the product specification before accepting the result. The sum allows strength on one clue to compensate for weakness on another.'
  },
  {
    id:'mteb', at:'step-3', heading:'How can different numbers earn perfect rank agreement?',
    text:'Take “ramp door stuck” and pair it with three repair notes. Human readers give a plumbing report 1 point for similarity, a broken door handle 3 points and “entrance jammed” 5 points. That puts the notes in a clear order from least to most similar.\nThe embedding model uses another scale. It gives those pairs 0.1, 0.6 and 0.7. To compare the two judges, replace each score with its **rank**, its position when we sort the scores. Here we give the smallest value rank 1.\nNow imagine the model raising its score for the handle to 0.8. Which two notes have to change rank?',
    figure:{
      kind:'grid',label:'Similarity ranks from low to high',names:['Pipe','Handle','Jam'],rows:['People','Model'],
      frames:[[[1,2,3],[null,null,null]],[[1,2,3],[1,2,3]],[[1,2,3],[1,3,2]]],
      captions:['Human scores of 1, 3 and 5 produce ranks 1, 2 and 3.','The model scores of 0.1, 0.6 and 0.7 give exactly the same ranks.','Changing 0.6 to 0.8 puts the handle above the jam. Two ranks move even though only one score changed.'],
      note:'Invented pairs with no ties. Cells show ranks in each row. A larger rank means greater similarity here.'
    },
    after:'This is the idea behind Spearman rank correlation. It can reward the model for ordering every pair correctly even if the size of the gap between two scores is misleading. That matters if a later application needs a precise cutoff.'
  },
  {
    id:'graphrag', at:'step-1', heading:'What if two towns both have a River Bridge?',
    text:'A Northbank meeting note says flooding closed the path beside River Bridge. A Southbank notice says the bus stop at River Bridge has moved. These towns happen to use the same name for two different bridges.\nImagine combining records by name alone. The map now contains a route from the flooded path through one bridge node to the relocated bus stop. A reader could easily infer that both disruptions happened at the same site. Neither original note justifies that inference.\nTry using the town on each notice as an extra clue about identity. Which links should survive once the two places are separated?',
    figure:{
      kind:'grid',label:'Check each link against its town',names:['Path','Bus stop'],rows:['North','South','Merged'],
      frames:[[[1,null],[null,1],[null,null]],[[1,null],[null,1],[1,1]],[[1,0],[0,1],[null,null]]],
      captions:['The Northbank note links its bridge to the path. The Southbank note links its bridge to the stop.','A single merged bridge appears to connect both places. Both entries in the merged row light up.','After checking the towns, keep two bridge nodes. Each has only its own documented link.'],
      note:'Fictional notes. A 1 marks a link in that row, a 0 means no link recorded, and blanks leave a cell unused or unchecked.'
    },
    after:'Both source sentences can be perfectly accurate while the combined map is wrong. Before trusting a summary about a shared location, follow its links back to the passages and compare identifiers such as towns or street names.'
  },
  {
    id:'self-rag', at:'step-1', heading:'What is the retrieval threshold comparing?',
    text:'Suppose the ferry assistant is about to choose between a lookup and answering directly. Its model can assign probability to ordinary words as well as the special decision markers. A small number for the search marker alone can be hard to interpret.\nConsider a simplified decision with two eligible markers. Out of 100 units of probability, 13 go to “search,” 7 to “skip” and 80 to other tokens. Set aside those other tokens. This leaves 20 units for the decision, of which search gets 13. Its **normalized share** is 13 ÷ 20 = 0.65.\nTry doubling both marker amounts. Would the decision change at a threshold of 0.5?',
    figure:{
      kind:'bars',label:'Probability available to each marker',names:['Search','Skip','Other'],
      frames:[[13,7,80],[26,14,60],[26,34,40]],
      captions:['Search gets 13 of the 20 units on the two markers. Its 65% share clears the 50% cutoff.','Both marker amounts double. Search still gets 26 of 40, or 65%, so the lookup still runs.','Search stays at 26 while skip rises to 34. The share falls to 26 of 60, about 43%, below the cutoff.'],
      note:'Toy probabilities in percent for a first decision with no earlier passage available for reuse.'
    },
    after:'The same raw value of 26 led to two different decisions. The competing marker mattered. A 65% search share also gives no estimate of the chance that a timetable will be correct. That requires checking the passage once it arrives.'
  },
  {
    id:'ragas', at:'step-1', heading:'Can a note support an answer it never says word for word?',
    text:'A different library notice reads “On weekdays the entrance ramp opens thirty minutes before the main doors. The main doors open at 9:30 a.m.” A visitor asks when the ramp opens on Tuesday. The answer says nine.\nA word search for “nine” could miss the evidence. To judge support, put the two sentences together. Tuesday satisfies the weekday condition. Counting back thirty minutes from 9:30 gives 9:00. That is enough to justify the answer even though the notice never prints that exact time.\nKeep the answer fixed and change Tuesday to Sunday. Which step in the justification breaks?',
    figure:{
      kind:'tokens',label:'Follow the opening-time evidence',names:['Day','Doors','Offset','Ramp'],
      frames:[[2,1,0,0],[2,2,2,2],[3,2,4,4]],
      captions:['Tuesday fits the weekday rule. Look up the opening time for the doors.','The doors open at 9:30. Subtracting thirty minutes gives a supported ramp time of nine.','Sunday fails the weekday condition. The door time remains available, but the offset and ramp time are unresolved.'],
      note:'Invented notice and ideal support judgments. Checks mark established steps, the cross marks a failed condition and dots mark uncertainty.'
    },
    after:'The Sunday answer could still happen to be true. These two sentences leave it open. An automated judge can miss a condition like “on weekdays,” so looking at which evidence it used can explain a surprising faithfulness score.'
  },
  {
    id:'extrinsic-hallucinations', at:'step-1', heading:'What exactly happened in 1910?',
    text:'You find three records bearing the archive’s name. A newspaper says the city approved the archive in 1910. A lease records its move into the station in 1918. A visitor register says it first opened to the public in 1920. Which records support the claim “The archive first admitted visitors in 1910”?\nCheck the **event** as carefully as the name and year. Approving a plan, occupying a building and admitting visitors can all happen to the same institution on different dates. A search for the archive’s name and “1910” might rank the newspaper first because both terms appear together.\nRead each record against the proposed claim. Predict which record can actually settle the date.',
    figure:{
      kind:'tokens',label:'Match the event in the record',names:['Archive','Visitors','1910'],
      frames:[[2,3,2],[2,3,3],[2,2,3]],
      captions:['The newspaper matches the archive and year. Its event is approval, so the visitor date remains open.','The lease describes moving in during 1918. It also leaves the visitor date open.','The register identifies the first public opening. Its date of 1920 contradicts the claimed 1910.'],
      note:'Invented documents. A cross marks a field that differs from the proposed claim. The event determines whether the date is relevant.'
    },
    after:'The newspaper and lease can remain entirely reliable sources for other questions. Only the register in this exercise makes a claim about first admission. Narrowing the question before searching can prevent a correct date from being attached to the wrong event.'
  },
  {
    id:'react', at:'step-2', heading:'Why does the same lookup return a different sentence?',
    text:'Imagine a browser with one open tab. A successful search opens a page in that tab. A lookup works like “find next” inside the page. The name of the open page is part of the **state**, the information the tool keeps between requests.\nTry a version of the museum puzzle where the opening lines of the Port Vale article cover population and history. The river appears farther down. There are no mentions of “river” anywhere in the museum article.\nBegin on the museum page and request a lookup for “river.” After that fails, which action would make it worth trying the identical lookup again?',
    figure:{
      kind:'tokens', label:'Which page does lookup inspect?',names:['Museum','Lookup','City','Lookup'],
      frames:[[2,3,0,0],[2,3,1,0],[2,3,2,2]],
      captions:['The museum article gives Port Vale. Looking for “river” on that page yields no match.','Search for Port Vale to open the city article. The first few sentences still leave the river unnamed.','Lookup now searches the city article and finds the sentence naming the Lark River.'],
      note:'Invented pages. The cross marks a miss and the arrow marks the change of page. The two lookup requests use the same word.'
    },
    after:'A failed lookup tells us something about the current page and the wording we tried. It gives no reason to conclude the city has no river. To understand a tool call, inspect the state it ran in as well as the written command.'
  },
  {
    id:'toolformer', at:'step-3', heading:'How does a more likely word turn into a smaller loss?',
    text:'Take one tiny piece of the ticket example. Suppose “486” occupies one token in our exercise. The training passage already tells us this token comes next. We want to measure how surprised the model is to see it.\nA common measure of **prediction loss** takes the natural logarithm of the probability assigned to the observed token and flips the sign. You can read this as a surprise scale. A certainty of 1 costs zero. A probability near 0.135 costs about 2 because e raised to −2 is about 0.135.\nNow let the bare request lift the token’s probability to about 0.202, followed by a rise to about 0.449 with the calculator result. Predict which change removes more surprise.',
    figure:{
      kind:'trace',label:'Loss on the original number token',names:['No call','Request','Result'],
      frames:[[2,null,null],[2,1.6,null],[2,1.6,0.8]],
      captions:['Without a call, the model assigns about 13.5% to the observed number. Its loss is about 2.0.','The request alone raises the probability to about 20.2%. Loss falls by 0.4.','Seeing the returned value raises the probability to about 44.9%. Loss drops another 0.8.'],
      note:'Toy natural-log losses for one token. The full filter combines weighted losses across several upcoming tokens.'
    },
    after:'Even the last probability is below one half. The tool still made the known continuation much easier to predict. The training filter measures that improvement relative to what the model could already predict from the request.'
  },
  {
    id:'voyager', at:'step-1', heading:'Do five planks add up to a pickaxe?',
    text:'Suppose a crafting table is already within reach. The explorer carries five wooden planks and nothing else. A wooden pickaxe needs three planks and two sticks. Comparing that recipe directly with the inventory makes the task look blocked.\nA second recipe changes the picture. Two planks make a batch of four sticks. Work backward from the pickaxe and reserve the three planks needed for its head. Exactly two remain available for the sticks.\nFollow the inventory through the two crafting actions. How many sticks should still be in the explorer’s pack when the pickaxe appears?',
    figure:{
      kind:'tiles',label:'Resources through two recipes',names:['Planks','Sticks','Pickaxes'],
      frames:[[5,0,0],[3,4,0],[0,2,1]],
      captions:['Five planks are available. Three must survive the first craft for the pickaxe head.','Spend two planks to make four sticks. The remaining three planks are just enough.','Spend three planks and two sticks. One wooden pickaxe and two spare sticks remain.'],
      note:'An illustrative inventory using the game recipes. A nearby crafting table is assumed throughout.'
    },
    after:'Start with four planks instead and making sticks leaves just two planks. Now the explorer really needs another source of material. This difference between a missing ingredient and an unreachable ingredient helps explain why a curriculum can propose intermediate tasks.'
  },
  {
    id:'memgpt', at:'step-3', heading:'Should “mint today” replace “usually jasmine”?',
    text:'Suppose the assistant’s standing note says you prefer jasmine tea. On a trip you write “I’ll have mint today because the café is out of jasmine.” The next morning you ask for your usual tea. Which detail belongs in the answer?\nThere are two separate decisions here. The conversation log can preserve what you said about mint. The editable working note needs to capture what should guide future orders. A one-day substitution can be worth remembering without becoming a standing instruction.\nNow change the message to “Please make mint my usual tea from now on.” Predict which part of memory should change this time.',
    figure:{
      kind:'grid', label:'Which tea is the standing choice?',names:['Jasmine','Mint'],rows:['Logged','Usual'],
      frames:[[[1,0],[1,0]],[[1,1],[1,0]],[[1,1],[0,1]]],
      captions:['Jasmine appears in the conversation log and in the standing preference.','The trip adds a mention of mint to the log. The usual order stays jasmine.','An explicit change updates the standing choice to mint. Both teas still appear in the history.'],
      note:'A 1 means the tea appears in that row. This illustrates a desired editing decision, which a model can get wrong.'
    },
    after:'A search for “mint” succeeds after either message. To decide what that hit means, read the surrounding words. “Today” limits the request to one occasion, while “from now on” changes how the assistant should respond in later conversations.'
  },
  {
    id:'effective-agents', at:'step-2', heading:'What if one message needs two routes?',
    text:'A shopper asks “Can I return my book, and do you have the paperback in stock?” The router recognizes a return and sends the message to the policy branch. The reply explains the return window perfectly. Half the request is still unanswered.\nBreak the message into two decisions about evidence. The written policy can answer the first part. Current inventory can answer the second once the edition is identified. A **router**, the part that sends requests to different branches, can mark both needs if the program allows more than one label per message.\nTry each route alone before combining them. Which missing piece could a clearer explanation of the return policy supply?',
    figure:{
      kind:'tokens',label:'Coverage of a two-part request',names:['Returns','Stock','Reply'],
      frames:[[2,0,4],[0,2,4],[2,2,2]],
      captions:['With policy alone, the return question is covered and stock is still open.','With inventory alone, availability is known and the return question remains open.','Both checks together provide the evidence for a complete response.'],
      note:'Three alternative workflows for one invented request. Checks mean evidence is present. A dot marks an incomplete reply.'
    },
    after:'No wording change can establish the live stock count. The shop can support this request with two predefined branches and a rule to wait for both. A useful test is to count how many requested parts each response resolves.'
  },
  {
    id:'generative-agents', at:'step-2', heading:'How can a memory be old and recently used?',
    text:'A resident hears about the café party at noon. At five in the afternoon, a neighbor asks about evening plans. The memory system retrieves the noon invitation to help answer. At six, the resident makes a dinner plan.\nWhich time should the recency calculation use for the invitation? The observation was written at noon, but it was **last accessed** at five. Reading the entry refreshed its access time without changing the event it describes.\nCompare that invitation with a greeting recorded at four and never retrieved again. At six, which memory has gone longer without use?',
    figure:{
      kind:'bars', label:'Hours since each memory was used',names:['Invitation','Greeting'],
      frames:[[5,1],[0,1],[1,2]],
      captions:['Just before the five o’clock conversation, the invitation has been untouched for five hours. The greeting is an hour old.','Retrieving the invitation resets its time since use to zero. The greeting remains untouched.','By six, the invitation was used one hour ago and the greeting two hours ago. The older event now has the recency advantage.'],
      note:'An invented afternoon. Bars show elapsed hours, so a shorter bar gives a stronger recency signal before normalization.'
    },
    after:'Retrieving the invitation never moves the party itself. The start time stays in the text. Even with the recency advantage, the invitation could still lose a place in the next prompt if the resident is considering an unrelated question.'
  },
  {
    id:'swe-agent', at:'step-3', heading:'Why can deleting the legend look like a fix?',
    text:'Suppose you can reproduce the reported bug by drawing a chart with the legend setting turned off. The key still appears because the program always draws it.\nAn agent deletes the drawing instruction. The file passes its syntax check and the reported chart now looks right. Before accepting the change, try the same chart with the switch turned on. What should a reader see?\nA **regression** is a feature that used to work and stops working after an edit. We can catch this one with two nearly identical charts. Change only the setting between them.',
    figure:{
      kind:'grid',label:'Legend visible under each setting',names:['Off','On'],rows:['Wanted','Actual'],
      frames:[[[0,1],[1,1]],[[0,1],[0,0]],[[0,1],[0,1]]],
      captions:['The original chart shows a legend in both cases. The Off column exposes the bug.','Deleting the drawing instruction hides both legends. The On column now exposes a regression.','Drawing the legend only when requested makes both columns agree with the desired behavior.'],
      note:'Invented chart test. A 1 means the legend is visible and a 0 means it is hidden.'
    },
    after:'The failing example tells the agent what needs to change. The passing example tells it what to preserve. Sending both observations back gives the agent a reason to inspect the condition controlling the legend before it edits again.'
  },
  {
    id:'codex', at:'step-1', heading:'Where does a function send its answer?',
    text:'Feed the receipt function a list containing 4, 7 and 3. It adds correctly and the number 14 appears on your screen. Could a test for the expected total of 14 still fail?\nThe program that uses this function is its **caller**. Imagine a checkout that needs the total so it can apply a two-unit voucher. Printing 14 sends characters to the screen. Returning 14 hands a number back to the checkout, which can then calculate 14 − 2.\nIn Python, a function that finishes without returning a value gives the caller a special value called None. Try following the total through both versions of the function.',
    figure:{
      kind:'tokens',label:'Follow the receipt total',names:['Sum','Screen','Caller','Voucher'],
      frames:[[2,2,3,0],[2,0,2,1],[2,0,2,2]],
      captions:['The print-only version calculates and displays 14. The caller gets None, so its check for 14 fails.','A version that returns 14 sends it to the caller. The checkout can now apply the voucher.','The checkout subtracts two and gets 12, even though the function printed nothing.'],
      note:'Illustrative Python behavior. A check marks a successful operation. A plain card is unused or pending.'
    },
    after:'A unit test can capture the returned value and compare it with 14. If the original task instead asked for a printed receipt, the test would need to inspect the displayed text. The specification tells us where to look.'
  },
  {
    id:'starcoder', at:'step-1', heading:'Can a wrong variable name still produce a number?',
    text:'Imagine the earlier lines already set **subtotal** to zero. The missing line should add up two items priced at seven and five. The later line reads “return subtotal.” A proposed completion writes the correct sum into a variable named **total**.\nA variable is a name the program uses to find a value. Think of subtotal and total as two different labeled drawers. Writing twelve in the second drawer leaves the first drawer untouched. Since the first drawer already contains zero, the program can finish without reporting a missing name.\nPredict the number that reaches the customer before checking the last column.',
    figure:{
      kind:'grid',label:'Read the name on the return line',names:['Subtotal','Total','Returned'],rows:['Try A','Try B'],
      frames:[[[0,null,null],[0,null,null]],[[0,12,null],[12,null,null]],[[0,12,0],[12,null,12]]],
      captions:['Both attempts begin with subtotal set to zero. Neither has calculated the item sum yet.','A writes twelve into total. B writes twelve into subtotal. The arithmetic agrees.','Both return subtotal. A silently returns zero, while B returns twelve.'],
      note:'Toy assignments. A blank means that name has no assigned value yet or the return line has not run.'
    },
    after:'Try testing only an empty basket. Both versions could return zero and look correct. The suffix tells the model which name a later line reads, and a nonempty example helps a reviewer see whether the value actually reached that name.'
  },
  {
    id:'deepseek-coder', at:'step-1', heading:'How can a valid tax call be off by a factor of 100?',
    text:'The invoice file records a twenty-dollar purchase as 20. A helper in the tax file expects **cents** and returns the tax alone in cents. Assume a rate of ten percent. What will the helper make of an input of 20?\nIt sees twenty cents and returns two cents. The arithmetic is sound for the input it received. The invoice needed to convert twenty dollars to 2,000 cents before the call, then interpret the returned 200 cents as two dollars.\nTry one more variation. If the corrected helper result is already in cents, can we add that number directly to the original dollar amount?',
    figure:{
      kind:'grid',label:'Check the units at the file boundary',names:['Cents in','Tax cents','Tax $'],rows:['As sent','Fixed'],
      frames:[[[20,2,0.02],[null,null,null]],[[20,2,0.02],[2000,200,null]],[[20,2,0.02],[2000,200,2]]],
      captions:['Sending 20 directly gives a tax of two cents, or $0.02.','Converting the purchase first gives 2,000 cents in and 200 cents of tax out.','Divide by 100 on the way back. The intended tax is $2, one hundred times the original result.'],
      note:'Invented ten-percent tax with no rounding needed. Each column names its unit. Darker cells show larger numerical values.'
    },
    after:'Adding 200 directly to 20 would produce a bill of $220. Converting both amounts to dollars gives $22. Seeing the helper’s definition and an existing caller gives the model clues about both conversions, even if the function accepts any number.'
  },
  {
    id:'alphacode', at:'step-1', heading:'What does a long list cost before the first repeat?',
    text:'Imagine a contest input whose first eight words are all different. One draft checks each incoming word against every earlier word until it finds a repeat. The first word costs zero comparisons, the second costs one, and the third costs two. The eighth needs seven more.\nA different draft keeps a **set**, a collection that can answer “Have I seen this word?” It asks once per word, then inserts that word if it is new. A hash table can usually answer that question quickly by using the word to locate its storage area.\nIf we double the number of distinct words from four to eight, will both counts double?',
    figure:{
      kind:'bars',label:'Work before a repeated word appears',names:['Pair checks','Set queries'],
      frames:[[6,4],[28,8],[120,16]],
      captions:['Four distinct words cost 0 + 1 + 2 + 3 = 6 pair comparisons, or four set queries.','Eight distinct words cost 28 pair comparisons. The set makes eight membership queries.','Sixteen distinct words cost 15 × 16 ÷ 2 = 120 comparisons. The set makes sixteen queries.'],
      note:'Toy operation counts for two different algorithms. A set query can involve several machine operations. Insertions and memory costs are omitted.'
    },
    after:'The first count grows roughly fourfold each time we double a long list. A short public example may finish quickly with either draft. The input limit tells us whether that difference in growth deserves attention before choosing a submission.'
  },
  {
    id:'qwen25-coder', at:'step-1', heading:'How can a complete file teach the next token?',
    text:'Consider a training line that returns the price after subtracting a discount. The whole line already exists in the file. If the model can read that file, what stops it from copying the answer at each position?\nIn ordinary next-token training, each position can use only the earlier pieces to predict the next one. This restriction is called a **causal mask**. The training program has the complete line so it can score each prediction. The information available to a particular prediction stops just before its target.\nSuppose the model guesses a plus sign where the file has a minus sign. Which sign should appear in the training context for the next prediction?',
    figure:{
      kind:'tokens',label:'Move the next-token target',names:['return','price','−','discount'],
      frames:[[2,1,0,0],[2,2,1,0],[2,2,2,1]],
      captions:['After “return,” the target is “price.” The operator and discount are still hidden from this prediction.','Given “return price,” the model is scored on whether it predicts subtraction.','The recorded minus sign is now visible when predicting “discount,” even if the earlier guess favored addition.'],
      note:'Illustrative pieces of a code line. Checks mark supplied context, the arrow marks the target and plain cards are later text. Actual token boundaries can differ.'
    },
    after:'During generation in an editor, there may be no answer key. A plus sign the model actually writes becomes part of its next input. This difference explains how one early choice can steer the rest of a generated line.'
  },
  {
    id:'alphacodium', at:'step-1', heading:'Should we change case before or after counting?',
    text:'Suppose the statement asks for distinct words while ignoring capitalization. “Tea tea” should count once. A proposed plan says to remove duplicates and convert to lowercase. It mentions both requirements. Does the order matter?\nUse the longer input “Tea tea Tea mint.” A **set** keeps one copy of each distinct value it receives. If the program builds the set before changing case, the names Tea and tea occupy two entries. Converting the surviving entries into a lowercase list leaves two copies of tea in that list.\nFollow the same input through both orders. Predict how many entries each program counts if it removes duplicates only once.',
    figure:{
      kind:'tiles',label:'Entries left after each operation',names:['Set first','Case first'],
      frames:[[4,4],[3,4],[3,2]],
      captions:['Both plans receive four words, including two identical copies of “Tea.”','Set first keeps Tea, tea and mint. Lowercasing first keeps all four positions for now.','The first plan produces a list of three entries. The second builds its set from the lowercase words and counts two.'],
      note:'Invented test with one deduplication step per plan. Each tile is an entry still present, including any duplicates.'
    },
    after:'A more precise checklist can say “Convert every word to lowercase before inserting it into the set.” This small example exposes a sequencing error that an all-lowercase public example would never reveal.'
  },
  {
    id:'swe-bench', at:'step-1', heading:'What does it mean for a patch to apply?',
    text:'Picture an old chart file with the instruction “read the first point” between two familiar lines. The proposed **patch** asks to insert an empty-input check just above that instruction. It includes a few nearby lines so the editing tool can recognize the location.\nA patch can fail before the chart function ever runs. Perhaps it names a file that only exists in a later release, or the lines near the proposed edit differ from the old checkout. The evaluator first needs a version of the project containing the proposed change.\nTry fixing the path while leaving the unfamiliar surrounding lines untouched. Is the evaluator ready to test the chart yet?',
    figure:{
      kind:'tokens', label:'From a proposed edit to a runnable checkout',names:['File','Lines','Apply','Test'],
      frames:[[3,0,0,0],[2,3,0,0],[2,2,2,1]],
      captions:['The proposed file path does not exist in this checkout. The editing tool cannot place the change.','The file now exists, but the target lines still fail to match anywhere in it.','The file and surrounding lines match. The patch applies and the evaluator can start the tests.'],
      note:'Illustrative text patch. A cross marks a failed check and the final arrow marks the next action, with its outcome still unknown.'
    },
    after:'Moving a function a few lines down may be harmless if its surrounding text still identifies the right place. Conversely, an edit can fit perfectly and still return the wrong chart. Application and behavioral correctness answer two separate questions.'
  },
]
