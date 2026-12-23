export default [
  {
    id:'alexnet',topic:6,heading:"When does a second or third guess count?",
    text:"Pretend three pictures have expected labels at ranks 1, 3 and 8. Keep the ranked outputs fixed. After each photograph, count errors once for top-1 and once for top-5.",
    figure:{kind:'grid',label:'Cumulative mistakes',names:['Rank 1','Rank 3','Rank 8'],rows:['Top 1','Top 5'],
      frames:[[[0,null,null],[0,null,null]],[[0,1,null],[0,0,null]],[[0,1,2],[0,0,1]]],
      captions:["The first image’s label ranks first. Neither metric adds an error.","The second label ranks third. Top-1 adds one error, while top-5 stays at zero.","The third label ranks eighth. Each metric adds one error."],
      note:'Three imaginary photographs. Each column includes every picture seen so far.'},
    after:"Under top-1 this gives two errors out of three. Under top-5 it gives one out of three. Choose the metric that matches how many model guesses the workflow actually uses."
  },
  {
    id:'clip',topic:2,heading:"What does a third image add to CLIP’s batch?",
    text:"Begin with a kite photo and its caption. Add a boat pair and then a tree pair. At each stop give every image a comparison against every caption. Count which cells are the supplied matches and which serve as alternatives.",
    figure:{kind:'grid',label:'Image and caption matches',names:['Kite','Boat','Tree'],rows:['Kite','Boat','Tree'],
      frames:[[[1,null,null],[null,null,null],[null,null,null]],[[1,0,null],[0,1,null],[null,null,null]],[[1,0,0],[0,1,0],[0,0,1]]],
      captions:["One image and one caption form one designated match.","Two images and captions yield four comparisons. Two alternatives cross the original pairings.","Three pairs produce nine comparisons, with three supplied matches and six alternatives."],
      note:'Rows are photos, columns are captions. A one marks the supplied pairing. Zero means another pairing is being tested.'},
    after:"The tree supplies one new match and four additional alternatives. Other pairs can act as contrastive targets without separate negative annotation. Two photos of the same kind of object can also make an apparent mismatch semantically reasonable."
  },
  {
    id:'faster-rcnn',topic:5,heading:"Can the detector label a bicycle the RPN never reaches?",
    text:"An invented photograph has four bicycles. The RPN supplies useful boxes for three, and the second stage recognizes two of those. First improve recognition while holding the shortlist fixed. Then give the RPN one useful proposal for the remaining bicycle.",
    figure:{kind:'tiles',label:'Bicycles reached by the detector',names:['In photo','Proposed','Recognized'],frames:[[4,3,2],[4,3,3],[4,4,4]],
      captions:["The image has four bicycles, but only three reach the classifier and two are recognized.","A perfect classifier on that fixed shortlist reaches three of four.","With a fourth useful box, recognition can finally reach all four."],
      note:'A teaching example with one useful candidate per covered bicycle and no additional box movement.'},
    after:"These assumptions cap recall at 75% before adding the last proposal. In the actual system the detector can rescue some slightly misplaced proposals through box refinement. If no useful candidate remains, it has no region of that object to classify."
  },
  {
    id:'flamingo',topic:4,heading:"What happens to direct visual access after a new photo?",
    text:"First place a red mug photo in a prompt and describe it. Then add a blue cup photo and ask a question. Track which image has a direct route into the question’s cross-attention.",
    figure:{kind:'grid',label:'Direct visual access',names:['Mug','Cup'],rows:['Before','Describe','Question'],
      frames:[[[0,0],[null,null],[null,null]],[[0,0],[1,0],[null,null]],[[0,0],[1,0],[0,1]]],
      captions:["Before any photo appears, the visual input is empty.","The description comes after the mug, so the direct route goes there.","The question follows the blue cup, which replaces the mug as the direct visual input."],
      note:'One marks the most recent preceding image. The grid isolates visual cross-attention.'},
    after:"An earlier text state may still carry mug features to the question through self-attention. Direct visual access has changed even if the model can still use that earlier evidence."
  },
  {
    id:'hog',topic:1,heading:"How do eight votes move between angle bins?",
    text:"Use two invented orientation bins with centers 20° and 40°. A gradient has magnitude eight. At 20°, 25° and 30°, distribute its strength according to the angle’s distance between the bin centers.",
    figure:{kind:'tiles',label:'Votes at two orientation centers',names:['20°','40°'],frames:[[8,0],[6,2],[4,4]],
      captions:["At the 20° center, all eight votes go there.","At 25°, one quarter of the gap has been crossed, so split the strength as 6 and 2.","At 30°, halfway between the centers, split it 4 and 4."],
      note:'A local demonstration of angle interpolation before spatial weighting and block normalization.'},
    after:"A slight change in direction shifts only a fraction of the vote. This gradual change matters when a small image rotation moves gradients near a bin boundary."
  },
  {
    id:'nerf',topic:2,heading:"What fraction can an opaque wall supply?",
    text:"Follow an invented ray with a 50%-opaque veil, a second layer at 60% opacity and an opaque wall behind both. For each new surface, multiply its opacity by the fraction that got through earlier layers.",
    figure:{kind:'shares',label:'Shares of the pixel color',names:['Veil','Layer','Wall','Unassigned'],frames:[[50,0,0,50],[50,30,0,20],[50,30,20,0]],
      captions:["The veil uses 50 of 100 parts and leaves 50.","The second layer uses 60% of the remaining 50, or 30 parts.","The opaque wall takes the last 20 parts."],
      note:'These invented opacities produce the mixing weights for one ray. The strip tracks the remaining budget.'},
    after:"Even a white wall adds just 20% of full white through these layers. The opacities govern how much each interval absorbs of what still reaches it, so adding the three opacities directly would give the wrong weights."
  },
  {
    id:'resnet',topic:2,heading:"Can a learned branch cancel the shortcut gradient?",
    text:"Take a scalar copy-and-correct block before its activation. A loss derivative of 1 arrives at the sum. The shortcut carries that entire factor back to the input. Vary the learned derivative to see how much of the combined signal survives.",
    figure:{kind:'trace',label:'Total slope reaching the input',names:['Flat branch','Opposes','Cancels'],frames:[[1,null,null],[1,0.6,null],[1,0.6,0]],
      captions:["A flat learned path adds 0. The combined slope is 1.","A learned derivative contribution of −0.4 leaves 0.6.","At −1 the two contributions cancel, leaving zero."],
      note:'Three different local conditions for a scalar addition, before any further activation.'},
    after:"The shortcut always supplies a term of 1 at this sum in the toy scalar block. Where the paths rejoin, their derivatives can still cancel. The activation after the sum can independently affect what reaches it."
  },
  {
    id:'vit',topic:2,heading:"How do attention comparisons grow with area?",
    text:"Use 16 × 16 patches. Start with 32 × 32 pixels, double the width only, then double the height. At each step count the patches and square that count to get the patch-only attention scores per head.",
    figure:{kind:'grid',label:'Patch comparisons per head',names:['32 × 32','64 × 32','64 × 64'],rows:['Patches','Scores'],
      frames:[[[4,null,null],[16,null,null]],[[4,8,null],[16,64,null]],[[4,8,16],[16,64,256]]],
      captions:["The 2 × 2 patch grid gives four queries and four keys, for 16 scores.","Doubling the width gives a 4 × 2 grid and 8² = 64 scores.","Doubling the height also gives 16 queries and 16 keys, for 256 scores."],
      note:'Counts omit the extra classification token and include each patch comparing with itself.'},
    after:"Both sides doubled, so the pixel area and patch count quadrupled. The patch-pair count grew sixteenfold because both axes of the score matrix grew. The full ViT also adds a single class token."
  },
  {
    id:'yolo',topic:2,heading:"Which cell supplies the stronger dog detection?",
    text:"Move beyond the single bicycle cell and compare two boxes in different cells. A has the higher box confidence, 0.9 versus 0.6. Its cell gives “dog” probability 0.4 given an object, while B’s cell gives “dog” 0.8. Predict what happens when you rank the candidates for just that class.",
    figure:{kind:'grid',label:'Scores for the dog class',names:['A','B'],rows:['Box','Dog','Product'],
      frames:[[[0.9,0.6],[null,null],[null,null]],[[0.9,0.6],[0.4,0.8],[null,null]],[[0.9,0.6],[0.4,0.8],[0.36,0.48]]],
      captions:["A ranks higher by box confidence, 0.9 against 0.6.","B’s cell supports “dog” at twice the probability of A’s cell.","For the dog label, A now scores 0.36 and B scores 0.48. The rankings reverse."],
      note:'Toy predictions for the original YOLO rule. Confidence includes expected box overlap.'},
    after:"A score threshold of 0.40 retains B but excludes A for this class. A might stay in the running for another class if its cell assigns that label more probability."
  },
  {
    id:'latent',topic:3,heading:"How many spatial locations survive each compressor?",
    text:"Start with a 64 × 64 picture and keep the same number of denoising steps. At factor four, divide each side by 4. At factor eight, divide each side by 8. Count the positions visited in one update.",
    figure:{kind:'bars',label:'Spatial locations per denoising pass',names:['Pixels','Factor 4','Factor 8'],frames:[[4096,0,0],[4096,256,0],[4096,256,64]],
      captions:["The original image has 64² = 4,096 locations.","Factor four gives 16² = 256 latent locations.","Factor eight gives 8² = 64 locations."],
      note:'Rows appear one at a time. The example counts locations only. Each compressed location can contain many values.'},
    after:"Position count captures one part of the saving. Channels and network operations at each position can change. Decode the original compressed picture to check which details the smaller grid already lost."
  },
  {
    id:'diffusion',topic:1,heading:"Can the same noisy pixel have two answer keys?",
    text:"At one invented time, scale a clean channel by 0.8 and a noise draw by 0.6, then add them. The squared multipliers add to one. Suppose the result is 0.6 at the fox’s ear. Can a dark starting channel and a brighter starting channel both explain that observation?",
    figure:{kind:'grid',label:'Two ways to observe 0.6',names:['Case A','Case B'],rows:['Clean','Noise','Observed'],
      frames:[[[0,null],[1,null],[0.6,null]],[[0,0.75],[1,null],[0.6,null]],[[0,0.75],[1,0],[0.6,0.6]]],
      captions:["A starts at zero. A noise draw of +1 adds 0.6.","B starts at 0.75, which already supplies 0.8 × 0.75 = 0.60.","B can use a noise draw of zero. Both inputs to a noise predictor would be the same shade."],
      note:'Hand-picked values for one channel at the same time step. The two cases illustrate ambiguity, without assuming equal probabilities.'},
    after:"A predictor needs context because the answer key depends on the clean image and the noise that was drawn. Nearby pixels can suggest a patch of fur versus a dark background. With the step fixed, the least-squares predictor targets the conditional mean noise over plausible originals."
  }
]
