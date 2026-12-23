export default [
  {
    id:'s1', at:'step-3', heading:'Does a ten-token limit cover the directions?',
    text:'The planner reads a five-token puzzle and gets a maximum of ten thinking tokens. It offers to stop after eight. With no minimum, the program can accept that stop and leave two tokens unused. Which counter will move when the planner gives directions?\nThe directions take four more tokens. That makes 12 generated tokens and 17 across the exchange, including the five-token **input**. The thinking counter still reads eight.',
    figure:{
      kind:'tiles', label:'Tokens in each part of the exchange', names:['Puzzle','Thinking','Directions'],
      frames:[[5,0,0],[5,8,0],[5,8,4]],
      captions:['The five input tokens are already present before the planner writes anything.','The planner stops thinking at eight. It has used eight of its ten permitted thinking tokens.','Four answer tokens bring generated output to twelve. The thinking counter stays at eight.'],
      note:'Toy token counts that omit formatting and separators. Providers can price different parts of a request differently.'
    },
    after:'A limit of ten on all generated tokens would leave room for only two answer tokens after those eight. Check whether a quoted budget covers thinking, the whole output or both sides of the exchange.'
  },
  {
    id:'kimi-k15', at:'step-1', heading:'How many times did you count the inside wall?',
    text:'Draw two adjoining square rooms, each seven meters on a side. Walk the perimeter of each one. Two walks of 28 meters give 56 meters. Put a chalk mark on the shared wall each time you pass it.\nErase one mark and subtract seven. The total drops to 49, but one mark remains on a wall you’d never pass walking outside. Erase the second and subtract seven again to reach 42 meters.',
    figure:{
      kind:'bars', label:'Meters counted on each walk', names:['Room A','Room B','Total'],
      frames:[[28,28,56],[21,28,49],[21,21,42]],
      captions:['The two room walks contribute 28 meters each. The internal wall appears twice.','Removing seven meters from room A leaves 49 meters. Room B still counts the wall.','Remove the second copy. The two outer portions contribute 21 meters each, for 42 meters.'],
      note:'An invented floor plan. Each room row contributes to the total shown beneath it.'
    },
    after:'Check the result by treating the building as one 14-by-7 rectangle. Its outside edges add to 14 + 7 + 14 + 7 = 42. This route avoids the original double count.'
  },
  {
    id:'limo', at:'step-1', heading:'Where is the right angle?',
    text:'A ladder reaches a window eight meters up. Its foot rests six meters from the wall. Draw a vertical line down from the window and connect its base to the foot. On level ground the lines meet at a right angle. The ladder opposite that angle is the **hypotenuse**.\nSquare the two perpendicular lengths. The ground contributes 36 and the wall contributes 64. Enter their sum, 100, before taking the square root. A ten-meter ladder fits.',
    figure:{
      kind:'grid', label:'From the sketch to the squared lengths', names:['Meters','Squared'],rows:['Ground','Height','Ladder'],
      frames:[[[6,36],[8,null],[null,null]],[[6,36],[8,64],[null,null]],[[6,36],[8,64],[10,100]]],
      captions:['The ground segment measures six meters. Its square is 6 × 6 = 36.','The vertical segment contributes 8 × 8 = 64. These sides meet at a right angle.','The ladder’s squared length is 36 + 64 = 100. A ten-meter ladder fits because 10 × 10 = 100.'],
      note:'Invented geometry exercise. Blank cells are still to be calculated. The right column is in square meters.'
    },
    after:'Now tilt the yard. Six meters measured along a slope may form a different angle with the wall. Check the geometry that makes the formula valid before reusing the numbers.'
  },
  {
    id:'long-cot', at:'step-1', heading:'Why did fixing one aisle make the answer worse?',
    text:'The inventory lists 18, 12 and 9 boxes. A robot copies 21, 9 and 9. It adds them correctly and gets the expected 39. What would you learn from checking the addition again?\nCompare each entry with the sheet instead. Restoring 18 drops the total to 36. The first repair exposed the shortage in the second aisle. Restore 12 there and the count returns to 39, this time with every row correct.',
    figure:{
      kind:'grid', label:'Reconcile the aisle counts', names:['A','B','C','Total'], rows:['Sheet','Robot'],
      frames:[[[18,12,9,39],[21,9,9,39]],[[18,12,9,39],[18,9,9,36]],[[18,12,9,39],[18,12,9,39]]],
      captions:['Both totals say 39. An extra three boxes in A conceal a shortage of three in B.','Correcting A alone lowers the total to 36 and exposes the remaining mistake.','Restoring B to 12 brings the total back to 39. Now every aisle also matches.'],
      note:'Fictional counts. The top row stays fixed so each correction can be checked against the source.'
    },
    after:'A final-number check gives both versions the same credit. Inspect the row comparisons or try new inventories where copying errors are unlikely to cancel.'
  },
  {
    id:'rag', at:'step-2', heading:'Why does a 0.4 lead earn about 60%?',
    text:'Suppose the lakes passage scores 8 and the moon passage 7.6. Dividing 8 by 15.6 would give only 51%. The retriever applies **softmax** first. It raises e, about 2.718, to each score and then divides by the sum of those weights.\nDivide both weights by the smaller one. Just as 6 to 4 gives the same shares as 3 to 2, the shares survive this rescaling. The smaller weight becomes 1. The larger becomes e raised to 8 − 7.6, or about 1.49. Now 1.49 ÷ 2.49 gives 0.60.',
    figure:{
      kind:'shares',label:'Retrieval shares as the score gap grows',names:['Lakes %','Moon %'],
      frames:[[50,50],[60,40],[73,27]],
      captions:['Two scores of 7.6 give identical weights. Each passage gets half the total.','At 8 versus 7.6, the lakes passage has about 1.49 times as much weight, or 60% of the total.','At 8.6 versus 7.6, its advantage grows to a factor of about 2.72. It gets 73%.'],
      note:'Two toy passages, with percentages rounded to whole numbers. The moon score stays at 7.6.'
    },
    after:'Increase the gap to 1 and the share grows to about 73%. Add 90 to both original scores instead and it stays near 60%. That share tells you which passage the retriever favors. Both passages could still miss the answer.'
  },
  {
    id:'colbert', at:'step-2', heading:'Can “trail” win twice?',
    text:'Compare the query “waterproof hiking boots” with a two-word description, “trail shoes.” Three clues compete for two words. Read across the waterproof row. The larger of 0.2 and 0.1 gives “trail” a weak first win.\nStart the hiking row with both words available again. “Trail” wins another 0.8 without a penalty. “Shoes” earns 0.9 for boots. Add the winning entries to get 1.9.',
    figure:{
      kind:'grid',label:'Which word wins each query row?',names:['Trail','Shoes','Best'],rows:['Dry','Hiking','Boots'],
      frames:[[[0.2,0.1,0.2],[null,null,null],[null,null,null]],[[0.2,0.1,0.2],[0.8,0.3,0.8],[null,null,null]],[[0.2,0.1,0.2],[0.8,0.3,0.8],[0.3,0.9,0.9]]],
      captions:['Trail wins the waterproof row by a narrow margin. Even its best match is weak.','Trail wins again for hiking. The full 0.8 counts despite the earlier match.','Shoes wins for boots. Adding just the Best column gives 0.2 + 0.8 + 0.9 = 1.9.'],
      note:'Invented similarities for three query clues. “Dry” abbreviates the waterproof clue. Blank cells await comparison.'
    },
    after:'Two strong matches can make up for a weak one in this sum. If the boots must keep water out, check the specification before buying.'
  },
  {
    id:'mteb', at:'step-3', heading:'When do 0.7 and 5 agree?',
    text:'Compare “ramp door stuck” with a plumbing report, a broken handle and “entrance jammed.” Readers score them 1, 3 and 5 for similarity. The embedding model gives them 0.1, 0.6 and 0.7. Which note comes second on each scale?\nReplace each number with its **rank**, starting at 1 for the lowest. Both lists become 1, 2, 3. Raise just the handle score to 0.8. The handle and the jam exchange places, moving two ranks with one edit.',
    figure:{
      kind:'grid',label:'Similarity ranks from low to high',names:['Pipe','Handle','Jam'],rows:['People','Model'],
      frames:[[[1,2,3],[null,null,null]],[[1,2,3],[1,2,3]],[[1,2,3],[1,3,2]]],
      captions:['Human scores of 1, 3 and 5 produce ranks 1, 2 and 3.','The model scores of 0.1, 0.6 and 0.7 give exactly the same ranks.','Changing 0.6 to 0.8 puts the handle above the jam. Two ranks move even though only one score changed.'],
      note:'Invented pairs with no ties. Cells show ranks in each row. A larger rank means greater similarity here.'
    },
    after:'Spearman correlation measures agreement in ordering. A perfect ordering can still hide very different gaps between scores, which matters when a search system uses a cutoff.'
  },
  {
    id:'graphrag', at:'step-1', heading:'One bridge name, two towns',
    text:'Northbank reports flooding along the path by River Bridge. Southbank announces a relocated bus stop at River Bridge. Draw one node for that name and follow the path to the stop. What would a reader think happened at a single site?\nCheck the towns on the notices. Splitting the node leaves the path attached to Northbank’s bridge and the bus stop attached to Southbank’s. The apparent connection between the disruptions disappears.',
    figure:{
      kind:'grid',label:'Check each link against its town',names:['Path','Bus stop'],rows:['North','South','Merged'],
      frames:[[[1,null],[null,1],[null,null]],[[1,null],[null,1],[1,1]],[[1,0],[0,1],[null,null]]],
      captions:['The Northbank note links its bridge to the path. The Southbank note links its bridge to the stop.','A single merged bridge appears to connect both places. Both entries in the merged row light up.','After checking the towns, keep two bridge nodes. Each has only its own documented link.'],
      note:'Fictional notes. A 1 marks a link in that row, a 0 means no link recorded, and blanks leave a cell unused or unchecked.'
    },
    after:'Combining two accurate sentences can introduce a false link. Trace a shared location back to its passages and compare town names, streets or other identifiers before relying on the summary.'
  },
  {
    id:'self-rag', at:'step-1', heading:'What does “65% search” measure?',
    text:'At a ferry timetable decision, give 13 of 100 probability units to “search,” 7 to “skip” and 80 to ordinary tokens. Consider only the two eligible markers. The **normalized share** for search is 13 ÷ (13 + 7) = 65%, above a 50% threshold.\nDouble both marker amounts. Search still wins with 26 of 40. Leave search at 26 and raise skip to 34. Now 26 of 60 is about 43%. The same raw search value leads to a different decision.',
    figure:{
      kind:'bars',label:'Probability available to each marker',names:['Search','Skip','Other'],
      frames:[[13,7,80],[26,14,60],[26,34,40]],
      captions:['Search gets 13 of the 20 units on the two markers. Its 65% share clears the 50% cutoff.','Both marker amounts double. Search still gets 26 of 40, or 65%, so the lookup still runs.','Search stays at 26 while skip rises to 34. The share falls to 26 of 60, about 43%, below the cutoff.'],
      note:'Toy probabilities in percent for a first decision with no earlier passage available for reuse.'
    },
    after:'The share compares two actions. To know whether a timetable supports the answer, inspect the passage that comes back.'
  },
  {
    id:'ragas', at:'step-1', heading:'Where does the notice say “nine”?',
    text:'A library notice says the main doors open at 9:30 a.m. On weekdays the ramp opens half an hour earlier. The answer to a visitor’s Tuesday question says “nine.” Can you support it without finding that exact word?\nTuesday is a weekday. Subtracting 30 minutes from 9:30 gives 9:00. Now leave the answer alone and ask about Sunday. Which part of the argument fails?',
    figure:{
      kind:'tokens',label:'Follow the opening-time evidence',names:['Day','Doors','Offset','Ramp'],
      frames:[[2,1,0,0],[2,2,2,2],[3,2,4,4]],
      captions:['Tuesday fits the weekday rule. Look up the opening time for the doors.','The doors open at 9:30. Subtracting thirty minutes gives a supported ramp time of nine.','Sunday fails the weekday condition. The door time remains available, but the offset and ramp time are unresolved.'],
      note:'Invented notice and ideal support judgments. Checks mark established steps, the cross marks a failed condition and dots mark uncertainty.'
    },
    after:'The weekday rule no longer supplies an offset. Nine might still be correct on Sunday, but these sentences leave it open. When a faithfulness score looks surprising, check which conditions the judge used.'
  },
  {
    id:'extrinsic-hallucinations', at:'step-1', heading:'What happened at the archive in 1910?',
    text:'Test the claim that the archive first admitted visitors in 1910. A newspaper matches the name and year, so a search might put it first. Read the verb. The city approved the archive that year. Did anyone walk through its doors?\nA lease places the move into the station in 1918. A register dates the first public opening to 1920. Only the last record addresses the **event** in the claim, and its date contradicts the proposed answer.',
    figure:{
      kind:'tokens',label:'Match the event in the record',names:['Archive','Visitors','1910'],
      frames:[[2,3,2],[2,3,3],[2,2,3]],
      captions:['The newspaper matches the archive and year. Its event is approval, so the visitor date remains open.','The lease describes moving in during 1918. It also leaves the visitor date open.','The register identifies the first public opening. Its date of 1920 contradicts the claimed 1910.'],
      note:'Invented documents. A cross marks a field that differs from the proposed claim. The event determines whether the date is relevant.'
    },
    after:'The newspaper and lease can settle other questions. Name the event before searching so a correct date for one milestone doesn’t migrate to another.'
  },
  {
    id:'react', at:'step-2', heading:'What changed between two identical lookups?',
    text:'Think of the tool as a browser with one tab. A successful search opens an article. Lookup finds the next match inside it. The open article is part of the tool’s **state**, information it carries from one request to the next.\nLook for “river” on the museum page. There’s no match. Search for Port Vale. This time, let the city article open with population and history. Try “river” again. This time the tool reaches a sentence farther down the city page.',
    figure:{
      kind:'tokens', label:'Which page does lookup inspect?',names:['Museum','Lookup','City','Lookup'],
      frames:[[2,3,0,0],[2,3,1,0],[2,3,2,2]],
      captions:['The museum article gives Port Vale. Looking for “river” on that page yields no match.','Search for Port Vale to open the city article. The first few sentences still leave the river unnamed.','Lookup now searches the city article and finds the sentence naming the Lark River.'],
      note:'Invented pages. The cross marks a miss and the arrow marks the change of page. The two lookup requests use the same word.'
    },
    after:'The first failure tells you where the word was missing. To judge a lookup, check both the requested phrase and the page that was open when the tool ran.'
  },
  {
    id:'toolformer', at:'step-3', heading:'How much did the calculator help?',
    text:'Treat “486” as one token in a ticket calculation. The training passage tells us it comes next. Measure the model’s surprise by taking the negative natural log of the probability it assigns to that token. This **prediction loss** is zero at certainty and about 2 at probability 0.135.\nThe calculator request alone lifts the probability to 0.202, dropping loss to about 1.6. With the result visible it reaches 0.449 and loss falls to 0.8. Which step bought the larger reduction?',
    figure:{
      kind:'trace',label:'Loss on the original number token',names:['No call','Request','Result'],
      frames:[[2,null,null],[2,1.6,null],[2,1.6,0.8]],
      captions:['Without a call, the model assigns about 13.5% to the observed number. Its loss is about 2.0.','The request alone raises the probability to about 20.2%. Loss falls by 0.4.','Seeing the returned value raises the probability to about 44.9%. Loss drops another 0.8.'],
      note:'Toy natural-log losses for one token. The full filter combines weighted losses across several upcoming tokens.'
    },
    after:'The returned value removed another 0.8 units of surprise even though the probability stayed below half. Comparing with the bare request isolates the extra help the result supplied.'
  },
  {
    id:'voyager', at:'step-1', heading:'Can five planks become a pickaxe?',
    text:'A crafting table is within reach. The pack contains five planks and no sticks. The pickaxe recipe calls for three planks and two sticks. Before searching for wood, check what else the explorer can make.\nReserve three planks for the head. The other two make four sticks. Spend two of those with the reserved planks and count what remains. You have a wooden pickaxe and two spare sticks.',
    figure:{
      kind:'tiles',label:'Resources through two recipes',names:['Planks','Sticks','Pickaxes'],
      frames:[[5,0,0],[3,4,0],[0,2,1]],
      captions:['Five planks are available. Three must survive the first craft for the pickaxe head.','Spend two planks to make four sticks. The remaining three planks are just enough.','Spend three planks and two sticks. One wooden pickaxe and two spare sticks remain.'],
      note:'An illustrative inventory using the game recipes. A nearby crafting table is assumed throughout.'
    },
    after:'Start with four planks and making sticks leaves only two planks for the head. The first inventory needed an intermediate task. The second also needs another source of wood. That distinction can guide a curriculum.'
  },
  {
    id:'memgpt', at:'step-3', heading:'Does mint become the usual order?',
    text:'The standing preference says jasmine. On a trip you write, “I’ll have mint today because the café is out of jasmine.” Tomorrow you ask for your usual tea. Which order should the assistant place?\nKeep the substitution in the conversation log and leave jasmine in the working note. Now try “Please make mint my usual tea from now on.” This time the note should change as well. Both teas still appear in the log.',
    figure:{
      kind:'grid', label:'Which tea is the standing choice?',names:['Jasmine','Mint'],rows:['Logged','Usual'],
      frames:[[[1,0],[1,0]],[[1,1],[1,0]],[[1,1],[0,1]]],
      captions:['Jasmine appears in the conversation log and in the standing preference.','The trip adds a mention of mint to the log. The usual order stays jasmine.','An explicit change updates the standing choice to mint. Both teas still appear in the history.'],
      note:'A 1 means the tea appears in that row. This illustrates a desired editing decision, which a model can get wrong.'
    },
    after:'Searching for “mint” finds both messages. Read the words around the match. “Today” limits the request to one order, while “from now on” gives it a role in later decisions.'
  },
  {
    id:'effective-agents', at:'step-2', heading:'Can a single ticket take two routes?',
    text:'A shopper asks about returning a book and buying the paperback. The **router** sends the message to the branch that knows the return policy. Even a perfect account of the return window leaves the shopper wondering if a paperback is available.\nTry inventory alone. Once the edition is known, it can settle availability, but the return question stays open. Let the router mark both needs and wait for both branches before composing the reply.',
    figure:{
      kind:'tokens',label:'Coverage of a two-part request',names:['Returns','Stock','Reply'],
      frames:[[2,0,4],[0,2,4],[2,2,2]],
      captions:['With policy alone, the return question is covered and stock is still open.','With inventory alone, availability is known and the return question remains open.','Both checks together provide the evidence for a complete response.'],
      note:'Three alternative workflows for one invented request. Checks mean evidence is present. A dot marks an incomplete reply.'
    },
    after:'Count the parts of the request that the answer resolves. In this case two predefined checks and a rule for combining them supply all the evidence the shopper asked for.'
  },
  {
    id:'generative-agents', at:'step-2', heading:'Which memory did the resident use last?',
    text:'At noon a resident learns about a café party. At four a neighbor says hello. Just before five the greeting has the advantage on recency. Then a conversation about evening plans brings the invitation back to mind.\nAt six the resident plans dinner. Compare when each memory was **last accessed**. The invitation was read an hour ago. The greeting has gone untouched for two hours. The older event now has the more recent access time.',
    figure:{
      kind:'bars', label:'Hours since each memory was used',names:['Invitation','Greeting'],
      frames:[[5,1],[0,1],[1,2]],
      captions:['Just before the five o’clock conversation, the invitation has been untouched for five hours. The greeting is an hour old.','Retrieving the invitation resets its time since use to zero. The greeting remains untouched.','By six, the invitation was used one hour ago and the greeting two hours ago. The older event now has the recency advantage.'],
      note:'An invented afternoon. Bars show elapsed hours, so a shorter bar gives a stronger recency signal before normalization.'
    },
    after:'Retrieval refreshed the timestamp used for scoring. The party time in the text stayed put. A different topic could still push the invitation out of the next prompt.'
  },
  {
    id:'swe-agent', at:'step-3', heading:'What did removing the legend break?',
    text:'Set the chart legend to Off. A key appears anyway because the program draws it unconditionally. Delete the drawing instruction. The syntax check passes and the reported chart looks right. What happens when you turn the legend back on?\nNow both charts have no key. The On case used to work, so losing it is a **regression**. Hold the data fixed and send both results to the agent. Together they point to the condition around the drawing instruction.',
    figure:{
      kind:'grid',label:'Legend visible under each setting',names:['Off','On'],rows:['Wanted','Actual'],
      frames:[[[0,1],[1,1]],[[0,1],[0,0]],[[0,1],[0,1]]],
      captions:['The original chart shows a legend in both cases. The Off column exposes the bug.','Deleting the drawing instruction hides both legends. The On column now exposes a regression.','Drawing the legend only when requested makes both columns agree with the desired behavior.'],
      note:'Invented chart test. A 1 means the legend is visible and a 0 means it is hidden.'
    },
    after:'The Off example identifies the behavior to repair. The On example identifies what to preserve. Drawing the key only when requested satisfies both tests.'
  },
  {
    id:'codex', at:'step-1', heading:'How can a test fail when 14 is on the screen?',
    text:'Add the receipt entries 4, 7 and 3. The function prints 14. Now apply a two-unit voucher in the checkout program. Where does the checkout get the number it needs?\nTrace the two paths. Printing sends characters to the screen. Returning a number hands it to the **caller**, the program that invoked the function. In Python, falling off the end of the function without a return statement gives the caller None.',
    figure:{
      kind:'tokens',label:'Follow the receipt total',names:['Sum','Screen','Caller','Voucher'],
      frames:[[2,2,3,0],[2,0,2,1],[2,0,2,2]],
      captions:['The print-only version calculates and displays 14. The caller gets None, so its check for 14 fails.','A version that returns 14 sends it to the caller. The checkout can now apply the voucher.','The checkout subtracts two and gets 12, even though the function printed nothing.'],
      note:'Illustrative Python behavior. A check marks a successful operation. A plain card is unused or pending.'
    },
    after:'A test that compares the return value with 14 fails on the printed version. The returning version lets the checkout compute 14 − 2 = 12 without printing a thing. If the task specified a printed receipt, the test should inspect the screen output instead.'
  },
  {
    id:'starcoder', at:'step-1', heading:'Why did a correct sum return zero?',
    text:'A program starts with **subtotal** set to zero. The missing line must add prices of seven and five. Below the gap a line returns subtotal. One completion writes 12 into **total**. Which name will the return instruction read?\nPicture two labeled drawers. The second holds 12 and the first still holds zero. Both names exist, so the program can quietly hand the customer a zero bill. Write the sum into subtotal instead and 12 reaches the return line.',
    figure:{
      kind:'grid',label:'Read the name on the return line',names:['Subtotal','Total','Returned'],rows:['Try A','Try B'],
      frames:[[[0,null,null],[0,null,null]],[[0,12,null],[12,null,null]],[[0,12,0],[12,null,12]]],
      captions:['Both attempts begin with subtotal set to zero. Neither has calculated the item sum yet.','A writes twelve into total. B writes twelve into subtotal. The arithmetic agrees.','Both return subtotal. A silently returns zero, while B returns twelve.'],
      note:'Toy assignments. A blank means that name has no assigned value yet or the return line has not run.'
    },
    after:'The code after the gap tells the model which name matters. Test a nonempty basket to expose the mistake. With an empty basket both versions could return the expected zero.'
  },
  {
    id:'deepseek-coder', at:'step-1', heading:'A $20 purchase earns two cents of tax',
    text:'The invoice records dollars. A helper in another file expects **cents** and returns only the tax, also in cents. Send it 20 at a rate of 10% and it correctly charges two cents on what it sees as a twenty-cent purchase.\nConvert $20 to 2,000 cents before the call. Now the helper returns 200. What would happen if the invoice added that number straight to 20? It would print $220. Divide the tax by 100 first and the bill comes to $22.',
    figure:{
      kind:'grid',label:'Check the units at the file boundary',names:['Cents in','Tax cents','Tax $'],rows:['As sent','Fixed'],
      frames:[[[20,2,0.02],[null,null,null]],[[20,2,0.02],[2000,200,null]],[[20,2,0.02],[2000,200,2]]],
      captions:['Sending 20 directly gives a tax of two cents, or $0.02.','Converting the purchase first gives 2,000 cents in and 200 cents of tax out.','Divide by 100 on the way back. The intended tax is $2, one hundred times the original result.'],
      note:'Invented ten-percent tax with no rounding needed. Each column names its unit. Darker cells show larger numerical values.'
    },
    after:'A numeric argument can pass a type check in either unit. Read the helper definition and an existing caller to find the conversions on both sides of the call.'
  },
  {
    id:'alphacode', at:'step-1', heading:'What if the first eight words are different?',
    text:'One contest entry scans every earlier word for a match. Four distinct words cost 0 + 1 + 2 + 3 = 6 comparisons. Extend the input to eight and the last word alone needs seven. The total reaches 28. Did doubling the input double the work?\nAnother entry keeps a **set** of words already seen. It asks one membership question per word and inserts each new arrival. That takes four lookups, then eight. A hash table usually makes each lookup quick.',
    figure:{
      kind:'bars',label:'Work before a repeated word appears',names:['Pair checks','Set queries'],
      frames:[[6,4],[28,8],[120,16]],
      captions:['Four distinct words cost 0 + 1 + 2 + 3 = 6 pair comparisons, or four set queries.','Eight distinct words cost 28 pair comparisons. The set makes eight membership queries.','Sixteen distinct words cost 15 × 16 ÷ 2 = 120 comparisons. The set makes sixteen queries.'],
      note:'Toy operation counts for two different algorithms. A set query can involve several machine operations. Insertions and memory costs are omitted.'
    },
    after:'On long lists of distinct words the pair count roughly quadruples with each doubling. Look at the contest input limit before choosing between drafts that both finish a short public example quickly.'
  },
  {
    id:'qwen25-coder', at:'step-1', heading:'Who gets to see the minus sign?',
    text:'The training file contains a complete line subtracting a discount from a price. To predict the operator, the model can use the earlier pieces. A **causal mask** keeps later pieces out of reach. The training program can still read the minus sign to grade the guess.\nSuppose the model predicts plus. Which operator appears in the context for the next training prediction? The program supplies the minus sign from the file. Now try the same line in an editor with no reference completion.',
    figure:{
      kind:'tokens',label:'Move the next-token target',names:['return','price','−','discount'],
      frames:[[2,1,0,0],[2,2,1,0],[2,2,2,1]],
      captions:['After “return,” the target is “price.” The operator and discount are still hidden from this prediction.','Given “return price,” the model is scored on whether it predicts subtraction.','The recorded minus sign is now visible when predicting “discount,” even if the earlier guess favored addition.'],
      note:'Illustrative pieces of a code line. Checks mark supplied context, the arrow marks the target and plain cards are later text. Actual token boundaries can differ.'
    },
    after:'During generation the plus sign the model writes becomes part of its next input. An early mistake can steer later predictions even though training used the correct prefixes.'
  },
  {
    id:'alphacodium', at:'step-1', heading:'When should “Tea” become “tea”?',
    text:'Count distinct words in “Tea tea Tea mint” while ignoring case. A **set** keeps one copy of each distinct input. Insert the original words first and it holds Tea, tea and mint. Lowercase that result into a list. How many entries remain?\nThere are still three entries because the list now contains tea twice. Try converting each word before inserting it. Both spellings land on the same entry and the count drops to two.',
    figure:{
      kind:'tiles',label:'Entries left after each operation',names:['Set first','Case first'],
      frames:[[4,4],[3,4],[3,2]],
      captions:['Both plans receive four words, including two identical copies of “Tea.”','Set first keeps Tea, tea and mint. Lowercasing first keeps all four positions for now.','The first plan produces a list of three entries. The second builds its set from the lowercase words and counts two.'],
      note:'Invented test with one deduplication step per plan. Each tile is an entry still present, including any duplicates.'
    },
    after:'Write the order into the plan. Lowercase every word before adding it to the set. A mixed-case example catches this slip even when both versions pass every lowercase example.'
  },
  {
    id:'swe-bench', at:'step-1', heading:'Can the evaluator put the edit in place?',
    text:'An old chart function reads its first point before checking for empty input. A proposed **patch** supplies a guard, a file path and nearby lines to identify the insertion point. Which version of the file does the evaluator have?\nA path from a later release may lead nowhere in the test checkout. Fix the path and try again. The tool still needs to recognize the surrounding text. A shift of a few line numbers can be harmless if that text still identifies the location.',
    figure:{
      kind:'tokens', label:'From a proposed edit to a runnable checkout',names:['File','Lines','Apply','Test'],
      frames:[[3,0,0,0],[2,3,0,0],[2,2,2,1]],
      captions:['The proposed file path does not exist in this checkout. The editing tool cannot place the change.','The file now exists, but the target lines still fail to match anywhere in it.','The file and surrounding lines match. The patch applies and the evaluator can start the tests.'],
      note:'Illustrative text patch. A cross marks a failed check and the final arrow marks the next action, with its outcome still unknown.'
    },
    after:'Once the patch applies, the evaluator can run tests against the changed program. A perfectly placed edit can still draw the wrong chart.'
  },
]
