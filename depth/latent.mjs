export default [
{
 heading:'Which details survive compression?',ref:'§3.1 · Perceptual image compression',page:3,
 text:`Before training a denoiser, train an encoder and decoder to make a round trip from image to grid and back. Matching pixels alone can reward a blurry average of plausible textures. The perceptual loss compares features extracted from the images. A patch discriminator learns to spot unrealistic local textures. Together they encourage recognizable structure and believable detail.
The authors try two ways of controlling the codes. A weak KL penalty nudges the latent distribution toward a standard normal. In the VQ version the decoder uses a codebook of vectors. At a latent location, vector quantization replaces an encoder output with its nearest codebook entry before image reconstruction. The paper absorbs that replacement into the decoder, so diffusion still works on the continuous grid Z = E(x). Both preserve a spatial grid. Try passing a street sign through the encoder and decoder without adding any noise. If the letters already disappear, even perfect recovery of that grid cannot tell us exactly what was written.`
},
{
 heading:'What gets updated during denoising?',ref:'§§3.2–3.3 · Equations 2–3 and Figure 3',page:4,
 text:`Freeze the image compressor. Encode a training picture, pick a time, and mix its grid with a known sample of Gaussian noise at that time’s strength. A U-Net sees this noisy grid and the time. Its loss is the squared discrepancy between predicted and actual noise across the grid. Gradients train the denoiser and, for learned conditioning, the conditioning encoder.
A mask tells us **where** something is missing. We can stack it next to the noisy grid as extra channels. A caption has no matching row and column for each word. Cross-attention lets a spatial query look up keys and values from the sequence of text features. The same interface can accept a sequence describing boxes and object classes. Conditioning can change the prediction at many resolutions of the U-Net.`
},
{
 heading:'How small should the grid be?',ref:'§4.1 · Figures 6–7',page:6,
 text:`For a 256-pixel side, a reduction factor f of four gives a 64 × 64 grid. At f = 32 only 8 × 8 positions remain. The paper compares training progress under equal compute, then compares sample quality against throughput as the number of sampling steps varies.`,
 table:[['Factor','Grid positions','What limits the model'],['1','65,536','Repeated processing of full-resolution pixels'],['4 or 8','4,096 or 1,024','A useful balance in these experiments'],['32','64','The first stage has discarded too much structure']],
 after:`The number of positions does not directly predict runtime. Channels, attention and decoding also cost time. Figure 7 varies the number of DDIM sampling steps from 10 to 200 within each model. Moving along a curve spends more computation on the same representation. Switching curves changes what that representation can preserve.`
},
{
 heading:'How strongly should a prompt steer the picture?',ref:'§4.3 · Table 2',page:6,
 text:`Classifier-free guidance compares two noise predictions at the same noisy grid. One sees no prompt, the other sees the prompt. Start at the first and travel along their difference. A scale of one lands on the conditioned answer. A larger scale goes beyond it. Here is a single invented coordinate.`,
 figure:{h:172,alt:'A moving dot shows the guided prediction as a multiple of the difference between a blank prompt and a text prediction.',label:'Guidance scale',min:0,max:3,step:.1,value:1.5,
 draw(s,g){const x=100+s*150
 return g.text(100,35,'Blank',20)+g.text(250,35,'Prompt',20)+g.line(100,47,100,101)+g.line(250,47,250,101)+g.line(100,80,550,80,'#ddd6f8',8)+g.line(100,80,x,80,'#7251cb',8)+g.circle(x,80,11,'#5637b1')+g.text(x,139,(.2+s*.2).toFixed(2),28,'#5637b1')},
 readout(s){return '0.20 + '+s+' × (0.40 − 0.20) = '+(.2+s*.2).toFixed(2)+'. '+(s>1?'The prompt difference is amplified.':s===1?'This is the conditioned prediction.':'The result stays closer to the blank prediction than full conditioning does.')},
 note:'This coordinate is a noise estimate. Its value is not a probability.'},
 after:`On MS-COCO the paper compares a 1.45-billion-parameter text model at 250 DDIM steps with and without guidance. With scale 1.5, FID falls from 23.31 to 12.63 and Inception Score rises from 20.03 to 30.29. Neither metric checks that every word in a particular caption was drawn correctly.`
},
{
 heading:'Which pictures disappear when scores improve?',ref:'Tables 1 and 3 · ImageNet',page:7,
 text:`Without class labels, the authors train separate models on faces, bedrooms and churches. On LSUN Bedrooms their 200-step LDM-4 reports an FID of 2.95. That number compares distributions of features from generated and real bedrooms. It cannot tell us how often a requested class is drawn.
For a separate class-conditioned ImageNet experiment, look at **precision** and **recall** together. Precision estimates how often generated features fall in regions occupied by real examples. Recall asks how much of the real feature space the samples cover.`,
 table:[['ImageNet, 250 steps','FID ↓','Precision ↑','Recall ↑'],['LDM-4','10.56','0.71','0.62'],['Guided, scale 1.5','3.60','0.87','0.48']],
 after:`Guidance improved two columns and worsened the third. A gallery could look more consistently plausible while showing fewer kinds of examples. If variety matters, picking a model by FID alone can hide that cost.`
},
{
 heading:'What does it mean to restore an image?',ref:'§§4.4–4.5 · Tables 4–6',page:8,
 text:`For fourfold super-resolution the input supplies a small picture. For inpainting it supplies a visible region and a mask. For larger canvases the authors also apply the convolutional model over a bigger grid than it saw in training. The spatial input can help keep the scene coherent across that grid.
Several detailed brick patterns could have produced the same tiny patch of wall. Peak signal-to-noise ratio rewards closeness to the original pixels. Human preference can reward a sharp, plausible pattern even when individual bricks are wrong. Table 5 reports both distortion and distribution metrics across configurations with different networks and step counts. Those rows cannot isolate the effect of guidance alone.`
},
{
 heading:'When does the first stage become a liability?',ref:'Table 7 · Limitations and societal impact',page:9,
 text:`In the Places inpainting evaluation, the authors look separately at crops missing 40–50% of their area. For their larger model, fine-tuning at higher resolution changes FID on that subset from 12.89 to 9.39. Across all mask sizes the figures are 2.40 and 1.50. The subset matters because filling half a room asks for much more invention than covering a small scratch.
A believable fill can still invent an object. Lossy encoding also limits tasks that demand exact recovery, and drawing many denoising steps remains slower than a single generator pass. The authors discuss both the accessibility benefits of lower computation and the potential for manipulated imagery and reproduction of biases in training data.`
}
]
