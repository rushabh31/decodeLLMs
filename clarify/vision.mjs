export default [
  {
    id:'hog',at:'step-1',heading:'How can one window cover people of different sizes?',
    text:'The classifier expects a window of fixed width and height. A person close to the camera can be much larger than that window in the original photograph. The detector makes a smaller copy of the image and scans its usual window again. This collection of copies is often called an **image pyramid**.\nSuppose the window is 64 pixels wide. On the original image it covers 64 original pixels. If the whole image is reduced to half size, each pixel in the working copy covers two original pixels across. The same window now spans 128 original pixels. Predict the original span if each side of the working image is one quarter of its starting size.',
    figure:{kind:'bars',label:'Width across scales',names:['Scan pixels','Photo pixels'],frames:[[64,64],[64,128],[64,256]],
      captions:['At full scale the working window and its original footprint both measure 64 pixels.','At half scale each working pixel covers two original pixels across, so the window spans 128.','At quarter scale the scan window is still 64 pixels and spans 256 original pixels.'],
      note:'The chart measures width. The same conversion applies to height and to the window’s position.'},
    after:'Before drawing a detection on the original image, convert its window coordinates back to the original scale. Boxes from separate pyramid levels can then overlap one pedestrian and be compared for suppression.'
  },
  {
    id:'alexnet',at:'step-2',heading:'What changes when the filter skips positions?',
    text:'The **stride** tells us how far the filter moves between measurements. Imagine a row of eleven pixels and a filter that is three pixels wide. Its left edge can sit at positions zero through eight without hanging outside. Taking steps of one gives nine measured responses. Taking steps of two visits positions zero, two, four, six, and eight.\nSuppose a mark matches the filter exactly when its left edge starts at position three. Look at the number of measured positions and consider which settings measure the exact alignment. A skipped alignment can still affect a nearby patch, but that patch includes a different combination of pixels.',
    figure:{kind:'tiles',label:'Filter moves along the row',names:['Start sites','Hits start 3'],frames:[[9,1],[5,0],[3,1]],
      captions:['Stride one checks all nine available starts, including the exact start at three.','Stride two checks five starts. Three lies between the measured positions.','Stride three checks zero, three and six. One of those happens to match the mark exactly.'],
      note:'Invented one-dimensional example without padding. A hit is one exact alignment, not an object prediction.'},
    after:'A larger stride gives a smaller output map and less work downstream. Whether it misses a particular clue depends on where the clue lands, so a stride of three can sample an alignment that a stride of two happens to skip.'
  },
  {
    id:'resnet',at:'step-1',heading:'Which numbers actually meet at the shortcut?',
    text:'A feature map can hold one value per place for a rim detector and another value per place for a spoke detector. These separate maps are called **channels**. Copying and refining the image features preserves both the grid of places and the list of channels the block is working with.\nFocus on two positions and one channel. At the upper rim the shortcut carries 5 and the branch supplies a change of 2. At the hub the shortcut carries 1 and the branch supplies 3. Add within each row. The block also performs separate additions for the other channels, so the spoke change at a location is never mixed into the rim score by this sum itself.',
    figure:{kind:'grid',label:'Values paired before the sum',names:['Copy','Change','Output'],rows:['Upper rim','Hub'],
      frames:[[[5,null,null],[1,null,null]],[[5,2,null],[1,3,null]],[[5,2,7],[1,3,4]]],
      captions:['Start with the copied values at two places in one invented feature channel.','The learned branch proposes a separate adjustment at each of those places.','Add the matching entries. The upper-rim value becomes seven and the hub value becomes four.'],
      note:'The table isolates one channel before the final activation. Blank cells have not been calculated yet.'},
    after:'If one branch changes the grid size or channel count, the other branch needs a compatible shape before these pairings make sense. Padding or projection supplies that matching layout later in the guide.'
  },
  {
    id:'faster-rcnn',at:'step-2',heading:'Can two anchor shapes cover the same area?',
    text:'Size and shape are different choices. An anchor’s **area** is its width multiplied by its height. Its **aspect ratio** is width divided by height. Keeping the area fixed can therefore still give a square, a wide rectangle, or a tall one. Each begins at the same point of the feature grid.\nStart with an invented reference 12 pixels wide and 12 pixels high. Increase the width to 18 and reduce the height to 8. The new reference still covers 144 square pixels, though it now spreads farther to both sides of the center. Swap those two lengths for a tall reference and decide which template better covers a bicycle lying across the street.',
    figure:{kind:'bars',label:'Width and height at one area',names:['Width','Height'],frames:[[12,12],[18,8],[8,18]],
      captions:['The square reference is twelve pixels on both sides and has area 144.','The wider reference multiplies eighteen by eight for the same area.','Swapping the two lengths preserves area and stretches the reference vertically.'],
      note:'Toy dimensions chosen for easy products. The paper’s anchor ratios and scales use different exact values.'},
    after:'Changing the area chooses how large a footprint to start with. Changing the ratio changes the direction in which that footprint reaches. The proposal head can predict finer changes to either afterward.'
  },
  {
    id:'yolo',at:'step-1',heading:'What if two objects land in the same cell?',
    text:'Original YOLO assigns an object to the cell containing its center. In a street scene, a parked bicycle and a person walking beside it can overlap in the image while having different centers. If their centers fall in separate cells, each cell gets its own class prediction.\nNow move the person beside the bike so both centers land in the left cell. That cell has two box slots, but they share one set of class probabilities. The slots can have different confidence and geometry. They cannot give one rectangle its own bicycle preference and the other an independent person preference. Place the two centers in separate cells again and compare how many independent class predictions are available for them.',
    figure:{kind:'tiles',label:'Centers inside neighboring cells',names:['Left cell','Right cell'],frames:[[2,0],[1,1],[0,2]],
      captions:['Both centers occupy the left cell, sharing that cell’s class scores.','With one center per cell, the two sets of class scores can specialize separately.','Both centers move into the right cell and share its class scores instead.'],
      note:'The squares count assigned centers in a toy grid. They do not predict whether either object will be detected.'},
    after:'Changing the overlap between the candidate rectangles alone leaves the center assignments unchanged. The difficulty here comes from which cell owns the objects, before suppression compares any boxes.'
  },
  {
    id:'vit',at:'step-2',heading:'Do identical brightness values always make the same patch?',
    text:'Flattening a patch keeps a fixed reading order. The projection applies a different weight to each position in that list. In the toy projection above, the first output is top-left brightness minus top-right brightness. The second output makes the same comparison across the bottom row.\nBegin with the patch containing 9 and 2 in its top row and 7 and 1 below. Exchange the top-right 2 with the bottom-left 7. All four brightness values are still present, so their average stays at 4.75. Predict how the two contrast features change now that the positions within each row differ. Then try exchanging just the right-hand pixels from the original patch.',
    figure:{kind:'grid',label:'Rearrange pixels inside one patch',names:['Left','Right','Difference'],rows:['Top','Bottom'],
      frames:[[[9,2,7],[7,1,6]],[[9,7,2],[2,1,1]],[[9,1,8],[7,2,5]]],
      captions:['The original patch produces row differences of seven and six.','Exchanging the diagonal values gives differences of two and one.','Exchanging the two original right-hand values gives differences of eight and five.'],
      note:'Only pixel placement changes. The toy linear projection and the total brightness stay fixed.'},
    after:'Patch projection can preserve evidence about the arrangement inside one patch. The position embedding in the next step supplies a different clue, the location of that whole patch in the larger image.'
  },
  {
    id:'nerf',at:'step-3',heading:'How can a second camera constrain depth?',
    text:'One photo determines a ray from the camera through a pixel, and several different 3D points can sit on that line. Think of a mark on the mug rim. A nearby point and a distant point can both land on column 80 in camera A, so that photograph alone cannot choose their depth.\nCamera B watches from the side. In this invented projection the nearby point moves to column 30 for B, while the far point moves to column 55. Suppose the mark actually appears near column 30 in B. Predict which arrangement can put bright color in the observed pixels of both photos while using one shared place in the field.',
    figure:{kind:'grid',label:'Same point from two cameras',names:['Photo A','Photo B'],rows:['Near','Far'],
      frames:[[[80,null],[80,null]],[[80,30],[80,null]],[[80,30],[80,55]]],
      captions:['A single camera puts both candidate points in the same image column.','The tested near point projects to column thirty in camera B, where the mark appears.','The far point projects farther right in camera B, so it fits A but misses the mark in B.'],
      note:'Numbers are invented image columns. Moving the camera changes where a fixed scene point projects.'},
    after:'NeRF fits colors after blending along rays, rather than being given a list of matched marks and depths. One learned field must explain many views, so a depth that looks convincing in one photo can still produce a rendering error in another.'
  },
  {
    id:'vae',at:'step-2',heading:'Why can the center hide what nearby draws do?',
    text:'The encoder’s center is a coordinate in the latent map, while the decoder turns a coordinate into a visible drawing. A small change in position need not cause the same-sized change in the drawing everywhere. Imagine a toy decoder that makes a zero of width 1 + z² from an address z. At the center z = 2, the width is five.\nNow keep that center fixed and compare two equally likely illustrative draws, one a step below and one a step above. Their addresses are 1 and 3, so the widths are two and ten. Predict what happens to the average width when the two draws are moved twice as far from the center.',
    figure:{kind:'bars',label:'Oval widths around one center',names:['At center','Lower draw','Upper draw'],frames:[[5,5,5],[5,2,10],[5,1,17]],
      captions:['Both draws begin at address two, so all three decoded widths equal five.','Addresses one and three yield widths two and ten, whose mean is six.','Addresses zero and four give widths one and seventeen, whose mean is nine.'],
      note:'Two symmetric toy draws make the decoder’s curvature visible. The VAE samples from a continuous cloud.'},
    after:'Decoding the center still gives width five in every case. A nonlinear decoder can make the average appearance of sampled digits differ from what you see at the average address. Inspecting only the center can hide what changing the spread does.'
  },
  {
    id:'gan',at:'step-1',heading:'How can the reader win for the wrong reason?',
    text:'The discriminator is trained to tell which source produced a card. It will use any pattern that reliably predicts that label. Suppose an invented training batch contains real cards photographed on pale paper, while the generator draws on a dark border. Even a very convincing generated seven can now be easy to spot.\nCheck what a border-only rule learns. It predicts “generated” for a dark edge regardless of the digit. Now give some handwritten cards the same dark edge and some generated cards pale edges. Both decks contain a mixture. Predict what happens to the accuracy of that rule as the edge becomes equally likely for either source.',
    figure:{kind:'shares',label:'Source among dark-edge cards',names:['Real','Generated'],frames:[[0,8],[2,6],[4,4]],
      captions:['All eight toy cards with dark edges come from the generator. The border is a perfect clue here.','Two real cards share the edge. Relying on that clue already misidentifies some real samples.','Both sources now supply four dark-edge cards. That edge gives no advantage in this group.'],
      note:'Invented counts isolate a shortcut. The experiment makes no claim that the original GAN learned a border rule.'},
    after:'When a spurious cue stops separating the decks, the discriminator has a reason to use another clue. Its learned feedback depends on the differences actually present in its real and generated training examples.'
  },
  {
    id:'diffusion',at:'paper-1',heading:'Why does a noise coefficient get squared?',
    text:'In the forward step, a noisy coordinate combines a scaled signal and a scaled random draw. The standard deviation measures a typical distance from the center. Multiplying a variable by 0.6 makes that distance 0.6 as big. Its **variance**, the average squared distance, instead becomes 0.6² as big.\nImagine the clean training coordinates have variance one across the dataset and the independent noise also has variance one. Mix the signal at scale 0.8 and noise at scale 0.6. The two contributions to total variance are 0.64 and 0.36, so together they still sum to one. Now exchange the two scales and predict which source supplies more of that variance.',
    figure:{kind:'shares',label:'Signal and noise variance',names:['Signal','Noise'],frames:[[100,0],[64,36],[36,64]],
      captions:['With scale one for the clean signal and zero for noise, all the variance comes from the signal.','Scales 0.8 and 0.6 split the variance into sixty-four and thirty-six percent.','Scales 0.6 and 0.8 reverse that division while the total stays one.'],
      note:'The example assumes independently varying unit-variance signal and noise. For one fixed clean input, only the random noise supplies conditional variance.'},
    after:'The forward schedule keeps track of these squared coefficients so it knows the distribution at each time. A coefficient of 0.6 scales the noise draw itself, while 0.36 describes how much variance that scaled draw contributes.'
  },
  {
    id:'latent',at:'step-2',heading:'What gets smaller when a latent cell has more features?',
    text:'An image stores a red, green, and blue value at each position. These three lists of values are its channels. A latent grid can store a different number of channels per position. The encoder might use several features at one location to describe clues about nearby edges and colors.\nStart with a toy 16 by 16 image. Its 256 positions with three channels contain 768 numbers. A compact 8 by 8 grid contains 64 positions. Even if it stores four features at each, there are only 256 numbers. Try another reduction to a 4 by 4 grid with eight features per position and work out whether the number of stored entries still falls.',
    figure:{kind:'grid',label:'Positions and entries in each grid',names:['Positions','Channels','Entries'],rows:['Pixels','Latent A','Latent B'],
      frames:[[[256,3,768],[null,null,null],[null,null,null]],[[256,3,768],[64,4,256],[null,null,null]],[[256,3,768],[64,4,256],[16,8,128]]],
      captions:['A sixteen-square RGB image stores three numbers at each of 256 positions.','The eight-square latent stores four numbers per position. It still has fewer entries in total.','The four-square latent uses eight features per position and stores 128 entries across the grid.'],
      note:'Invented sizes. Feature counts and the operations inside the denoiser both affect actual sampling cost.'},
    after:'The number of positions controls the spatial layout on which the model repeats its corrections. The number of channels controls how many feature values each of those positions can hold. Reducing the first can more than offset increasing the second.'
  },
  {
    id:'clip',at:'step-2',heading:'Can the longer arrow win for the wrong reason?',
    text:'A raw **dot product** multiplies matching coordinates and adds the results. It grows when one arrow gets longer, even if it still points in the same direction. In a toy sailboat example, the image arrow is [3, 4], the boat caption arrow is [9, 0], and the kite arrow is [0, 2]. The raw dot products are 27 for boat and 8 for kite.\nFor angular similarity, also divide by the lengths of both arrows. The image length is five, and the caption lengths are nine and two. Before revealing the last column, predict which caption is closer in direction. The large raw boat score includes a big contribution from the boat arrow’s length.',
    figure:{kind:'grid',label:'Raw and length-adjusted scores',names:['Dot product','Length','Cosine'],rows:['Boat','Kite'],
      frames:[[[27,null,null],[8,null,null]],[[27,9,null],[8,2,null]],[[27,9,0.6],[8,2,0.8]]],
      captions:['The raw dot product favors boat, with twenty-seven versus eight.','The caption arrows have different lengths. Boat is nine units and kite is two.','Dividing by both lengths gives 27 ÷ 45 = 0.6 for boat and 8 ÷ 10 = 0.8 for kite.'],
      note:'The image arrow has length five throughout. The invented arrows illustrate the ranking change under normalization.'},
    after:'Scaling the boat arrow without turning it would change its raw dot product again and leave its cosine fixed. Length normalization makes the comparison depend on the alignment learned by the two encoders.'
  },
  {
    id:'flamingo',at:'step-2',heading:'Can more visual tokens recover a missing instant?',
    text:'Flamingo samples a video into still frames before it compresses their features into visual tokens. Picture a hand briefly bending a leaf at 0.3 seconds. If the sampled pictures come from times zero, one, and two seconds, all three may show an unbent leaf. The encoder receives no image of the brief bend.\nCompare two hypothetical changes. One gives the resampler more output slots while keeping the same three pictures. The other includes the extra frame at 0.3 seconds while keeping the usual 64 output slots. Predict which change makes the bend visible to the image encoder, and which merely allows more space to describe the pictures it already received.',
    figure:{kind:'bars',label:'Sampled frames and token slots',names:['Sampled','Bend frames','Slots'],frames:[[3,0,64],[3,0,96],[4,1,64]],
      captions:['Three sampled frames miss the bend, even with the usual 64 slots available.','Ninety-six hypothetical slots still receive the same three frames and no view of the bend.','Adding a fourth frame makes one picture of the bend available with 64 slots.'],
      note:'The extra frame and 96-slot comparison are invented teaching cases. The paper uses 64 visual tokens per item.'},
    after:'A sampled frame must capture evidence before the resampler can preserve it. Adding a useful frame does not guarantee a correct answer, but changing the compression budget alone cannot recover an unseen event.'
  },
  {
    id:'llava',at:'step-2',heading:'What can the teacher infer from rectangles alone?',
    text:'Imagine that the text model receives only the object names and the left and right edges of their boxes. The bicycle spans image columns 11 to 39, the storefront window spans 37 to 67, and the door spans 70 to 94. These numbers describe a two-dimensional image, with columns increasing from left to right.\nThe bicycle’s box ends before the door begins, which supports a question about which object is left of the door. The bike and window overlap by two columns. Predict what that overlap tells the teacher. It shows that their horizontal ranges meet. The actual bike and glass could still be separated in height or depth, or just framed by generous boxes.',
    figure:{kind:'grid',label:'Horizontal clues from object boxes',names:['Left edge','Right edge'],rows:['Bicycle','Window','Door'],
      frames:[[[11,39],[null,null],[null,null]],[[11,39],[37,67],[null,null]],[[11,39],[37,67],[70,94]]],
      captions:['The bicycle’s horizontal box spans image columns eleven through thirty-nine.','The added window box overlaps it slightly in the horizontal direction.','With the door box present, compare its left edge with the right edges of the other boxes.'],
      note:'Invented image coordinates. A caption can supply relationships the box geometry alone cannot verify.'},
    after:'A reliable generated question can ask about the visible ordering. A claim that the bike physically touches the window needs more evidence, such as an original caption describing contact.'
  },
  {
    id:'gemini',at:'step-1',heading:'Which part of the prompt makes a force negative?',
    text:'The arrow in a picture supplies a direction and its label can give a magnitude. The sign comes from a convention stated in the written question. Suppose the drawing shows a 3-newton arrow to the left and a 2-newton arrow to the right. If the worksheet says right is positive, the two numbers used in the sum are −3 and +2.\nNow keep the drawing fixed and replace just that line with “left is positive.” Predict both signed numbers and the sum under the new convention. The cart still has the same forces acting on it. Reading the alternative text is needed to decide which sign should appear in the answer.',
    figure:{kind:'trace',label:'Signs under the chosen convention',names:['Left force','Right force','Net'],
      frames:[[-3,null,null],[-3,2,-1],[3,-2,1]],
      captions:['With right positive, the left-pointing arrow supplies minus three newtons.','The second arrow supplies plus two. Their sum is minus one, so the net force points left.','Name left as positive instead. The net is plus one and still points in the same physical direction.'],
      note:'Invented forces on one axis. The final view changes the wording, not the pictured arrows.'},
    after:'This is a way to test whether a model used both inputs. A grounded answer changes its numerical signs when the convention changes and preserves the physical direction described by the unchanged picture.'
  },
  {
    id:'colpali',at:'step-2',heading:'How can one extra query word reorder the pages?',
    text:'The page pictures can stay fixed while the search changes. Give each query token one contribution, the largest similarity it finds anywhere on a page. In this toy comparison Page A has a better match to “travel” and also to “2024.” Add the two maximum scores for each page and A should appear first.\nNow search for “travel 2024 Paris.” Page B has a patch matching Paris strongly, while Page A has only a weak match for that word. Predict whether A still leads when you include a third column in the sum. All the original best scores are held fixed so you can see the separate effect of the added clue.',
    figure:{kind:'grid',label:'Best scores before ranking',names:['Travel','2024','Paris','Total'],rows:['Page A','Page B'],
      frames:[[[0.9,null,null,0.9],[0.8,null,null,0.8]],[[0.9,0.8,null,1.7],[0.8,0.7,null,1.5]],[[0.9,0.8,0.1,1.8],[0.8,0.7,0.9,2.4]]],
      captions:['With only travel active, Page A leads by a tenth.','Adding 2024 raises both scores and keeps Page A in front.','The stronger Paris match lets Page B overtake Page A for the newly specified query.'],
      note:'Invented best-patch similarities. The total is useful for comparing pages for the same query.'},
    after:'Adding a token can change what the search asks for and how many scores are added. Interpret the page order within each search. A high Paris match still does not prove the table’s travel figure refers to Paris.'
  },
  {
    id:'pixtral',at:'step-1',heading:'How do shape and pixel detail affect the patch count?',
    text:'Shape and resolution can change independently. Imagine a wide price chart that measures 96 pixels across and 32 down. Using square patches 16 pixels on a side gives six columns and two rows. Double the picture’s resolution along both axes and it keeps the same three-to-one shape. There are now twelve columns and four rows, so it uses four times as many patch positions.\nCompare that with squeezing the first picture into a 64-pixel square instead. This produces a four-by-four patch grid and makes the original letters taller relative to their width. Predict which of the three grids preserves the original proportions while giving the text the most pixels.',
    figure:{kind:'grid',label:'Image size and patch positions',names:['Width','Height','Patches'],rows:['Wide','Wide HD','Square'],
      frames:[[[96,32,12],[null,null,null],[null,null,null]],[[96,32,12],[192,64,48],[null,null,null]],[[96,32,12],[192,64,48],[64,64,16]]],
      captions:['The first wide chart gives a six-by-two grid with twelve patch positions.','Doubling both dimensions keeps the aspect ratio and increases the count to forty-eight.','A forced square resize gives sixteen positions and changes the aspect ratio.'],
      note:'Toy dimensions before any row or end markers. Actual preprocessing can also impose size limits.'},
    after:'Letting the grid keep a wide shape avoids a forced change of proportions. The larger wide image costs more patch positions. If it is only an upsampled copy, those extra positions do not magically recover text detail missed by the original camera.'
  },
  {
    id:'molmo',at:'step-3',heading:'Can two crops point to the same carton?',
    text:'A coordinate within a crop might use the crop’s left edge as zero. A displayed point on the whole shelf uses the picture’s left edge instead. Suppose the first crop starts 80 pixels from the left of the whole photo. A carton 40 pixels from that crop’s left edge appears at position 120 on the full picture.\nAn overlapping crop starts at position 100. The same carton is now only 20 pixels from its crop edge. Add the offset for each and predict how many separate objects the two local observations establish. In this invented row there is one carton at the resulting full-image point.',
    figure:{kind:'grid',label:'From crop positions to picture positions',names:['Crop start','Local x','Photo x'],rows:['Crop A','Crop B'],
      frames:[[[80,40,null],[null,null,null]],[[80,40,120],[100,20,null]],[[80,40,120],[100,20,120]]],
      captions:['Crop A sees the carton forty pixels to the right of its own starting position.','Its picture position is 120. Crop B sees a carton twenty pixels from a different start.','Both sums give the same picture position. In this example the observations describe one object.'],
      note:'Only the horizontal dimension is shown. Molmo reports points relative to the full image in its answer.'},
    after:'The toy conversion explains why overlapping crop observations cannot be counted independently. Use the full-photo placement of the final marks to check for repeated objects, including when two marks are slightly apart on the same package.'
  },
  {
    id:'word2vec',at:'step-1',heading:'When does the same neighbor count twice?',
    text:'A context window gives the model exercises from word positions. The same written word can occupy two positions and therefore supply two exercises. Imagine a tiny sentence, “dogs chase dogs.” With “chase” as the center and a radius of one, the first “dogs” is the observed answer from the left. The second “dogs” supplies another exercise from the right.\nNow read “cats chase mice” the same way. The model sees two new positions and receives a different target from each. Predict how many times each neighbor has been supplied for “chase” across the two sentences. The center word has the same input row whenever it appears, so all these examples shape a shared representation.',
    figure:{kind:'tiles',label:'Exercises for the center word chase',names:['Dogs','Cats','Mice'],frames:[[1,0,0],[2,0,0],[2,1,1]],
      captions:['The first dogs position supplies one context example for chase.','The other dogs position is another observation and uses the same spelling as its target.','The second sentence adds one cats observation and one mice observation.'],
      note:'Toy sentences with radius one. The diagram tallies exercises for a reader and does not imply that skip-gram stores this table.'},
    after:'A repeated target can influence training more often. That does not force “chase” to predict only that word, because other occurrences supply different answers and the model has to account for them too.'
  },
  {
    id:'glove',at:'step-3',heading:'Can improving one count prediction hurt another?',
    text:'The target vector for “ice” is shared by every ice row comparison, so a coordinate change has consequences outside one cell. Take the toy vector [1, 0.5]. Use [0.5, 1] for “solid” and [1, 1] for “water,” with both offsets set to zero. The raw predictions are 1 for solid and 1.5 for water. Suppose both cells have the same teaching target, log 4, approximately 1.39.\nRaise the second ice coordinate to 0.7 and then 0.9. Both context vectors have a second coordinate of one, so each prediction rises by the same amount. Before moving the control, decide which error becomes smaller and which becomes larger.',
    figure:{kind:'bars',label:'Two scores sharing the ice vector',names:['Solid score','Water score','Target'],frames:[[1,1.5,1.39],[1.2,1.7,1.39],[1.4,1.9,1.39]],
      captions:['Solid starts below its target. Water is already a little above the same target.','Increasing the shared coordinate moves solid closer while taking water farther away.','Solid is now about on target, and water has the larger miss.'],
      note:'Invented counts and coordinates. Real training can also change context vectors and offsets.'},
    after:'One shared coordinate cannot behave like a separate dial for every pair. The training objective balances errors across many rows and columns, giving repeated observations a stronger voice through the weighting rule introduced next.'
  },
  {
    id:'elmo',at:'step-2',heading:'How can a clue survive several intervening words?',
    text:'A recurrent model passes a learned state from one position to the next. The state is a list of numbers carrying evidence from the text it has already read. Thus “shortstop” can influence the forward description at “play” even when “ended with a” appears between them. The current step receives the previous state along with the current word.\nFor a toy calculation, give one coordinate a baseball clue of 8 at “shortstop.” At each following word let that coordinate keep half its old value, and suppose none of those words contributes new evidence to it. Follow the clue through the middle words and predict its strength at “play” after four updates.',
    figure:{kind:'trace',label:'A clue in the forward state',names:['Shortstop','Ended','With','A','Play'],
      frames:[[8,null,null,null,null],[8,4,2,null,null],[8,4,2,1,0.5]],
      captions:['The first word puts an eight in one invented state coordinate.','The next two words each keep half of what arrived, leaving two after with.','Two more updates leave a half at play. The distant clue remains, but is weaker.'],
      note:'One toy coordinate with a constant retention rule. ELMo learns gates that vary with the word and the current state.'},
    after:'A real state can retain an important clue much longer or abandon it quickly. The backward state obtains the clues on the other side by carrying information along the same sentence in reverse.'
  },
  {
    id:'attention',at:'step-3',heading:'If one word looks at another, must it look back?',
    text:'The arcs have a direction. The row for “make” can borrow information from “difficult,” while the row for “difficult” computes a separate mixture. Every position produces a **query** that asks about other positions and a **key** that offers something to match. Comparing a query from A with a key from B is a different operation from comparing the query from B with the key from A.\nFor this direction test, use two numbers per list. Give “make” the query [2, 0] and “difficult” the key [1, 1]. Pair up the first numbers, then the second numbers. Multiply each pair and add the products. This gives 2 × 1 + 0 × 1 = 2. The sum is called a **dot product**.\nNow switch direction. Use the “difficult” query [0, 2] and the “make” key [0.5, 0]. What does 0 × 0.5 + 2 × 0 give you?',
    figure:{kind:'grid',label:'Direction of the raw word score',names:['Make','Difficult'],rows:['Make','Difficult'],
      frames:[[[1,null],[null,null]],[[1,2],[null,null]],[[1,2],[0,2]]],
      captions:['The query from make scores its own key at one.','The same query scores the key from difficult at two.','The reverse match has score zero even though the outward match had score two.'],
      note:'Rows supply queries and columns supply keys. These invented scores show direction only. The next example uses a different key to explain scaling.'},
    after:'Both products are zero in the reverse direction. Compare the top-right and bottom-left cells. Looking from “make” toward “difficult” gives 2, while looking back gives 0. Each word can pick up a different set of clues.'
  },
  {
    id:'illustrated',at:'step-1',heading:'Why do the guesses change when the English stays fixed?',
    text:'Start with the English sentence “Rosa missed her train.” Once encoded, those English descriptions stay available while the translation is written. The decoder gets a second source of evidence that changes on every turn, the Spanish words already written. At the beginning only a start marker fills that role.\nAfter the decoder selects “Rosa,” that word joins the Spanish prefix, and the next decision can favor “perdió.” Once it has “Rosa perdió,” the translation is ready for a word introducing the object, such as “su.” Check which guess rises as the prefix grows. None of those rises needs a change to the original English input.',
    figure:{kind:'grid',label:'Next-word guesses as Spanish grows',names:['Rosa','Perdió','Su','Other'],rows:['Start','Rosa','Two words'],
      frames:[[[80,5,5,10],[null,null,null,null],[null,null,null,null]],[[80,5,5,10],[3,84,4,9],[null,null,null,null]],[[80,5,5,10],[3,84,4,9],[2,6,78,14]]],
      captions:['With only the start marker on the Spanish side, Rosa is the leading invented guess.','After Rosa is part of the prefix, perdió receives the largest next-word share.','After Rosa perdió, the same English supports su as the leading next word.'],
      note:'Invented percentages. Each completed row sums to 100 and represents a separate next-token prediction.'},
    after:'English describes what to translate. The Spanish prefix tells the decoder which part it has written and what can come next. English and Spanish positions need not correspond one for one.'
  },
]
