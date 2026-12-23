export default [
{
 heading:'Why match captions instead of writing them?',ref:'§§2.2–2.3 · Figure 2',page:3,
 text:"Consider a sailboat image whose caption author writes “first day of summer.” A second author might accurately mention the rigging. Predicting the exact original caption requires reconstructing that choice of words. Matching a caption to its own image from a batch can learn to use regular shared clues, such as sail shape or water. Figure 2 compares the sample efficiency of learning ImageNet-recognizable features from image and text pairs with these objective choices.\n\nThe collection has 400 million pairs gathered with roughly 500,000 queries and capped at 20,000 per query. The cap reduces the effect of very common search terms. Caption and image pairs can still supply sparse visual evidence, such as a date, and give some meanings and populations far more coverage than others."
},
{
 heading:'How one batch produces a billion comparisons',ref:'Figure 3 · §§2.4–2.5',page:5,
 text:"A 32,768-pair batch gives 32,768 image vectors and the same number of text vectors. Normalize these rows, then multiply the image matrix by the transpose of the text matrix. That scores 32,768² = 1,073,741,824 image–text combinations using one encoding per image and one per caption. Exactly 32,768 diagonal pairs are designated matches. The training procedure treats the other comparisons as alternatives, including cases where a caption like “sailboat” may actually describe more than one photo.\nPick one row to see which caption a photo chooses. Pick the corresponding column to see which photo the caption favors. A learned positive scale sets how sharply softmax responds to leads in each. The loss averages the negative log probabilities assigned to the labeled match in each direction. Matrix multiplication reuses the encoded vectors for both retrieval problems.",
 figure:{h:162,alt:'An expanding square of pairwise scores. Only the diagonal cells are the original pairings.',label:'Pairs in a miniature batch',min:2,max:8,value:5,step:1,
 draw(v,g){let s=''
 for(let i=0;i<v;i++)for(let j=0;j<v;j++)s+=g.rect(56+136*i/v,12+136*j/v,136/v-3,136/v-3,i===j?'#7453cb':'#e6e0f8',3)
 return s+g.text(380,55,v+' matched pairs',24,'#5d3db2')+g.text(380,95,(v*v-v)+' other pairings',23)+g.text(380,133,v+' × '+v+' = '+v*v+' scores',20)},
 readout(v){return 'Each image competes against '+(v-1)+' other captions. The text-to-image task reads the same grid down its columns.'},
 note:'The purple cells are paired by the dataset. A different cell could still contain a truthful caption.'},
 after:`Pick one image. Of its 32,768 comparisons, 32,767 are alternatives. One of those alternatives might be an equally good caption for the image.`
},
{
 heading:'What is trained and what can be reused?',ref:'§§2.4–2.5 · Training',page:5,
 text:"The image encoder can be a ResNet followed by attention pooling or a Vision Transformer reading image patches. The text branch uses masked attention and reads out the end-of-text representation. Because their results only meet at a similarity score, the encoders can run independently. The main training runs use Adam with decoupled weight decay, a cosine learning-rate schedule and 32 epochs. The largest ViT receives an extra epoch at higher resolution.\n\nOnce deployed, the sailboat class description can be encoded once and kept with the class vectors for repeated comparison. A new photo needs one image pass. If another label is introduced, compute one additional text vector and compare it with the same image representation. The existing directions can give a different winning label after the new one enters."
},
{
 heading:'Can a sentence make a better classifier?',ref:'§3.1 · Figures 4–5',page:8,
 text:"A bare “boxer” could point to a dog or a person. “A photo of a boxer, a type of pet” supplies a more specific text direction. The same applies to a toy boat versus a full-size sailboat. The prompt can express which sense is intended and put words in a sentence shaped like the captions used in training. The authors normalize and average several templates into a direction for each class. On ImageNet, their ensemble of 80 templates improves on a single template. Table 1 compares this type of language-based zero-shot classifier under individual benchmark label choices.",
 table:[['Benchmark','Visual N-Grams','CLIP'],['aYahoo','72.4','98.4'],['ImageNet','11.5','76.2'],['SUN','23.0','58.5']],
 after:"A linear probe fixes the encoder and learns classification weights from labeled images. A few-shot probe uses very few examples per class. For a zero-shot classifier the label names and prompts supply the task information instead."
},
{
 heading:'Will the accuracy travel to new photos?',ref:'§3.3 · Figures 14–15',page:15,
 text:"If two classifiers tie on ImageNet photos, hold the scores side by side on sketches or unusually photographed objects. The paper fits a relationship between regular and shifted scores across other classifiers, then measures how far CLIP lands above the expected shifted score at its ordinary accuracy. That vertical gap is **effective robustness**. Zero-shot CLIP often has a positive gap. Supervised adaptation to more ImageNet labels may improve its original accuracy while reducing the gap.\n\nThe shifted datasets contain their own kinds of examples. Replacing a photo with a sketch tests whether category information survives the loss of textures. Counting objects and estimating distance ask for more than a category, and the results also show difficulty on some specialist classification datasets. The robustness measurement belongs to the shifts included in the comparison."
},
{
 heading:'What did the evaluation rule out?',ref:'§4 · Table 2 and §5',page:17,
 text:"Breed names can be hard even for people who recognize cats and dogs. In the Oxford-IIIT Pets study, people given breed names get 53.7% mean per-class accuracy. One labeled example per breed raises that to 75.7%. Zero-shot CLIP reaches 93.5%, bringing prior training from a large collection of named web images. These conditions give a comparison of the task as posed. They give the model and the people different histories of exposure to the labels.\n\nTo test data overlap, the authors search for near-duplicate training photos and compare performance on matched and remaining subsets. The estimated overlap is a 2.2% median and 3.2% mean across datasets. Its measured effect on aggregate accuracy is usually small. A detector can miss a changed image, and the subsets can differ in difficulty."
},
{
 heading:'How a label list changes who gets hurt',ref:'§7 · Table 7',page:22,
 text:"The FairFace audit offers the model an intentionally harmful choice of crime-related and nonhuman labels. Give it the same images and weights, then add only the label “child” to the alternatives. The table counts the fraction of predictions assigned to harmful categories under each choice set. The denominator in each row is the subgroup evaluated, which lets a reader look for uneven effects hidden by an overall rate.\n\nA classifier always returns its highest-scoring description among the options supplied. An appropriate additional label can become the winner and reduce harmful assignments, even when the images and their features did not change. A relative lead among a malformed list is poor evidence about a person’s attributes.",
 table:[['Age group','Original list','With “child”'],['0–2','30.3%','2.3%'],['3–9','35.0%','4.3%'],['10–19','29.5%','14.7%']],
 after:"The paper separately tests public-figure identification and discusses privacy risks from linking a person’s image to a name. Both cases make the choice of task and labels part of the evaluation, alongside the model and images."
}
]
