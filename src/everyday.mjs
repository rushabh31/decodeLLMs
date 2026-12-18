import {newGuides} from './collection.mjs'
import {previews,render} from './previews/index.mjs'
import './graphics.js'

// A familiar question, the concrete situation, and what the reader can infer.
// The matching library demonstration is inserted between the last two parts.
export const examples = {
  ...Object.fromEntries([...newGuides].map(([id,g])=>[id,g.everyday])),
  attention: [
    'Whose tail is it?',
    '“The cat chased its tail.” To picture the scene, you have to connect “its” to a word you already read. Which one gives you the best clue?',
    'In this example, “cat” gets 70% of the attention. That gives it more say in how the model reads “its”. That percentage describes one clue’s share in the mix. The model could still get the meaning wrong.'
  ],
  diffusion: [
    'Could you draw a fox from static?',
    'Imagine practicing on hundreds of fox drawings. Each time, someone adds a different amount of speckled noise and asks you to spot the speckles.',
    'After practice, start with pure static. Make a small correction, look again and repeat. A new fox can take shape even though there was never a picture hidden under the dots.'
  ],
  forest: [
    'Would you keep this apple?',
    'Three fruit sorters inspect the same apple. One checks the color, another notices a bruise and the third checks how firm it feels. Two say keep it. One says toss it.',
    'The apple stays. Each tree in a random forest learns its own set of questions from a different sample of past cases. Taking a vote can keep one misleading clue from deciding the whole case.'
  ],
  rag: [
    'Which planet has a moon with methane lakes?',
    'One page in a library says methane lakes exist on Titan. Another says Titan is a moon of Saturn. You need both pages to answer the question.',
    'The search finds the pages. The writer uses them to answer “Saturn.” That division of work is the idea behind RAG. If the search misses the second page, the writer loses a key piece of evidence.'
  ],
  yolo: [
    'Can you spot the bike and the tree at once?',
    'Lay a clear grid over a street photo. Ask each square to report any object whose center falls inside it, even if the object stretches across several squares.',
    'One square reports a bike and another reports a tree. Each also estimates a box around the whole object. The original YOLO makes these predictions together in one look at the photo.'
  ],
  ppo: [
    'How much should one good catch change your game?',
    'A cart moves right 40 times in 100 tries. Going right helps it catch a parcel. Should it now go right 52 times out of 100?',
    'In this example the training rule stops giving extra credit for this success after 48. The cart can still go above 48. The limit controls how strongly one lucky catch pushes the next change.'
  ],
  shannon: [
    'How can a weather station send shorter reports?',
    'Suppose half the days are sunny. Give sunshine the one-tap code 0. Start all the other reports with 1, then use more taps to tell rain from snow.',
    'The most common report now takes the least time. A rare storm can cost three taps and the station still saves time on average. The same idea helps compress everyday messages.'
  ],
  backprop: [
    'Which knob should you turn?',
    'A sound mixer sends a singer’s voice through several volume knobs. The final recording is too quiet. Turning every knob up by the same amount might make the next recording much too loud.',
    'Work backward from the shortfall. Estimate how much a tiny turn of each knob would change the final error. Backpropagation calculates those sensitivities so the learning rule can choose the adjustments.'
  ],
  svm: [
    'Where would you paint a dividing line?',
    'Two teams leave their bags on a gym floor. You can draw several straight lines between the teams without touching a bag. Tomorrow the bags may shift a little.',
    'Choose the line with the widest empty strip on both sides. The bags closest to that strip determine where it fits. Those boundary cases are the support vectors.'
  ],
  xgboost: [
    'Why did the delivery estimate change twice?',
    'Your usual trip takes 20 minutes. Past deliveries suggest adding three minutes for the bridge. At this quiet hour, trips that cross the bridge still arrive one minute earlier than that estimate.',
    'The revised estimate is 22 minutes. Each new tree learns a correction to the mistakes left by the previous estimate. The corrections add up in order.'
  ],
  bert: [
    'What word did the rain wash away?',
    'A wet sign reads “The river ___ was covered in water.” The words before the gap tell you the setting. The words after it help you decide what could be covered.',
    '“Bank” fits. BERT practices by hiding words in complete sentences and using clues on both sides to predict them. That practice helps it interpret new sentences later.'
  ],
  word2vec: [
    'Could you learn two words without a dictionary?',
    'You keep hearing “feed the dog” and “feed the cat”, then “the dog sleeps” and “the cat sleeps.” Even without seeing either animal, you can guess the words often fill similar roles.',
    'A model that practices predicting nearby words can give “dog” and “cat” similar positions on its word map. Nearby positions suggest similar uses, even when the words mean different things.'
  ],
  glove: [
    'Why does “solid” help distinguish ice from steam?',
    'In a small cookbook, “solid” appears near “ice” eight times and near “steam” twice. A word like “water” might appear near both just as often.',
    'Those counts give “solid” a four-to-one tilt toward ice. GloVe learns a word map from many such tallies. It compresses very large counts so the busiest words do not drown out the rest.'
  ],
  elmo: [
    'What does “play” mean tonight?',
    '“We saw a great play at the ballpark.” Now replace “ballpark” with “theater.” The letters in “play” stay the same, but you probably picture a very different event.',
    'ELMo reads the surrounding sentence before describing a word. The same word can therefore get a different set of numbers in each sentence, giving the next program a clue about its meaning.'
  ],
  lora: [
    'Can you customize a cookbook without reprinting it?',
    'A school kitchen owns a thick cookbook. To adapt it for larger groups, the cook keeps the book intact and adds two small tables. One groups recipes by type. The other gives portion adjustments for each type.',
    'Together the tables change many recipes without a separate edit for every page. LoRA learns two small tables of numbers whose product adjusts a much larger table of model weights. The original weights stay fixed.'
  ],
  gpt3: [
    'What belongs after “fox”?',
    'A friend writes “sun → soleil” and “cat → chat”, then hands you the card with “fox →” on the next line. You can infer the task without being told to translate into French.',
    'If you already know the word, you can write “renard.” GPT-3 can use examples in the current prompt to pick up a pattern this way. The examples guide this answer without changing the model’s stored weights.'
  ],
  gpt2: [
    'How does a phone finish a sentence?',
    'Type “The sky is” and pause. The keyboard might suggest “blue.” Accept it and the next suggestion now depends on “The sky is blue.”',
    'GPT-2 also extends a passage one piece at a time. Once it chooses a piece, that choice becomes part of the input for the next prediction. Choosing “dark” instead can send the rest of the sentence in a different direction.'
  ],
  cot: [
    'How many cupcakes should you pack?',
    'Three boxes hold four cupcakes each. There are two more on the counter. Before giving the total, write down how many are already in boxes.',
    'Three times four gives 12. Adding the two loose cupcakes gives 14. Showing a model examples with intermediate steps can help it tackle similar problems. You can still check each step for mistakes.'
  ],
  react: [
    'What happens when the library shelf is empty?',
    'You want a travel guide. The catalog points you to shelf six, but the book is gone. A note on the shelf says new editions are on display downstairs.',
    'The empty shelf changes your plan. ReAct alternates deciding what to do, taking an action and reading the result. Each observation can change the next action, just as the note sends you downstairs.'
  ],
  dpo: [
    'Which help-desk reply would you rather receive?',
    'Two replies explain how to return a parcel. Reply A gives the address and deadline. Reply B says to check the website. A reviewer picks A.',
    'Training makes A more likely relative to B, using the original model’s preferences as a starting point. With many such choices, the model can learn what people find helpful without anyone assigning each reply a score.'
  ],
  flamingo: [
    'What fills the gap under a photo?',
    'A child’s picture book shows a yellow animal on a branch. The caption begins “I see a …”. The words alone could lead to hundreds of endings.',
    'The beak and wings make “bird” a good choice. Flamingo lets a language model consult visual clues as it reads, so an earlier picture can influence the next word.'
  ],
  illustrated: [
    'Why ask two readers about the same word?',
    'In “Maya picked up her bag”, one reader might look for who “her” refers to. Another might look at what belongs to that person. Each writes a short note.',
    'Imagine clipping the notes together, then writing one summary. A Transformer’s attention heads also contribute separate sets of numbers. It joins and mixes them into one description. The heads learn which clues to use.'
  ],
  resnet: [
    'Would you rewrite the whole shopping list?',
    'You already wrote down five apples. Two more guests call. Instead of starting a fresh list, you keep the original five and add a note for two more.',
    'The result is seven. A residual block gives the original signal a shortcut and learns what to add to it. When nothing needs to change, the extra part can simply contribute zero.'
  ],
  gan: [
    'Could a handwriting game teach someone to draw?',
    'One player invents handwritten sevens. Another sees a mix of real and invented digits and tries to tell them apart. At first, an awkward angle gives the imitations away.',
    'The judge learns to spot better clues. The artist learns from the judge’s reactions and changes the next batch. In a GAN, two networks practice those competing jobs together.'
  ],
  nerf: [
    'What would the mug look like from the other side?',
    'You photograph a mug from several seats around a table. A friend asks for the view from a seat between two of them. You never took that exact picture.',
    'For each spot in the new picture, imagine looking along a thin line from that seat. NeRF estimates the colors along the line and how much each point blocks the view. Combining them gives the color at that spot.'
  ],
  vit: [
    'Can you recognize a bird from puzzle pieces?',
    'Cut a photograph into equal squares. One square shows a beak. Another shows a piece of a wing. Keep the position of each piece so you know how they fit together.',
    'A Vision Transformer turns each square into a short list of numbers and adds a clue about its location. Pieces can then share information, letting a distant wing help make sense of the beak.'
  ],
  vae: [
    'Why do two handwritten zeros look different?',
    'You need to describe a handwritten zero to a friend. You could say roughly how wide it is and how far it leans. Your friend chooses values near those estimates and draws a slightly different zero.',
    'A variational autoencoder learns a range of likely descriptions for an example. It picks one point in that range and turns the point back into a drawing. The useful features are learned from the examples.'
  ],
  clip: [
    'Which caption belongs in the photo album?',
    'A vacation picture shows a white sail above blue water. Someone offers two labels, “a car” and “a boat.” You compare what each phrase suggests with what you see.',
    'CLIP learns from pictures paired with text. It gives the picture and each label a numerical description that can be compared. Here, the description for “a boat” lands closer to the picture.'
  ],
  latent: [
    'Why start a mural with a small sketch?',
    'Moving a mountain a little to the left takes seconds on a sketch and hours on a wall. A small working space can make repeated changes much cheaper.',
    'Latent diffusion makes repeated noise-removal steps on a compact set of picture features. A decoder turns that result into pixels at the end. The small grid stores patterns the model has learned to recognize.'
  ],
  alexnet: [
    'How do little lines turn into a landscape?',
    'Look through a tiny square cut out of a postcard. At one spot you see a slanting edge. Farther along, two slants meet in a peak. Several peaks form a ridge.',
    'AlexNet learns small pattern detectors that scan many places in an image. Later layers combine their responses to recognize larger shapes. Together those clues can help the model choose a label for the whole scene.'
  ],
  hog: [
    'Can you recognize a walker in a silhouette?',
    'Imagine a person wearing a different shirt every day. The colors change, but the outline still has upright sides, sloping shoulders and angled legs.',
    'Divide the image into small areas and tally the directions in which brightness changes most sharply. Keeping those tallies in their original positions gives a detector a useful description of the person’s shape.'
  ],
  'faster-rcnn': [
    'Where should you look for the sun?',
    'In a crowded landscape photo, you first circle a few promising spots. Then you inspect each circle, decide what is inside it and tighten the outline around the object.',
    'Faster R-CNN does both jobs using the same set of image clues. One part suggests regions worth inspecting. The next identifies the objects and adjusts their boxes.'
  ],
  dqn: [
    'Which turn should the delivery robot take?',
    'One corridor has a small prize right away. The other takes longer but leads to a much bigger prize. From past trips the robot estimates the two turns are worth two and eight points overall.',
    'On a trip where it follows its best estimate, the robot picks eight. A deep Q-network learns to score each available move by what it could earn over the rest of the trip, with less weight on distant rewards.'
  ],
  dreamer: [
    'Can a robot practice without moving?',
    'A robot has made a few trips through a kitchen. Before trying another, it imagines rolling forward, turning and stopping near a mug. It also imagines what could happen if it turns too soon.',
    'Dreamer learns to predict how situations change. It uses imagined trips and their predicted rewards to improve the choices it makes on real trips. Mistakes in its predictions can also mislead it.'
  ],
  a3c: [
    'Can three couriers teach each other on the go?',
    'Three couriers try different routes in separate practice towns. One finds a useful shortcut while the other two are still driving. She can send her lesson to a shared guide immediately.',
    'A3C lets several workers practice at once. Each estimates whether a choice turned out better than expected and updates the shared model without waiting for the others to finish.'
  ],
  alphago: [
    'Which move deserves a closer look?',
    'You see two promising moves in a board game. You try each in your head, consider the opponent’s replies and spend more time exploring the move that keeps looking good.',
    'AlphaGo uses learned judgments to choose which possibilities to explore and to estimate how promising positions are. In the example, one move gets 12 visits and the other gets four. The search favors the more visited move.'
  ],
  matching: [
    'Which workshop made the mystery tile?',
    'You have one labeled tile from workshop A and one from B. A new tile has the same green pattern as B. You give B’s example nine times as much say as A’s.',
    'That makes B the stronger guess. Matching Networks compare a new item with labeled examples and let closer matches contribute more to the answer. A new workshop can join the comparison with a sample.'
  ],
  proto: [
    'Which family does this seashell belong to?',
    'You arrange shells on a table by width and curl. For each known family, mark the average position of its shells with a star. Now put a mystery shell on the same map.',
    'The closest star gives your guess. Prototypical Networks learn how to position the examples so that comparing a new item with each group’s center becomes useful.'
  ],
  maml: [
    'Where should a sailing school keep its boat?',
    'Lessons start at different docks. The best place to leave the boat overnight might be somewhere from which a short morning trip reaches either dock easily.',
    'MAML looks for a similarly useful starting point. It tries a small adjustment for each practice task and judges the starting point by how well those adjustments work on fresh examples.'
  ],
  l2l: [
    'How far should you turn the brightness dial?',
    'A photo looks too dark. A large turn helps at first, but another turn that size could wash out the highlights. Near the right setting, a smaller nudge works better.',
    'One model can learn how to adjust another model’s settings. It sees clues about which way the error is changing and learns from how well a whole sequence of adjustments works.'
  ],
  'meta-lstm': [
    'What should you remember after seeing two leaves?',
    'You see one labeled oak leaf and one labeled maple leaf. Shape is useful. A brown spot on one particular leaf may be a distraction. How much should each detail change your rule?',
    'Across many practice tasks, a small learning system learns what to keep from its previous rule and how much to change after each new clue. That helps it adapt when only a few labeled examples are available.'
  ],
  gcn: [
    'Can a neighboring paper help you sort a reading list?',
    'Two papers cite related work. You give the first a topic score of one and the second a score of three. Imagine that the pair is linked only to each other and each paper also keeps its own signal.',
    'With equal shares, the second paper now gets two. A graph convolution combines clues from an item and its neighbors. In larger networks the share can depend on how many links each item has.'
  ],
  sage: [
    'How would you tag a brand-new post?',
    'A new post has four replies. You sample two. One mentions cycling and the other does not, so half of the sample gives you a cycling clue.',
    'GraphSAGE combines a sample of nearby clues with information from the post itself. It can apply that same recipe to a post it has never seen, even when the post has thousands of replies.'
  ],
  gat: [
    'Which delay matters most for your train?',
    'The train that supplies your carriages is eight minutes late. A nearby train is two minutes late. Your platform is ready on time. Those three reports may have very different effects on your departure.',
    'Give the first report about 58% of the say and split the rest evenly. The combined estimate is about five minutes. Graph attention learns how much each nearby report should count for this particular destination.'
  ],
  gin: [
    'How many people brought a chair?',
    'Two guests at one table bring one chair each. Four guests at another do the same. Both tables average one chair per guest. Can that average tell you how many chairs are there?',
    'Adding gives two chairs at one table and four at the other. A Graph Isomorphism Network sums messages from neighbors so repeated clues can still affect the result.'
  ],
  'patchy-san': [
    'How can you compare two different street maps?',
    'Pick a shop and two nearby stops. Put the shop first and order the stops by the same rule on every map. Mark each place 1 if it is open and 0 if it is closed.',
    'Now the same scoring rule can compare neighborhoods. In the picture the shop counts twice, the first stop adds one and the closed stop contributes zero. PATCHY-SAN gives each neighborhood a consistent order before scoring it.'
  ],
  shades: [
    'Can a 90% success rate hide a problem?',
    'Imagine a scanner reading 100 white labels and 100 brown ones. It reads 98 white labels correctly and 82 brown ones correctly. Together that is 180 out of 200.',
    'The overall score hides a gap of 16 percentage points. Gender Shades applied this kind of breakdown to commercial gender classification systems, comparing results across groups defined by both skin type and gender. The label counts here are invented.'
  ],
  datasheets: [
    'Where did all the owls go?',
    'A folder of thousands of woodland photos contains almost no owls. Before concluding the forest has few owls, you learn the cameras ran only during daylight.',
    'A datasheet records choices like camera hours, locations and which photos were removed. That information helps you spot questions the collection cannot answer reliably, such as how many birds come out at night.'
  ],
  cards: [
    'Would this parcel scanner work on the night shift?',
    'A scanner flags crushed boxes in a bright warehouse. Your depot uses dim lights at night. A single accuracy score from the first warehouse leaves you guessing about the second.',
    'A model card tells you what the scanner was built for, where it was tested and when it struggled. If dim lighting was never tested, the night crew knows what to check before relying on it.'
  ],
  dartmouth: [
    'Could a machine fetch your library book?',
    '“Bring me the green book” sounds like one job. A helper must understand your words, recognize a book, decide which green one you mean and plan a route to the shelf.',
    'The Dartmouth proposal asked whether abilities like using language and solving problems could be described precisely enough for a machine to imitate them. Breaking the errand into smaller questions shows what the researchers wanted to investigate.'
  ],
  mythos: [
    'Should you trust a frost warning?',
    'A garden app recommends covering your tomatoes. It says the warning came from a low temperature reading. Then you learn that the sensor was sitting against an icy pipe.',
    'Knowing what triggered the alert answers one question. Checking the sensor and testing the app on past nights answers another. When someone asks for an explanation, first find out which decision they need to make.'
  ],
  lottery: [
    'Could a smaller band learn the same song?',
    'A big band rehearses a song. You identify a few musicians who carried the tune. Now imagine rewinding time and asking just those musicians to learn the song again from their original starting skills.',
    'The lottery ticket experiment does something similar with a network. It keeps selected connections, resets them to their original values and trains again. The question is whether that particular smaller network can learn just as well.'
  ],
  chinchilla: [
    'How would you spend a fixed study budget?',
    'You can buy an enormous workbook and have little time left for practice, or use a smaller book and work through many more questions. The best choice depends on both capacity and practice.',
    'At a similar training cost, Chinchilla had a quarter as many adjustable numbers as Gopher but read over four times as many pieces of text. It scored higher on a broad knowledge test. A larger model can miss out on useful practice.'
  ],
  abstraction: [
    'Do equal room bookings mean equal access?',
    'A library gives five rooms to online bookings and five to the front desk. The desk opens only during working hours. Someone without internet access who works all day cannot use either route.',
    'Counting bookings alone makes the two routes look balanced. To judge access, include the opening hours, the rules and the people who never managed to book. Those choices shape what the fairness check can reveal.'
  ],
  perceptron: [
    'Should you pack an umbrella?',
    'Your rule gives one point for dark clouds and takes away two for a dry forecast. Pack an umbrella only if the score is positive. Today the score is minus one, so you leave it behind and get soaked.',
    'Suppose your correction gives clouds three points next time. Now the same clues add up to one, and you pack the umbrella. A perceptron adjusts how strongly its clues count after a wrong decision.'
  ],
  scaling: [
    'Is another hour of practice worth it?',
    'A pianist makes fewer mistakes after an hour of practice. A second hour helps too, but by a smaller amount. You might record mistakes after several practice sessions to estimate the benefit of a longer one.',
    'The paper tracks prediction errors across different amounts of computer work. A smooth trend can help estimate the benefit of spending more. It also shows why the next small improvement may cost much more than the last.'
  ],
  esl: [
    'How many bikes should the shop prepare?',
    'A rental shop finds that warmer days usually bring more customers. One forecast follows the general trend. Another copies the busiest day with almost the same temperature. Which should the shop trust?',
    'Set aside several days before building either rule. Compare their forecasts with the rentals on those unseen days. A rule that remembers every unusual rush can look excellent on old records and still plan poorly for tomorrow.'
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
