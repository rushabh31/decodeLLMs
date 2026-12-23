import {newGuides} from './collection.mjs'
import {previews,render} from './previews/index.mjs'
import './graphics.js'

// A familiar question, the concrete situation, and what the reader can infer.
// The matching library demonstration is inserted between the last two parts.
export const examples = {
  ...Object.fromEntries([...newGuides].map(([id,g])=>[id,g.everyday])),
  attention: [
    'Which word helps you picture “its”?',
    'Read “The cat chased its tail.” Pause on “its” and imagine distributing ten counters among possible clues. In this toy attention head, seven land on “cat.”',
    'Multiply the cat’s value by 0.70 before adding the other contributions. The other clues still contribute three counters between them. Another head could distribute the same ten counters differently, and this split alone can’t tell us whether the final prediction is right.'
  ],
  diffusion: [
    'What’s hiding in the static?',
    'A student practices on fox sketches. You scatter speckles across each sketch, then ask the student to estimate the speckles you added. For the last exercise, hand over a square made entirely of random dots.',
    'There’s no original fox to uncover this time. Each estimate guides a small change to the noisy square. Feed that new square back in and repeat. A different starting square can produce a different fox.'
  ],
  forest: [
    'Which bin gets the apple?',
    'Your apple feels firm, has speckles and weighs enough to pass inspection. Give the three sorters one vote each. The first keeps it. The second rejects it. What must the third vote for the apple to stay?',
    'Weight breaks the tie in favor of keeping it. A forest trains its trees on different samples and offers different choices at splits. If every sorter relied on the same misleading clue, adding more votes would do little good.'
  ],
  rag: [
    'Which moon has methane lakes, and which planet does it orbit?',
    'One library page places methane lakes on Titan. Close the book there. You have a moon’s name, but the question asks for a planet. What would a second page need to tell you?',
    'Titan orbits Saturn. Search supplied the passages and the writer had to connect them. Remove the second page and “Saturn” loses its support in this pair, even if the writer happens to guess correctly.'
  ],
  yolo: [
    'Which square gets a bicycle that crosses several squares?',
    'Draw a grid over a photo of a bike beside a tree. Mark each object’s center. The square under the bicycle’s center has to describe the whole bicycle, including the wheels outside its borders.',
    'The tree’s center can give another square a different job. Original YOLO processes the whole picture in one pass, so the grid divides responsibility while the predicted boxes can cross grid lines.'
  ],
  ppo: [
    'Would one good catch justify a jump to 52%?',
    'At the same spot, a cart used to nudge right with probability 40%. One nudge paid off. A proposed rule raises that probability to 52%. Divide 52 by 40 to see how much more likely the move becomes.',
    'A ratio of 1.30 passes the example’s 1.20 threshold. For this successful move, the reward in the objective stops improving at 40% × 1.20 = 48%. The new policy can still reach 52% because other examples shape the update too.'
  ],
  shannon: [
    'How many taps should sunshine cost?',
    'At this weather station half the reports are sunny. Reserve 0 for sunshine. Start every other forecast with 1 and use later taps to distinguish cloud, rain and snow.',
    'On half the days the receiver can stop after a single tap. A rare report can cost three taps and still leave the average below two if cloudy days also occur. Frequency determines how much the station saves.'
  ],
  backprop: [
    'How far should you turn each volume knob?',
    'A singer sounds too quiet in the final mix. Several knobs lie between the microphone and the recording. A tiny turn of one can have a larger effect than a full turn of another.',
    'Start at the recording error and trace how strongly it responds to each knob along the path. Backpropagation computes those sensitivities. The learning rule uses them to decide how far to turn each knob.'
  ],
  svm: [
    'Where can the teams leave room to move?',
    'Two teams leave their bags on opposite sides of a gym. Several chalk lines could separate them today. Tomorrow someone might nudge a bag. Which line gives both teams the most clearance?',
    'Slide the line until the nearest bags leave the widest possible empty strip. Those bags are the support vectors in this separable example. Moving a bag far behind them may leave the line untouched.'
  ],
  xgboost: [
    'What time should the driver promise?',
    'Start with the usual 20 minutes. Bridge trips tend to run three minutes late. After including that delay, quiet-hour trips on this route arrive one minute early.',
    'The revised estimate is 20 + 3 − 1 = 22 minutes. The second tree corrects a mistake that remains after the first. Applying a second bridge correction alone would count the delay twice.'
  ],
  bert: [
    'What word disappeared from the sign?',
    'Rain has erased one word from “The river ___ was covered in water.” Cover the second half too. Now uncover it. Which clue tells you what could be submerged?',
    '“Bank” fits both sides. During masked language training BERT can use the surrounding words on either side of a selected position. The rest of the sentence helps distinguish a riverbank from other meanings of bank.'
  ],
  word2vec: [
    'Could you group two animals by the verbs around them?',
    'You hear “feed the dog” and “feed the cat.” Later you hear that dogs and cats both chase things and both sleep. Would you put the two words near one another before seeing either animal?',
    'Predicting nearby words gives both rows similar training signals. “Dog” and “cat” can end up close on the word map because their uses overlap. They still name different animals.'
  ],
  glove: [
    'Which word tells ice and steam apart?',
    'Give ice and steam equal numbers of context observations in a toy cookbook. “Solid” appears near ice eight times and near steam twice. Suppose “water” occurs beside both equally often. Which clue would you keep?',
    '“Solid” has a four-to-one count advantage for ice. GloVe learns from many such counts together. Taking logarithms compresses the range so very common pairs don’t set the scale of every comparison.'
  ],
  elmo: [
    'Are we watching a game or a show?',
    '“We saw a great play at the ballpark.” Swap only the last word for “theater.” Notice how late the clue arrives, several words after “play.”',
    'ELMo can carry that clue backward from the end of the sentence. A program reading its output gets different numbers for the same spelling in the two settings.'
  ],
  lora: [
    'How would a school adapt a whole cookbook?',
    'Keep each printed recipe intact. Make one small table connecting recipes to groups and another describing portion changes for each group. Look up the recipe’s group in the first table, then find that group’s adjustment in the second.',
    'A single group change can affect many recipes. LoRA trains two small matrices whose product adjusts a larger weight matrix. The original entries stay fixed while the two smaller tables learn together.'
  ],
  gpt3: [
    'What job does the card give you?',
    'The card reads “sun → soleil” and “cat → chat.” The third line says “fox →”. Nobody has written an instruction. What language would you choose?',
    'The examples suggest French. If you already know the word, “renard” completes the pattern. GPT-3 can use examples in a prompt to choose a task while its stored weights stay fixed.'
  ],
  gpt2: [
    'What changes when you tap a suggestion?',
    'Type “The sky is” on your phone. Accept “blue” and read the next suggestions. Go back, choose “dark” and check them again.',
    'GPT-2 adds each chosen piece to the passage. The next prediction gets to use that choice, so one word can change how the rest of a sentence unfolds.'
  ],
  cot: [
    'How many cupcakes are ready to pack?',
    'Three boxes hold four cupcakes apiece. Two loose cupcakes sit on the counter. Write the boxed count on one line and the full count on the next.',
    'First 3 × 4 = 12, then 12 + 2 = 14. Showing worked steps in a prompt can help a model carry the method to a similar problem. Check both lines against the new quantities.'
  ],
  react: [
    'What would send you downstairs for a book?',
    'The catalog says your travel guide is on shelf six. You find an empty space and a note directing readers to a display of new editions downstairs.',
    'ReAct alternates planning, acting and inspecting what comes back. A new observation can redirect the next action, much as the note changes where you look.'
  ],
  dpo: [
    'Which reply gets the parcel back on time?',
    'A customer needs to return a parcel. A gives the address and deadline. B sends the reader back to the website. A reviewer chooses A without giving either reply a numerical grade.',
    'Training favors A relative to B compared with the starting model. Repeating that comparison over many pairs can teach the model which details readers find useful.'
  ],
  flamingo: [
    'Which word belongs below the picture?',
    'Read “I see a …” with the page covered. Then reveal a yellow animal perched on a branch. A beak and a pair of wings narrow the choices to a natural ending, “bird.”',
    'Flamingo gives the language model a way to consult earlier pictures while choosing the next piece of text.'
  ],
  illustrated: [
    'What can two readers tell you about “her”?',
    'In “Maya picked up her bag,” one reader links “her” to Maya. Another points out the bag she owns. Put both notes together and write one account of the word.',
    'Attention heads supply separate sets of numbers. A Transformer joins and mixes them into one description. The model learns what each head attends to.'
  ],
  resnet: [
    'How many apples go on the new list?',
    'The shopping list says five apples. Two guests call, so you pencil “+2” beside the original entry. What would you write if the first count were already right?',
    'The shortcut carries five, the extra note adds two and the total is seven. A residual block learns the adjustment. A zero adjustment lets the original five through unchanged at the addition.'
  ],
  gan: [
    'How does a judge teach an artist to draw a seven?',
    'Mix a beginner’s invented sevens with real handwriting. A judge spots the imitations by an awkward angle. The artist changes that angle for the next round.',
    'The old clue becomes less useful, so the judge looks for another difference. A GAN trains two networks in this competition. Feedback from one changes the examples the other will see next.'
  ],
  nerf: [
    'Can you see the mug from an empty chair?',
    'You photographed a mug from several chairs. A friend wants the view from a seat between two of them. Pick a single pixel in that missing photograph and trace a line out from the empty seat.',
    'NeRF estimates colors and how strongly points along that line block what lies behind them. Blending gives one pixel. Repeating that calculation fills in the new view.'
  ],
  vit: [
    'How does a beak find a wing?',
    'Cut a bird photo into squares. The beak lands near one edge and a wing near the other. Number the squares before mixing them up. What information will help put the bird back together?',
    'A Vision Transformer turns each patch into numbers and adds a position cue. Attention lets the square with the beak use evidence from a distant wing, even when the two squares share no edge.'
  ],
  vae: [
    'How would you describe a zero to a friend?',
    'Give a rough width and tilt for a handwritten zero. Ask a friend to choose nearby values and draw it twice. Both marks can look like zeros without matching stroke for stroke.',
    'A variational autoencoder learns a distribution of possible descriptions for an example. Its decoder turns a sampled point into a drawing. The model learns its own features, which may mix width, tilt and other traits.'
  ],
  clip: [
    'Which caption would you put under the sail?',
    'A white sail stands out against blue water. Two album labels say “a car” and “a boat.” Suppose you could compare each label with the same picture on one scale.',
    'CLIP learns to align pictures with paired text. The picture and the two labels each become a vector. In this example “a boat” points closer to the picture’s direction and wins the comparison.'
  ],
  latent: [
    'Where would you move the mountain?',
    'A mural’s mountain needs to shift left. Repainting the wall after every suggestion takes hours. On a working sketch you can try several positions before committing to one.',
    'Latent diffusion makes repeated corrections on a compact grid of learned image features. A decoder turns that grid into pixels at the end. The sketch analogy captures where the work happens.'
  ],
  alexnet: [
    'What can a tiny window tell you about a mountain?',
    'Slide a cutout over a postcard. One patch shows a slant. Two slants meet in a peak. Farther along, a line of similar peaks suggests a ridge.',
    'AlexNet reuses small filters at many positions. Later layers combine the responses over larger regions, giving the classifier evidence about the scene as a whole.'
  ],
  hog: [
    'How do you spot the same walker in a new shirt?',
    'Ignore the shirt color and follow the slant of the shoulders, the upright torso and the angles of the legs. Which features of the silhouette survive the change of clothes?',
    'A detector can tally the directions of sharp brightness changes in each small region. Keeping the tallies in place preserves clues to the person’s shape.'
  ],
  'faster-rcnn': [
    'Where would you look for the sun?',
    'Study a busy landscape. Circle the bright patches first. Inspect each one, pick out the sun and tighten the circle around it.',
    'Faster R-CNN uses one set of visual clues twice. A proposal network picks regions worth a look. A second stage identifies objects and refines the boxes.'
  ],
  dqn: [
    'Would you pass up the nearer prize?',
    'A delivery robot must turn now. One route offers a small prize immediately. A longer route leads to a larger one. Earlier trips put the two turns at two and eight points after accounting for delay.',
    'Following its current best estimate sends the robot toward eight. A deep Q-network scores the future return of each possible move, giving distant rewards less weight.'
  ],
  dreamer: [
    'Can the robot rehearse a turn while parked?',
    'After a few real trips through the kitchen, the robot predicts what would happen if it rolled toward a mug, turned and stopped. It also tries an earlier turn in its learned model.',
    'Dreamer uses predicted rewards from these imagined trips to improve real decisions. If the model routinely misses a chair in the path, extra rehearsal could reinforce a poor route.'
  ],
  a3c: [
    'Can a shortcut help a courier who’s still driving?',
    'Three couriers practice in separate towns. One finds a faster route and sends a correction to their shared guide while the others are still on the road.',
    'A3C workers compare the outcome of a choice with what they expected. Each can update the shared model as soon as its own lesson is ready.'
  ],
  alphago: [
    'Which move deserves the next minute of thought?',
    'You see two promising moves. Try a reply for each opponent response you can foresee. As the search develops, one move earns twelve visits and the other four.',
    'AlphaGo uses learned estimates to guide exploration and judge positions. The more visited move wins this example. A visit counts a search through that branch, even if it ends badly.'
  ],
  matching: [
    'Which workshop gets the stronger vote?',
    'A museum has one labeled tile from workshop A and one from B. The mystery tile shares B’s green pattern. Give B’s example twice the weight of A’s. Which label wins?',
    'B gets two of three shares. Matching Networks weight labeled examples by how closely they match a new item. To include another workshop in this comparison, supply a labeled tile from it.'
  ],
  proto: [
    'Which star sits nearest the mystery shell?',
    'Arrange shells by width and curl. Put a star at each known family’s average position. Now place the mystery shell without moving any stars.',
    'The nearest star supplies the prediction. Prototypical Networks learn a map where a group’s center is useful for identifying an unfamiliar member.'
  ],
  maml: [
    'Where should the boat spend the night?',
    'Morning lessons begin at different docks. Try an overnight berth, allow a short trip toward each day’s dock and measure the distance left to go. Which berth works well across mornings?',
    'MAML tries a shared starting point, makes a small adjustment for each training task and tests the result on fresh examples. The useful start is the one that makes those later adjustments effective.'
  ],
  l2l: [
    'How far should the brightness dial move?',
    'A dark picture needs a generous turn of the dial. Repeat that turn and the highlights may wash out. As the picture improves, a small nudge can be enough.',
    'A learned optimizer uses information about the error to adjust another model’s settings. It learns by seeing how a whole series of adjustments turns out.'
  ],
  'meta-lstm': [
    'Which details will help with the next leaf?',
    'You have a labeled oak leaf and a labeled maple leaf. The outline may help you identify a third leaf. A stray brown spot could lead you astray.',
    'Across practice tasks a learner discovers how much of its previous rule to retain and how strongly to respond to a fresh clue. That matters when only a few labeled examples are available.'
  ],
  gcn: [
    'What can two linked papers tell each other?',
    'Give one paper a topic score of 1 and its neighbor a score of 3. Each keeps its own signal too. With no other links, each has two equally weighted inputs.',
    'Both receive (1 + 3) ÷ 2 = 2 before the learned transformation. In a larger graph the weights also depend on the number of links at each end.'
  ],
  sage: [
    'How would you label a post you’ve never seen?',
    'Four people reply to a new post. Read just two replies. One mentions cycling and the other doesn’t. That puts the cycling clue at one half for this sample.',
    'GraphSAGE combines neighborhood evidence with the post’s own features. The same learned rule works for a new post even if there are thousands of replies to sample from.'
  ],
  gat: [
    'Whose delay affects your platform most?',
    'Your carriages arrive on a train running eight minutes late. Another train is two minutes late and your platform is ready. Give the first report 58% of the weight and split the rest equally.',
    'The estimate is 0.58 × 8 + 0.21 × 2 + 0.21 × 0 = 5.06 minutes. Graph attention learns weights for the station receiving those reports. Another platform may rely on different trains.'
  ],
  gin: [
    'Can an average count the chairs?',
    'Everyone brings one chair. Two guests sit at the first table and four at the second. Ask each table for its average and both report one.',
    'The totals tell the tables apart. A Graph Isomorphism Network adds its neighbors’ messages so a repeated clue can change the total.'
  ],
  'patchy-san': [
    'How do you line up two neighborhoods?',
    'On each street map, put a shop first and list two nearby stops in the same order. Write 1 for open and 0 for closed. Now the same position means the same thing on either list.',
    'Count the open shop twice, add one for the first stop and get zero from the closed stop. PATCHY-SAN puts local graph features in a consistent order so one filter can score many neighborhoods.'
  ],
  shades: [
    'Who disappears inside a 90% average?',
    'A toy scanner reads 98 of 100 white labels and 82 of 100 brown labels. Pool the scans and it gets 180 of 200 right. How wide is the gap between groups?',
    'The two rates differ by 16 percentage points. Gender Shades examined commercial gender classification across groups defined jointly by skin type and gender. The invented labels illustrate how aggregation can conceal a gap.'
  ],
  datasheets: [
    'Can daylight photos tell us about owls at night?',
    'A woodland archive contains thousands of photos and almost no owls. The camera log adds one detail missing from the folder. Recording stopped at dusk.',
    'A datasheet records camera hours, locations and discarded photos. Knowing how the archive was built changes what you can infer from it. Nighttime owl activity lies outside this collection’s coverage.'
  ],
  cards: [
    'Should the night crew use the parcel scanner?',
    'A scanner flags crushed boxes in a brightly lit warehouse. Your night shift works under dim lamps. Before comparing scores, check whether the test ever included those conditions.',
    'A model card describes intended uses, test conditions and known limitations. If the card contains no dim-light result, the crew has identified a specific test to run before relying on the scanner.'
  ],
  dartmouth: [
    'What does “bring me the green book” require?',
    'Walk into a library with a helper. It hears the request, spots two green covers and pauses. Which book should it fetch, and how can it reach the right shelf?',
    'Each pause reveals a separate problem in language, recognition or planning. The Dartmouth proposal asked how precisely we could describe such abilities for a machine to imitate them.'
  ],
  mythos: [
    'What would settle a frost warning?',
    'Your app says to cover the tomatoes. The temperature reading explains why. Then you spot the sensor touching an icy pipe. Would you still act on that reading?',
    'Check the sensor to decide what to do tonight. Check a season of past warnings to decide whether to keep the app. The decision determines what a useful explanation must cover.'
  ],
  lottery: [
    'Could a few players learn the whole tune?',
    'Listen to a large band rehearse and pick out the players carrying the melody. Wind back to the first day. Give just those players their starting skills and the same song.',
    'The lottery ticket experiment keeps a subset of connections, restores their initial values and trains them again. Can that small network match the full one?'
  ],
  chinchilla: [
    'How much time is left to practice?',
    'With one study budget you can buy a huge workbook and finish a few questions, or use a smaller book and work through many more. Which would leave you better prepared?',
    'Chinchilla had a quarter of Gopher’s adjustable numbers and read over four times as much text at a similar training cost. It scored higher on a broad knowledge test.'
  ],
  abstraction: [
    'Who never got to book a room?',
    'Five rooms go to online requests and five to the library desk. A worker without internet access finishes work after the desk closes. Where does that person appear in the totals?',
    'Evenly split bookings can hide barriers. Include desk hours, eligibility rules and people who couldn’t apply when deciding what counts as fair access.'
  ],
  perceptron: [
    'How much should dark clouds count?',
    'Give dark clouds one point and a dry forecast minus two. You pack an umbrella only for a positive score. At −1 you leave it home and get soaked.',
    'Give the clouds three points next time. The same forecast now leaves you at +1, so you pack the umbrella. A perceptron learns by changing the weights of clues after a mistake.'
  ],
  scaling: [
    'How much could one more hour help?',
    'A pianist records mistakes after each hour of practice. The next hour still helps, but fewer errors disappear. Several sessions give a better basis for planning tomorrow’s practice.',
    'The authors track prediction loss against computing work. A smooth trend lets them estimate how much extra work a small improvement could take.'
  ],
  esl: [
    'How many bikes should be ready tomorrow?',
    'Warmer days usually bring more riders. One forecast follows the overall trend. Another copies a busy day at nearly tomorrow’s temperature. How could the owner choose?',
    'Reserve some days before fitting either rule. Check the forecasts against those days’ rentals. A rule can recall every unusual rush in the old records and still make poor plans for tomorrow.'
  ]
}

// Keep the tile's visual evidence while unpacking technical terms for beginners.
const simple = {
  attention:['Whose tail is it?', 'Look back at the sentence', '“Cat” gives the strongest clue'],
  diffusion:['Begin with random speckles', 'Remove a little noise at a time', 'A new fox takes shape'],
  rag:['Look up methane lakes', 'Find the moon and its planet', 'Combine the clues to get Saturn'],
  ppo:['Moving right helped this time', 'Try it more often', 'Extra credit stops at 48%'],
  backprop:['The output falls short','Work backward from the mistake','Adjust one knob and try again'],
  word2vec:['Dogs and cats can both chase','Notice the words used nearby','Similar uses bring words closer'],
  glove:['Look for the word “solid”','Count 8 pairs with ice, 2 with steam','Ice appears four times as often'],
  elmo:['What does “play” mean?', 'Read the surrounding words','Change the setting, change the idea'],
  lora:['Keep the original book intact','Learn two small adjustment tables','Combine them to update the recipe'],
  gpt3:['Give two French examples','What is French for fox?','Follow the pattern to get renard'],
  dpo:['A reader prefers A','Compare with the starting model','Favor A more strongly than before'],
  nerf:['Look from one seat', 'Which colors can you see?', 'Build the view from a new seat'],
  vit:['Cut the photo into squares','Give each piece a description','Let distant pieces share clues'],
  vae:['Describe a handwritten zero','Pick one likely description','Draw a new zero from it'],
  latent:['Begin with a small working grid','Clear the noise in the grid','Turn the result into a picture'],
  hog:['Find changes in brightness','Count each direction locally','Keep a map of these counts'],
  'faster-rcnn':['Circle promising spots','Inspect one of the spots','Name the object and adjust the box'],
  dqn:['Choose between two turns','Estimate the payoff of each trip','Eight beats two'],
  dreamer:['Imagine the next few moves','Which route might pay off?','Practice choosing a route'],
  a3c:['Couriers practice on their own','Send in each lesson as it comes','Update the shared guide'],
  matching:['One sample from each workshop','Give similar patterns more say','Workshop B gets the strongest vote'],
  proto:['Group the known shells','Mark the center of each group','Choose the nearest star'],
  maml:['Pick a starting point','Try one adjustment for each task','Judge the start by the results'],
  l2l:['Which way should the dial turn?','Learn how far to turn it','Aim for smaller errors over time'],
  'meta-lstm':['Look at a few examples','Decide what to keep and change','Adjust the rule for new leaves'],
  gcn:['Two linked papers, two clues','Keep each paper’s own clue too','Average 1 and 3 to get 2'],
  'patchy-san':['Choose a shop and two stops','Put them in a consistent order','Score every area the same way'],
  illustrated:['Two readers take notes','Put both notes together','Write one shorter summary'],
  lottery:['Let the full band practice','Pick the players to keep','Rewind and teach just that group'],
  chinchilla:['Keep the study cost similar','Spend more on practice','The smaller model wins this test'],
  scaling:['Try several practice times','Trace the pattern of mistakes','Each extra hour helps a bit less']
}

// Keep the native step selector available even if the reader script is unavailable.
const toggle=`<button type="button" class="example-toggle" data-action="play" aria-label="Play example" title="Play example">
  <svg width="19" height="19" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path class="start" d="M5 3.4Q5 2.2 6.1 2.8L17 9.3Q18 10 17 10.7L6.1 17.2Q5 17.8 5 16.6Z"/>
    <path class="pause" d="M4 4Q4 3 5 3H7Q8 3 8 4V16Q8 17 7 17H5Q4 17 4 16ZM12 4Q12 3 13 3H15Q16 3 16 4V16Q16 17 15 17H13Q12 17 12 16Z"/>
    <path class="done" d="m3 10 4.5 4.5L17 5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
  <span class="play">Play</span><span class="pause">Pause</span><span class="resume">Resume</span><span class="done">Done</span>
</button>`
const replay=`<button type="button" class="example-replay" aria-label="Replay example from the beginning" title="Replay example from the beginning">
  <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M3 3v5h5M3 8a7 7 0 1 1 .35 5.3"/>
  </svg>
  <span>Replay</span>
</button>`

export function everyday(id){
  const [art,...original]=previews[id]
  const stages=simple[id]||original
  const svg=render(id,[art,...stages])
  const esc=PI.escape
  const fields=examples[id]
  if(fields?.length!==3 || fields.some(field=>!field.trim()) || !svg || stages.length!==3)
    throw Error('Incomplete everyday example for '+id)
  const [question,situation,lesson]=fields.map(esc)
  const choices=stages.map((label,i)=>
    `<label><input type="radio" name="example-stage" value="${i+1}" aria-label="Step ${i+1}. ${esc(label)}"${i===2?' checked':''}><span>${i+1}</span></label>`
  ).join('')
  return `<section class="everyday" id="everyday"><h2>${question}</h2>
    <p>${situation}</p>
    <figure>
      <div class="preview still" aria-hidden="true">${svg}</div>
      <div class="example-controls">
        <span class="example-hint">Steps</span>
        ${toggle}
        <div class="example-steps" role="radiogroup" aria-label="Review the example">${choices}</div>
        ${replay}
      </div>
    </figure>
    <p>${lesson}</p>
  </section>`
}
