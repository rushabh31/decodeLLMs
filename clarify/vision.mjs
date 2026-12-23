export default [
  {
    id:'hog',at:'step-1',heading:'How wide is a 64-pixel window?',
    text:'Hold the detector’s window still and shrink the photograph behind it. On a half-size copy, every pixel spans two original pixels across. A 64-pixel window now takes in 128 pixels of the original scene. A nearby pedestrian who was too large may fit.\nThe stack of resized copies is an **image pyramid**. Try the quarter-size level. Divide 64 by 0.25 to get 256 original pixels. Apply the same conversion to the window’s position.',
    figure:{kind:'bars',label:'Width across scales',names:['Scan pixels','Photo pixels'],frames:[[64,64],[64,128],[64,256]],
      captions:['At full scale the working window and its original footprint both measure 64 pixels.','At half scale each working pixel covers two original pixels across, so the window spans 128.','At quarter scale the scan window is still 64 pixels and spans 256 original pixels.'],
      note:'The chart measures width. The same conversion applies to height and to the window’s position.'},
    after:'Bring the boxes back to the original photograph before comparing them. Two hits on different levels may describe the same walker, so the detector can suppress a duplicate.'
  },
  {
    id:'alexnet',at:'step-2',heading:'Which stride lands on pixel 3?',
    text:'Move a three-pixel filter across eleven pixels without padding. Its left edge can start at 0 through 8. A **stride** of one visits all nine starts. A stride of two visits 0, 2, 4, 6 and 8.\nSuppose a mark lines up perfectly at start 3. Increase the stride to three. Which of the two larger strides measures that exact alignment?',
    figure:{kind:'tiles',label:'Filter moves along the row',names:['Start sites','Hits start 3'],frames:[[9,1],[5,0],[3,1]],
      captions:['Stride one checks all nine available starts, including the exact start at three.','Stride two checks five starts. Three lies between the measured positions.','Stride three checks zero, three and six. One of those happens to match the mark exactly.'],
      note:'Invented one-dimensional example without padding. A hit is one exact alignment, not an object prediction.'},
    after:'Three lands on it and two skips it. Nearby windows may still see part of the mark. Increasing stride reduces the output size and work downstream, while the particular clues it skips depend on alignment.'
  },
  {
    id:'resnet',at:'step-1',heading:'Which two entries should you add?',
    text:'Picture a grid over the bicycle. Each position has a list of features called **channels**. Select the rim channel and mark the upper rim and the hub. The shortcut carries 5 at the rim and 1 at the hub.\nThe branch supplies changes of 2 and 3 at those same positions. Add across each row to get 7 and 4. Follow the spoke channel separately. Its change never enters the rim sum.',
    figure:{kind:'grid',label:'Values paired before the sum',names:['Copy','Change','Output'],rows:['Upper rim','Hub'],
      frames:[[[5,null,null],[1,null,null]],[[5,2,null],[1,3,null]],[[5,2,7],[1,3,4]]],
      captions:['Start with the copied values at two places in one invented feature channel.','The learned branch proposes a separate adjustment at each of those places.','Add the matching entries. The upper-rim value becomes seven and the hub value becomes four.'],
      note:'The table isolates one channel before the final activation. Blank cells have not been calculated yet.'},
    after:'Each sum needs a matching position and channel. If a branch changes the grid or channel count, the shortcut must match that shape. Watch for padding or a projection when the dimensions change.'
  },
  {
    id:'faster-rcnn',at:'step-2',heading:'Three boxes, each covering 144 pixels',
    text:'Place a 12 × 12 square over a point on the feature grid. Leave its center pinned. Now stretch it to 18 pixels across and squeeze it to 8 high. Both anchors have **area** 144 because width times height stays fixed.\nTheir **aspect ratios** differ. Dividing width by height gives 1 for the square and 2.25 for the wide box. Turn the latter upright to get 8 × 18. Which would you start with for a bicycle lying across the road?',
    figure:{kind:'bars',label:'Width and height at one area',names:['Width','Height'],frames:[[12,12],[18,8],[8,18]],
      captions:['The square reference is twelve pixels on both sides and has area 144.','The wider reference multiplies eighteen by eight for the same area.','Swapping the two lengths preserves area and stretches the reference vertically.'],
      note:'Toy dimensions chosen for easy products. The paper’s anchor ratios and scales use different exact values.'},
    after:'Area sets how much ground the anchor covers. The ratio sets how far it reaches in each direction. The proposal head can then shift and resize the box to fit the object.'
  },
  {
    id:'yolo',at:'step-1',heading:'Can two boxes in a cell prefer different classes?',
    text:'Mark the center of a bicycle and the center of a pedestrian. Start with both marks in the left cell. In the original YOLO, this cell predicts two rectangles with separate coordinates and confidence scores. Look for the class probabilities. There’s only one set for the cell.\nMove just one center across the grid line. Each cell now has its own class prediction. One can favor bicycle while the other favors person, even if the boxes overlap.',
    figure:{kind:'tiles',label:'Centers inside neighboring cells',names:['Left cell','Right cell'],frames:[[2,0],[1,1],[0,2]],
      captions:['Both centers occupy the left cell, sharing that cell’s class scores.','With one center per cell, the two sets of class scores can specialize separately.','Both centers move into the right cell and share its class scores instead.'],
      note:'The squares count assigned centers in a toy grid. They do not predict whether either object will be detected.'},
    after:'Move both centers into the right cell. They share its class scores again. Changing only the edges of a rectangle won’t fix that constraint. It arises at assignment time, before any overlapping predictions are suppressed.'
  },
  {
    id:'vit',at:'step-2',heading:'Can two patches have the same average and different features?',
    text:'Flatten the patch in row order. Start with 9 and 2 above 7 and 1. A toy projection subtracts right from left in each row, giving [7, 6]. Swap the top-right 2 with the bottom-left 7. What changes?\nThe mean is still 19 ÷ 4 = 4.75. The projection now sees [9 − 7, 2 − 1] = [2, 1]. Return to the original and swap just the right-hand entries.',
    figure:{kind:'grid',label:'Rearrange pixels inside one patch',names:['Left','Right','Difference'],rows:['Top','Bottom'],
      frames:[[[9,2,7],[7,1,6]],[[9,7,2],[2,1,1]],[[9,1,8],[7,2,5]]],
      captions:['The original patch produces row differences of seven and six.','Exchanging the diagonal values gives differences of two and one.','Exchanging the two original right-hand values gives differences of eight and five.'],
      note:'Only pixel placement changes. The toy linear projection and the total brightness stay fixed.'},
    after:'That last swap gives [8, 5]. Different weights on list positions can encode an arrangement within a patch. The next position embedding tells the model where the entire patch sits in the image.'
  },
  {
    id:'nerf',at:'step-3',heading:'Which depth can explain both photographs?',
    text:'Camera A sees a bright mark on a mug rim at column 80. Place a near point and a distant point along the ray through that pixel. Both fit the first photo.\nMove sideways to camera B. In this example the near point projects to column 30 and the distant point to 55. The second photo shows the mark at 30. Which point survives both views?',
    figure:{kind:'grid',label:'Same point from two cameras',names:['Photo A','Photo B'],rows:['Near','Far'],
      frames:[[[80,null],[80,null]],[[80,30],[80,null]],[[80,30],[80,55]]],
      captions:['A single camera puts both candidate points in the same image column.','The tested near point projects to column thirty in camera B, where the mark appears.','The far point projects farther right in camera B, so it fits A but misses the mark in B.'],
      note:'Numbers are invented image columns. Moving the camera changes where a fixed scene point projects.'},
    after:'The near point fits. NeRF has to explain both photos with one field. It learns from discrepancies in colors blended along rays, without a supplied list of corresponding marks or their depths.'
  },
  {
    id:'vae',at:'step-2',heading:'Does decoding the average give the average zero?',
    text:'Let a toy decoder draw a zero of width 1 + z² at address z. At the center, z = 2, the width is 5. Sample equally from 1 and 3. The address still averages 2, but the widths are 2 and 10, averaging 6.\nDouble the distance of both draws from the center. Predict the width at addresses 0 and 4.',
    figure:{kind:'bars',label:'Oval widths around one center',names:['At center','Lower draw','Upper draw'],frames:[[5,5,5],[5,2,10],[5,1,17]],
      captions:['Both draws begin at address two, so all three decoded widths equal five.','Addresses one and three yield widths two and ten, whose mean is six.','Addresses zero and four give widths one and seventeen, whose mean is nine.'],
      note:'Two symmetric toy draws make the decoder’s curvature visible. The VAE samples from a continuous cloud.'},
    after:'The widths become 1 and 17, averaging 9. Decoding the center still gives 5. A nonlinear decoder can turn a wider spread of addresses into a different average appearance, even with the center held still.'
  },
  {
    id:'gan',at:'step-1',heading:'Can the judge win without looking at the digit?',
    text:'Cover the center of every card. In this invented batch real cards have pale edges and generated cards have dark ones. Even a flawless imitation of a seven will lose if the discriminator learns to inspect the border.\nNow swap some borders between the decks. Keep the digit shapes fixed. Predict the verdict for a real seven with a dark edge.',
    figure:{kind:'shares',label:'Source among dark-edge cards',names:['Real','Generated'],frames:[[0,8],[2,6],[4,4]],
      captions:['All eight toy cards with dark edges come from the generator. The border is a perfect clue here.','Two real cards share the edge. Relying on that clue already misidentifies some real samples.','Both sources now supply four dark-edge cards. That edge gives no advantage in this group.'],
      note:'Invented counts isolate a shortcut. The experiment makes no claim that the original GAN learned a border rule.'},
    after:'The border rule calls it generated. Once both decks have the same mix of borders, this cue alone can’t separate their sources. The artist’s feedback depends on which differences the judge can exploit in training.'
  },
  {
    id:'diffusion',at:'paper-1',heading:'Why does a noise scale of 0.6 contribute 0.36?',
    text:'Pick one coordinate across many training pictures. Measure how far each value lies from the mean, square those distances and average them. That average is the **variance**. Scaling every distance by 0.6 multiplies each square by 0.6 × 0.6. The standard deviation, measured in the original units, shrinks by 0.6.\nGive the clean coordinate and an independent noise draw variance 1 each. Mix 0.8 times the signal with 0.6 times the noise. Now swap the two scales. Which part of the bar grows?',
    figure:{kind:'shares',label:'Signal and noise variance',names:['Signal','Noise'],frames:[[100,0],[64,36],[36,64]],
      captions:['With scale one for the clean signal and zero for noise, all the variance comes from the signal.','Scales 0.8 and 0.6 split the variance into sixty-four and thirty-six percent.','Scales 0.6 and 0.8 reverse that division while the total stays one.'],
      note:'The example assumes independently varying unit-variance signal and noise. For one fixed clean input, only the random noise supplies conditional variance.'},
    after:'The noise share rises from 0.36 to 0.64 while the total stays at 1. Independence lets us add the two variances. The forward schedule uses these squares to track the distribution even though the sampler multiplies each draw by the unsquared scale.'
  },
  {
    id:'latent',at:'step-2',heading:'Can more channels mean fewer numbers?',
    text:'Count locations first. A 16 × 16 picture has 256. With red, green and blue at each location, it holds 768 numbers. An encoder can replace pixel colors with learned features of nearby edges and colors.\nThe 8 × 8 grid has only 64 locations. Four channels at each use 256 numbers. Halve both sides again and double the channels. Which change wins?',
    figure:{kind:'grid',label:'Positions and entries in each grid',names:['Positions','Channels','Entries'],rows:['Pixels','Latent A','Latent B'],
      frames:[[[256,3,768],[null,null,null],[null,null,null]],[[256,3,768],[64,4,256],[null,null,null]],[[256,3,768],[64,4,256],[16,8,128]]],
      captions:['A sixteen-square RGB image stores three numbers at each of 256 positions.','The eight-square latent stores four numbers per position. It still has fewer entries in total.','The four-square latent uses eight features per position and stores 128 entries across the grid.'],
      note:'Invented sizes. Feature counts and the operations inside the denoiser both affect actual sampling cost.'},
    after:'The 4 × 4 grid stores 16 × 8 = 128 entries. Each location has more room for features, but there are fewer places for the denoiser to visit on each pass.'
  },
  {
    id:'clip',at:'step-2',heading:'Can a longer arrow change the winning caption?',
    text:'Compare a picture vector [3, 4] with boat [9, 0] and kite [0, 2]. A **dot product** adds the products of corresponding coordinates. Boat scores 27, kite just 8.\nNow account for length. The picture arrow has length 5. Boat has length 9 and kite 2. Divide each score by the product of the two lengths before choosing again.',
    figure:{kind:'grid',label:'Raw and length-adjusted scores',names:['Dot product','Length','Cosine'],rows:['Boat','Kite'],
      frames:[[[27,null,null],[8,null,null]],[[27,9,null],[8,2,null]],[[27,9,0.6],[8,2,0.8]]],
      captions:['The raw dot product favors boat, with twenty-seven versus eight.','The caption arrows have different lengths. Boat is nine units and kite is two.','Dividing by both lengths gives 27 ÷ 45 = 0.6 for boat and 8 ÷ 10 = 0.8 for kite.'],
      note:'The image arrow has length five throughout. The invented arrows illustrate the ranking change under normalization.'},
    after:'Kite wins this invented direction test, 8 ÷ 10 = 0.8 versus 27 ÷ 45 = 0.6. Stretching the boat arrow again changes its raw score but leaves its cosine unchanged. The encoders must learn directions that make the right pairs line up.'
  },
  {
    id:'flamingo',at:'step-2',heading:'Where did the bend disappear?',
    text:'At 0.3 seconds a hand bends a leaf and lets go. Freeze the video at 0, 1 and 2 seconds. The leaf looks straight every time. Which change would let the image encoder see what happened?\nFirst expand the space available to describe those three frames. Even a perfect description would show three straight leaves. Now restore the resampler’s 64 slots and add the frame from 0.3 seconds. The encoder finally sees the bend.',
    figure:{kind:'bars',label:'Sampled frames and token slots',names:['Sampled','Bend frames','Slots'],frames:[[3,0,64],[3,0,96],[4,1,64]],
      captions:['Three sampled frames miss the bend, even with the usual 64 slots available.','Ninety-six hypothetical slots still receive the same three frames and no view of the bend.','Adding a fourth frame makes one picture of the bend available with 64 slots.'],
      note:'The extra frame and 96-slot comparison are invented teaching cases. The paper uses 64 visual tokens per item.'},
    after:'Sampling determines what evidence enters the system. Compression can still discard a useful clue, and the language model can misread one that survives.'
  },
  {
    id:'llava',at:'step-2',heading:'Can the boxes prove that the bicycle touches glass?',
    text:'Give a text-only teacher three horizontal spans. The bicycle runs from 11 to 39, the storefront window from 37 to 67 and the door from 70 to 94. Columns increase to the right. Which object ends well before the door begins?\nThe bike is to the left of the door. The bike and window spans overlap by two units, from 37 to 39. Their heights and depths could still differ, and the boxes may include spare room around each object.',
    figure:{kind:'grid',label:'Horizontal clues from object boxes',names:['Left edge','Right edge'],rows:['Bicycle','Window','Door'],
      frames:[[[11,39],[null,null],[null,null]],[[11,39],[37,67],[null,null]],[[11,39],[37,67],[70,94]]],
      captions:['The bicycle’s horizontal box spans image columns eleven through thirty-nine.','The added window box overlaps it slightly in the horizontal direction.','With the door box present, compare its left edge with the right edges of the other boxes.'],
      note:'Invented image coordinates. A caption can supply relationships the box geometry alone cannot verify.'},
    after:'The teacher can ask a grounded question about left and right. Physical contact needs more evidence, perhaps a caption that describes the bicycle leaning against the window.'
  },
  {
    id:'gemini',at:'step-1',heading:'Where does the minus sign come from?',
    text:'The picture shows 3 newtons toward the left and 2 toward the right. With right defined as positive, the signed sum is −3 + 2 = −1 newton. Point to the part of the question that supplied the sign convention.\nKeep the arrows in place and change the text to “left is positive.” The sum becomes +3 − 2 = +1 newton. Which way does the net force point now?',
    figure:{kind:'trace',label:'Signs under the chosen convention',names:['Left force','Right force','Net'],
      frames:[[-3,null,null],[-3,2,-1],[3,-2,1]],
      captions:['With right positive, the left-pointing arrow supplies minus three newtons.','The second arrow supplies plus two. Their sum is minus one, so the net force points left.','Name left as positive instead. The net is plus one and still points in the same physical direction.'],
      note:'Invented forces on one axis. The final view changes the wording, not the pictured arrows.'},
    after:'Both answers describe one newton to the left. Changing just the written convention tests whether a model can revise the signs while keeping the physical direction grounded in the picture.'
  },
  {
    id:'colpali',at:'step-2',heading:'What did “Paris” add to the search?',
    text:'Start with “travel 2024.” On each page find the strongest patch match for each query token and add those two scores. A wins both comparisons, so it leads the search. Keep both page images and those four scores in place.\nAdd “Paris” to the query. B has a strong match and A has a weak one. Compare the gap in the new column with A’s earlier lead. Is it enough to reverse the order?',
    figure:{kind:'grid',label:'Best scores before ranking',names:['Travel','2024','Paris','Total'],rows:['Page A','Page B'],
      frames:[[[0.9,null,null,0.9],[0.8,null,null,0.8]],[[0.9,0.8,null,1.7],[0.8,0.7,null,1.5]],[[0.9,0.8,0.1,1.8],[0.8,0.7,0.9,2.4]]],
      captions:['With only travel active, Page A leads by a tenth.','Adding 2024 raises both scores and keeps Page A in front.','The stronger Paris match lets Page B overtake Page A for the newly specified query.'],
      note:'Invented best-patch similarities. The total is useful for comparing pages for the same query.'},
    after:'Compare pages within a search. The longer query adds a term to each total. Even if Paris lifts B to the top, inspect the table to make sure the travel figure actually belongs to Paris.'
  },
  {
    id:'pixtral',at:'step-1',heading:'What quadruples when the picture doubles?',
    text:'A 96 × 32 price chart fits six columns and two rows of 16-pixel square patches. Double both dimensions. The chart keeps its 3-to-1 shape, but the new 12 × 4 grid uses 48 positions in place of 12.\nNow squeeze the original into a 64-pixel square. Its 4 × 4 grid uses 16 positions and the letters stretch vertically relative to their width. Which grid gives the type the most pixels while preserving its proportions?',
    figure:{kind:'grid',label:'Image size and patch positions',names:['Width','Height','Patches'],rows:['Wide','Wide HD','Square'],
      frames:[[[96,32,12],[null,null,null],[null,null,null]],[[96,32,12],[192,64,48],[null,null,null]],[[96,32,12],[192,64,48],[64,64,16]]],
      captions:['The first wide chart gives a six-by-two grid with twelve patch positions.','Doubling both dimensions keeps the aspect ratio and increases the count to forty-eight.','A forced square resize gives sixteen positions and changes the aspect ratio.'],
      note:'Toy dimensions before any row or end markers. Actual preprocessing can also impose size limits.'},
    after:'The larger wide image does both, at the cost of more patches. Enlarging an already blurry copy still leaves the camera’s missing detail out of reach.'
  },
  {
    id:'molmo',at:'step-3',heading:'Did the camera find a second carton?',
    text:'The first crop starts 80 pixels from the left edge of the shelf photo. A carton sits 40 pixels inside that crop. Mark it on the full image at 80 + 40 = 120.\nThe overlapping crop starts at 100 and shows a carton 20 pixels from its own edge. Before counting, add the offset. Both marks land at 120. In this row the two observations describe one package.',
    figure:{kind:'grid',label:'From crop positions to picture positions',names:['Crop start','Local x','Photo x'],rows:['Crop A','Crop B'],
      frames:[[[80,40,null],[null,null,null]],[[80,40,120],[100,20,null]],[[80,40,120],[100,20,120]]],
      captions:['Crop A sees the carton forty pixels to the right of its own starting position.','Its picture position is 120. Crop B sees a carton twenty pixels from a different start.','Both sums give the same picture position. In this example the observations describe one object.'],
      note:'Only the horizontal dimension is shown. Molmo reports points relative to the full image in its answer.'},
    after:'Use a common coordinate system to inspect possible duplicates. Even slightly separated marks may land on different parts of the same carton.'
  },
  {
    id:'word2vec',at:'step-1',heading:'How many training pairs hide in “dogs chase dogs”?',
    text:'Set the context radius to one and place “chase” in the middle. Look left to get one training pair with “dogs.” Look right to get another. The spelling repeats, but the two target positions each supply an exercise.\nMove to “cats chase mice.” Keep the same center row and tally its two new neighbors.',
    figure:{kind:'tiles',label:'Exercises for the center word chase',names:['Dogs','Cats','Mice'],frames:[[1,0,0],[2,0,0],[2,1,1]],
      captions:['The first dogs position supplies one context example for chase.','The other dogs position is another observation and uses the same spelling as its target.','The second sentence adds one cats observation and one mice observation.'],
      note:'Toy sentences with radius one. The diagram tallies exercises for a reader and does not imply that skip-gram stores this table.'},
    after:'Across the two sentences, “dogs” appears twice, “cats” once and “mice” once. All four examples update a shared representation of “chase.” A frequent target has more chances to influence it, while the other contexts keep supplying alternatives.'
  },
  {
    id:'glove',at:'step-3',heading:'Can one adjustment fix both counts?',
    text:'Start with ice [1, 0.5], solid [0.5, 1] and water [1, 1]. Set both offsets to zero. Multiplying matching coordinates and adding predicts 1 for solid and 1.5 for water. Give each pair the same target, log 4 ≈ 1.39.\nMove ice’s second coordinate to 0.7 and then 0.9. Both context vectors end in 1. That makes every 0.2 step raise both predictions by 0.2.',
    figure:{kind:'bars',label:'Two scores sharing the ice vector',names:['Solid score','Water score','Target'],frames:[[1,1.5,1.39],[1.2,1.7,1.39],[1.4,1.9,1.39]],
      captions:['Solid starts below its target. Water is already a little above the same target.','Increasing the shared coordinate moves solid closer while taking water farther away.','Solid is now about on target, and water has the larger miss.'],
      note:'Invented counts and coordinates. Real training can also change context vectors and offsets.'},
    after:'Solid reaches 1.4, almost on target. Water reaches 1.9, farther away. A shared row couples these errors. GloVe balances them with a weighting rule that gives more influence to well-supported counts.'
  },
  {
    id:'elmo',at:'step-2',heading:'How much of “shortstop” reaches “play”?',
    text:'A recurrent reader passes a list of numbers, its **state**, to the next word. Start one entry at 8 for “shortstop.” In this toy rule each new word keeps half that clue and adds nothing else.\nAdvance through “ended with a play.” At “ended” the clue is 4. At “with” it’s 2. How many more halvings are left?',
    figure:{kind:'trace',label:'A clue in the forward state',names:['Shortstop','Ended','With','A','Play'],
      frames:[[8,null,null,null,null],[8,4,2,null,null],[8,4,2,1,0.5]],
      captions:['The first word puts an eight in one invented state coordinate.','The next two words each keep half of what arrived, leaving two after with.','Two more updates leave a half at play. The distant clue remains, but is weaker.'],
      note:'One toy coordinate with a constant retention rule. ELMo learns gates that vary with the word and the current state.'},
    after:'The clue reaches 1 at “a” and 0.5 at “play.” A learned state can hold a useful clue longer or discard it sooner. The backward reader carries clues from the other side of “play” by following the sentence in reverse.'
  },
  {
    id:'attention',at:'step-3',heading:'Can two words disagree about a match?',
    text:'Read across the “make” row to the “difficult” column. In this separate two-word example the query is [2, 0] and the key is [1, 1]. Pair the entries, multiply, then add. This **dot product** is 2 × 1 + 0 × 1 = 2, before scaling.\nNow cross the diagonal of the table. The row supplies the query, so we need the query of “difficult” [0, 2] and the key of “make” [0.5, 0]. Try predicting the lower-left cell before revealing it.',
    figure:{kind:'grid',label:'Direction of the raw word score',names:['Make','Difficult'],rows:['Make','Difficult'],
      frames:[[[1,null],[null,null]],[[1,2],[null,null]],[[1,2],[0,2]]],
      captions:['The query from make scores its own key at one.','The same query scores the key from difficult at two.','The reverse match has score zero even though the outward match had score two.'],
      note:'Rows supply queries and columns supply keys. These invented scores show direction only. The next example uses a different key to explain scaling.'},
    after:'Both products vanish. The reverse score is 0. Multiplication itself works in either order, but changing the row changed both vectors. That’s why a strong match in one direction can have a weak partner in the other.'
  },
  {
    id:'illustrated',at:'step-1',heading:'What changed after “Rosa”?',
    text:'Encode “Rosa missed her train” once. Leave the English representations in place and watch the other input to the decoder. At first the Spanish side holds just a start marker. What will the decoder know on its second turn?\nChoosing “Rosa” adds a name to the Spanish prefix. Now “perdió” can rise. With “Rosa perdió” in place, a word such as “su” can introduce the object. Compare the next-word guesses after each addition.',
    figure:{kind:'grid',label:'Next-word guesses as Spanish grows',names:['Rosa','Perdió','Su','Other'],rows:['Start','Rosa','Two words'],
      frames:[[[80,5,5,10],[null,null,null,null],[null,null,null,null]],[[80,5,5,10],[3,84,4,9],[null,null,null,null]],[[80,5,5,10],[3,84,4,9],[2,6,78,14]]],
      captions:['With only the start marker on the Spanish side, Rosa is the leading invented guess.','After Rosa is part of the prefix, perdió receives the largest next-word share.','After Rosa perdió, the same English supports su as the leading next word.'],
      note:'Invented percentages. Each completed row sums to 100 and represents a separate next-token prediction.'},
    after:'The source gives the meaning to convey. The growing prefix records how much the decoder has written. The two languages can express the same idea in different numbers of words.'
  },
]
