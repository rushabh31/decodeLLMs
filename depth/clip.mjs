export default [
{
 heading:'Why match captions instead of writing them?',ref:'§§2.2–2.3 · Figure 2',page:3,
 text:`A sailboat photo could be captioned “first day of summer” or “sailing on the lake.” Generating the exact caption requires guessing which details the author mentioned and how they phrased them. Picking the matching caption from alternatives can succeed just by recognizing what the two views have in common. Figure 2 compares how quickly different training objectives learn to recognize ImageNet classes without ImageNet labels.
For the WebImageText collection, the authors gathered 400 million image and text pairs using roughly 500,000 queries, taking up to 20,000 pairs per query. That cap limits domination by frequent search terms. It cannot ensure that every culture or meaning of a word appears equally often, or that a caption describes the visible subject.`
},
{
 heading:'How one batch produces a billion comparisons',ref:'Figure 3 · §§2.4–2.5',page:4,
 text:`Encode each image once and each text once. Project both into a common space and normalize each vector to length one. A matrix multiplication gives all the dot products. A learned scale multiplies those similarities before the softmax. A larger scale makes a small lead matter more. It cannot change the ranking within a row.`,
 figure:{h:162,alt:'An expanding square of pairwise scores. Only the diagonal cells are the original pairings.',label:'Pairs in a miniature batch',min:2,max:8,value:5,step:1,
 draw(v,g){let s=''
 for(let i=0;i<v;i++)for(let j=0;j<v;j++)s+=g.rect(56+136*i/v,12+136*j/v,136/v-3,136/v-3,i===j?'#7453cb':'#e6e0f8',3)
 return s+g.text(380,55,v+' matched pairs',24,'#5d3db2')+g.text(380,95,(v*v-v)+' other pairings',23)+g.text(380,133,v+' × '+v+' = '+v*v+' scores',20)},
 readout(v){return 'Each image competes against '+(v-1)+' other captions. The text-to-image task reads the same grid down its columns.'},
 note:'The purple cells are paired by the dataset. A different cell could still contain a truthful caption.'},
 after:`With 32,768 pairs there are 1,073,741,824 scores, including 32,768 original pairs. The loss averages the two directions. If two captions both read “sailboat,” they can compete even though neither is wrong. This is one source of noise in the training signal.`
},
{
 heading:'What is trained and what can be reused?',ref:'§§2.4–2.5 · Training',page:5,
 text:`The paper tries two image encoders. A modified ResNet pools a spatial feature map using attention. A Vision Transformer reads a sequence of image patches. Both use a text Transformer with masked attention, taking its final representation at the end-of-text token. The two encoders can run independently because their vectors only meet in the scoring step.
The main runs use Adam with decoupled weight decay, a cosine learning-rate schedule and 32 epochs. The largest Vision Transformer also gets an extra epoch at higher resolution. At deployment we can encode the class descriptions once. A new photo needs just one image pass and comparisons against the saved vectors.`
},
{
 heading:'Can a sentence make a better classifier?',ref:'§3.1 · Figures 4–5',page:8,
 text:`“Boxer” could describe a person or a dog. “A photo of a boxer, a type of pet” narrows the choice. For each class the authors combine several prompt embeddings into a single direction. Using 80 templates on ImageNet improves on using one template. The wording and the list of classes are part of the classifier, even with frozen weights.
Table 1 compares two systems that use language to recognize new categories. These are percentages reported for the individual benchmarks.`,
 table:[['Benchmark','Visual N-Grams','CLIP'],['aYahoo','72.4','98.4'],['ImageNet','11.5','76.2'],['SUN','23.0','58.5']],
 after:`A **linear probe** asks a different question. Freeze the features but learn the class boundaries from labeled images. A few-shot probe has only a handful of examples per class. Its result depends on which examples it gets. The zero-shot classifier already has information in the class names and prompts.`
},
{
 heading:'Will the accuracy travel to new photos?',ref:'§3.3 · Figures 14–15',page:15,
 text:`Imagine two classifiers tied on the standard ImageNet test. Now use sketches, objects photographed from unusual angles, or images from another collection. Which model loses less? The authors compare shifted performance with what one would expect from ordinary ImageNet accuracy. They call the difference **effective robustness**.
Zero-shot CLIP often does better under these shifts than the usual relationship predicts. Fitting a classifier to more ImageNet labels can raise ImageNet accuracy while shrinking that advantage. Counting, estimating distance and specialized tasks such as medical image classification remain difficult. A strong average across familiar categories is poor evidence for a particular specialist use.`
},
{
 heading:'What did the evaluation rule out?',ref:'§4 · Table 2 and §5',page:17,
 text:`In the Oxford-IIIT Pets study, people shown breed names scored 53.7% mean per-class accuracy without labeled examples and 75.7% with one example per breed. Zero-shot CLIP scored 93.5%. A name may be unfamiliar to a person and common on the web. The experiment compares performance under these instructions, with very different prior experience.
Could some test images have appeared in pretraining? The authors search for near duplicates and compare results on overlapping and remaining images. They estimate a median overlap of 2.2% across datasets and a mean of 3.2%. The measured effect on aggregate accuracy is usually small. A detector can still miss matches, and the subsets can differ in difficulty.`
},
{
 heading:'How a label list changes who gets hurt',ref:'§7 · Table 7',page:22,
 text:`In a FairFace experiment the authors deliberately include harmful crime-related and nonhuman categories among the choices. Keeping the pictures and weights fixed, they add one category, “child.” The table shows the fraction assigned to one of the harmful categories under each setup.`,
 table:[['Age group','Original list','With “child”'],['0–2','30.3%','2.3%'],['3–9','35.0%','4.3%'],['10–19','29.5%','14.7%']],
 after:`The change is large because the model must choose among the options supplied. Adding a plausible alternative can redirect the highest score. It does not make those judgments valid. The paper also studies identification of public figures, illustrating a privacy risk when a general-purpose visual model is used to connect faces with names. A deployment review has to consider who is being classified, which options are offered and whether the task is appropriate at all.`
}
]
