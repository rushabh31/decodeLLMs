export default [
  {
    id:'alexnet',topic:6,heading:'Can the answer be wrong and still make the shortlist?',
    text:'Three pictures have correct labels at ranks 1, 3 and 8 in a classifier’s ordered guesses. Top-one evaluation accepts only the first guess. Top-five evaluation accepts any of the first five. Follow the two running error counts as each picture arrives.',
    figure:{kind:'grid',label:'Cumulative mistakes',names:['Rank 1','Rank 3','Rank 8'],rows:['Top 1','Top 5'],
      frames:[[[0,null,null],[0,null,null]],[[0,1,null],[0,0,null]],[[0,1,2],[0,0,1]]],
      captions:['For the first picture the correct label leads. Neither test records an error.','The next answer ranks third. Only the stricter top-one count increases.','The last answer ranks eighth. Both tests add a mistake.'],
      note:'Three imaginary photographs. Each column includes every picture seen so far.'},
    after:'The same predictions yield two errors out of three under one rule and one out of three under the other. A shortlist can help a person pick a label. An automatic system that acts on its first guess needs the stricter measurement.'
  },
  {
    id:'clip',topic:2,heading:'How many wrong captions come free with a batch?',
    text:'Pair a photo of a kite with its caption. Now bring in a photo of a boat and its caption. If you score every image against every sentence, the kite can also be compared with the boat caption, and the boat with the kite caption. Predict what a third pair adds.',
    figure:{kind:'grid',label:'Image and caption matches',names:['Kite','Boat','Tree'],rows:['Kite','Boat','Tree'],
      frames:[[[1,null,null],[null,null,null],[null,null,null]],[[1,0,null],[0,1,null],[null,null,null]],[[1,0,0],[0,1,0],[0,0,1]]],
      captions:['One photo and one caption give a single marked match.','Two pairs make four comparisons, including two off the diagonal.','Three pairs make nine comparisons. Three are designated matches and six are alternatives.'],
      note:'Rows are photos, columns are captions. A one marks the supplied pairing. Zero means another pairing is being tested.'},
    after:'Adding the tree created one new intended match and four new alternatives. These alternatives supply a learning signal without someone writing a list of wrong descriptions. If two photos both show kites, a supposedly wrong caption could actually fit either one.'
  },
  {
    id:'faster-rcnn',topic:5,heading:'Can a better classifier rescue a missing proposal?',
    text:'A photo contains four bicycles. Suppose the first stage proposes boxes close enough to only three bikes. A second stage recognizes two of those three. Keep the proposed boxes fixed and imagine making the classifier perfect on the boxes it receives.',
    figure:{kind:'tiles',label:'Bicycles reached by the detector',names:['In photo','Proposed','Recognized'],frames:[[4,3,2],[4,3,3],[4,4,4]],
      captions:['Of four bicycles, proposals cover three and the classifier recognizes two.','Perfect recognition of these proposals raises the count to three.','Only after a proposal reaches the last bicycle can recognition reach all four.'],
      note:'A teaching example with one useful candidate per covered bicycle and no additional box movement.'},
    after:'Under these assumptions the proposal stage caps recall at 3 ÷ 4, or 75%. Check where a missed bike disappeared before deciding which part of the detector to improve. A real detector may also refine a slightly misplaced box.'
  },
  {
    id:'flamingo',topic:4,heading:'Which photo can a question read directly?',
    text:'Put a picture of a red mug in a prompt, write a short description, then add a photo of a blue cup followed by a question. Trace the direct visual connections as a reader passes each picture. The language stream can still carry earlier information.',
    figure:{kind:'grid',label:'Direct visual access',names:['Mug','Cup'],rows:['Before','Describe','Question'],
      frames:[[[0,0],[null,null],[null,null]],[[0,0],[1,0],[null,null]],[[0,0],[1,0],[0,1]]],
      captions:['Before either photo appears, neither is available.','The description follows the mug, so its direct visual connection reaches the mug.','The question follows the cup. Its direct visual connection now reaches the cup.'],
      note:'One marks the most recent preceding image. The grid isolates visual cross-attention.'},
    after:'The question can still refer to the color of the mug by attending to earlier text positions that gathered visual information. To test that indirect route, change the first picture and see whether a comparison answer follows the change.'
  },
  {
    id:'hog',topic:1,heading:'Can a diagonal edge vote in two directions?',
    text:'Imagine neighboring direction bins centered at 20 and 40 degrees. A small edge has strength 8. Instead of giving all eight votes to the nearest bin, split them according to how close its angle is to each center.',
    figure:{kind:'tiles',label:'Votes at two orientation centers',names:['20°','40°'],frames:[[8,0],[6,2],[4,4]],
      captions:['At exactly 20 degrees all eight votes go to the first center.','At 25 degrees the edge has moved one quarter of the gap. Two votes move across.','At 30 degrees the edge is halfway between centers. Each receives four votes.'],
      note:'A local demonstration of angle interpolation before spatial weighting and block normalization.'},
    after:'Rotate the edge one more degree. Only a small fraction of the strength needs to move between bins. That gradual handoff keeps a tiny change in a photograph from abruptly replacing one direction count with another.'
  },
  {
    id:'nerf',topic:2,heading:'How much of a distant surface reaches the camera?',
    text:'Imagine following 100 equal shares of a viewing ray. A nearby veil takes half. A second layer takes 60% of whatever reaches it. Behind both sits an opaque wall. How many shares of the final color belong to the wall?',
    figure:{kind:'shares',label:'Shares of the pixel color',names:['Veil','Layer','Wall','Unassigned'],frames:[[50,0,0,50],[50,30,0,20],[50,30,20,0]],
      captions:['The veil claims fifty of the hundred shares and leaves fifty.','The next layer takes sixty percent of fifty, so its contribution is thirty.','The wall receives the remaining twenty. All shares are now assigned.'],
      note:'These invented opacities produce the mixing weights for one ray. The strip tracks the remaining budget.'},
    after:'A white wall behind two dark layers contributes only one fifth of full white here. Adding 50% and 60% directly would spend more than the whole budget. Every later opacity acts on the light that can still get through.'
  },
  {
    id:'resnet',topic:2,heading:'What if two backward routes disagree?',
    text:'Start with a simplified block whose output adds its input to a learned change. Suppose a small increase in the output would increase the loss at a rate of 1. The unchanged route passes that slope straight back. The learned route can reinforce or oppose it.',
    figure:{kind:'trace',label:'Total slope reaching the input',names:['Flat branch','Opposes','Cancels'],frames:[[1,null,null],[1,0.6,null],[1,0.6,0]],
      captions:['A flat learned branch contributes zero. The direct path still carries 1.','A branch contribution of −0.4 leaves 1 − 0.4 = 0.6.','A contribution of −1 cancels the direct path in this example.'],
      note:'Three different local conditions for a scalar addition, before any further activation.'},
    after:'The shortcut supplies a dependable term in the derivative. The final sum also depends on the learned branch. A direct path can make learning easier without guaranteeing that every combined gradient stays large.'
  },
  {
    id:'vit',topic:2,heading:'What does doubling the image width cost?',
    text:'Cut a square image into patches 16 pixels on a side. Begin with a 32 by 32 image, double only its width, then double the height as well. Count how many patch positions can ask about how many others.',
    figure:{kind:'grid',label:'Patch comparisons per head',names:['32 × 32','64 × 32','64 × 64'],rows:['Patches','Scores'],
      frames:[[[4,null,null],[16,null,null]],[[4,8,null],[16,64,null]],[[4,8,16],[16,64,256]]],
      captions:['Four patches each compare with four patches. That gives sixteen scores.','Double the width and there are eight patches. Eight times eight gives sixty-four.','Double both sides and sixteen patches require 256 pair scores.'],
      note:'Counts omit the extra classification token and include each patch comparing with itself.'},
    after:'The largest image has four times the original area but sixteen times as many patch comparisons. Other operations, such as processing each patch independently, grow differently. This count isolates one expensive part of the model.'
  },
  {
    id:'yolo',topic:2,heading:'Can the less confident box win for one class?',
    text:'Compare two boxes in different cells. Box A has confidence 0.9 but its cell gives “dog” only 0.4. Box B has confidence 0.6 and its cell gives “dog” 0.8. The original detector multiplies these two signals to rank boxes for a class.',
    figure:{kind:'grid',label:'Scores for the dog class',names:['A','B'],rows:['Box','Dog','Product'],
      frames:[[[0.9,0.6],[null,null],[null,null]],[[0.9,0.6],[0.4,0.8],[null,null]],[[0.9,0.6],[0.4,0.8],[0.36,0.48]]],
      captions:['Box A leads on confidence alone.','The cell containing B gives twice as much support to the dog label.','The products reverse the order. B scores 0.48 and A scores 0.36.'],
      note:'Toy predictions for the original YOLO rule. Confidence includes expected box overlap.'},
    after:'A cutoff of 0.4 keeps B and removes A for this class. A could still have a high score for another class. The product combines evidence about the box and evidence about the label.'
  },
  {
    id:'latent',topic:3,heading:'How many locations does the denoiser visit?',
    text:'Take a 64 by 64 picture. A compressor can replace each side with a shorter row of locations. Reducing each side by a factor of four produces a grid 16 positions wide and 16 high. Compare that with a factor of eight.',
    figure:{kind:'bars',label:'Spatial locations per denoising pass',names:['Pixels','Factor 4','Factor 8'],frames:[[4096,0,0],[4096,256,0],[4096,256,64]],
      captions:['The original image has 64 × 64 = 4,096 positions.','At factor four, 16 × 16 leaves 256 positions.','At factor eight, 8 × 8 leaves 64 positions.'],
      note:'Rows appear one at a time. The example counts locations only. Each compressed location can contain many values.'},
    after:'Fewer locations can make repeated denoising cheaper. To see what was sacrificed, first compress and decode a picture without adding noise. If small lettering is already gone, a better denoiser alone cannot recover its exact wording from that code.'
  },
  {
    id:'diffusion',topic:1,heading:'Can two different pictures make the same noisy pixel?',
    text:'A noisy value is a mixture of a clean value and a random draw. Try a time where the clean multiplier is 0.8 and the noise multiplier is 0.6. Their squares add to one, just as the forward rule requires. Suppose you observe 0.6 in one color channel. Can you tell how much of it came from the picture?',
    figure:{kind:'grid',label:'Two ways to observe 0.6',names:['Case A','Case B'],rows:['Clean','Noise','Observed'],
      frames:[[[0,null],[1,null],[0.6,null]],[[0,0.75],[1,null],[0.6,null]],[[0,0.75],[1,0],[0.6,0.6]]],
      captions:['Case A starts at zero. Adding 0.6 times a noise draw of one produces 0.6.','Case B starts at 0.75. Multiplying it by 0.8 already gives 0.6.','With a noise draw of zero, B ends at exactly the same observation as A.'],
      note:'Hand-picked values for one channel at the same time step. The two cases illustrate ambiguity, without assuming equal probabilities.'},
    after:'The observed pixel alone cannot identify the exact noise. Neighboring pixels might suggest a bright patch of fur or a dark background. Training across many pictures teaches the model to use that context, together with the noise level, to estimate a useful correction.'
  }
]
