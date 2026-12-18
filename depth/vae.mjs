export default [
{
 heading:'Which way does the model run?',ref:'§2.1 · Figure 1',page:2,
 text:`Imagine a page of handwritten threes. A hidden code z might account for variations in the loops or slant. The generative story starts with a random code drawn from a prior p(z). The decoder assigns probabilities to possible images given that code. To score a particular three, we would have to add up the contributions of **every possible code**, weighted by its prior density. With a continuous code this sum is an integral.
The reverse question is just as hard. Which codes could plausibly have made this particular three? The exact answer p(z | x) needs that same integral. The encoder q(z | x) learns to approximate the answer. Its parameters are shared across images, so the next three needs a forward pass instead of a new optimization from scratch.`
},
{
 heading:'Two KL divergences do different jobs',ref:'§2.2 · Equations 1–3',page:3,
 text:`The paper inserts q into the calculation of log p(x). Split the resulting expression into an average we can estimate and a leftover term. The average is the evidence lower bound, often called the ELBO. The leftover is a KL divergence, a nonnegative measure of discrepancy. This is why the bound sits below the log likelihood.
Suppose for illustration that the true log likelihood is −10 nats. A nat uses natural logarithms. Move the encoder closer to the true posterior while keeping the generative model fixed.`,
 figure:{h:188,alt:'A lower bound approaches a fixed log likelihood as the discrepancy to the true posterior falls.',label:'Posterior gap in nats',min:0,max:5,value:2,step:0.5,
 draw(v,g){const x=550-90*v
 return g.text(36,43,'Log likelihood',22,'#34364b',600,'start')+g.text(550,43,'−10',23)+g.line(100,88,550,88,'#dcd9ec',10)+g.line(x,88,550,88,'#edae51',10)+g.line(550,65,550,111)+g.circle(x,88,11,'#7553d2')+g.text(x,145,'−'+(10+v),24,'#5836ac')+g.text(x,173,'ELBO',18,'#5836ac')},
 readout(v){return 'Bound = −10 − '+v+' = −'+(10+v)+' nats. '+(v?'The gap measures inference error for this image.':'An exact posterior makes the bound tight.')},
 note:'A hypothetical fixed decoder. In training we can estimate the bound even though we usually cannot compute the gap.'},
 after:`Now rearrange the bound itself. It equals the average log probability of reconstructing x minus a **different** KL, from the encoder distribution to the prior p(z). This second KL is a cost we can compute in the Gaussian example. Reducing it to zero for every input would make all the encoder distributions identical and erase information about which three we saw.`
},
{
 heading:'How to differentiate a random draw',ref:'§§2.3–2.4 · Algorithm 1',page:4,
 text:`If a sampling routine returns a number, ordinary backpropagation cannot tell how the draw would change as the encoder changes. Instead, draw a noise value independently. Hold it fixed for this gradient calculation and shift and stretch it using the encoder’s outputs. Now the reconstruction score has a differentiable path back to the encoder.
The authors call the stochastic gradient estimator **SGVB**. Using it to train the recognition model and generative model together gives **AEVB**. For a random batch of 100 out of 50,000 observations, multiply the sum of their estimated bounds by 500 to estimate the full data sum. Draw fresh noise on the next update. When the prior KL has a known formula we can avoid sampling that part and remove one source of variation.`
},
{
 heading:'What does the decoder predict?',ref:'§3 · Appendix C',page:11,
 text:`Two images with the same dimensions can require different likelihoods. A binary pixel calls for a probability of being on. A continuous brightness measurement can have a mean and a spread. Each choice changes what the reconstruction term rewards.`,
 table:[['Quantity','Network output','How it is used'],['Code given an image','Mean and log variance per coordinate','Sample a diagonal Gaussian'],['Binary image given a code','One probability per pixel','Score the observed on or off value'],['Continuous image given a code','Means and log variances','Score brightness under Gaussian densities']],
 after:`Predicting log variance lets the network output any real number. Exponentiating half that number gives a positive standard deviation. The diagonal assumption keeps sampling cheap but cannot express a tilted cloud of correlated coordinates for one image. The paper’s continuous reparameterization also does not directly differentiate a hard categorical draw.`
},
{
 heading:'What did the wake-sleep comparison test?',ref:'§5 · Figure 2',page:7,
 text:`Wake-sleep alternates between fitting a generative model to observations and teaching a recognition model to recover causes of synthetic samples. The recognition update therefore sees examples drawn from the model itself. AEVB trains both networks on the same bound for the observed examples. If the generator rarely makes a particular kind of digit, the difference matters.
The authors use 500 hidden units per network for MNIST and 200 for the smaller Frey Face dataset. They vary the number of latent coordinates, use minibatches of 100 and take one noise sample per example. In the reported curves AEVB generally reaches a higher bound faster. The horizontal axis measures computation, and a higher bound can reflect better inference, a better generator, or both.`
},
{
 heading:'A second experiment checks the bound',ref:'Figure 3 · Appendices D–F',page:8,
 text:`To separate those effects the authors also estimate marginal log likelihood directly. They reduce the model to 100 hidden units and three latent variables because the estimator becomes unreliable in higher dimensions. They compare training and held-out curves with 1,000 and 50,000 training digits. Monte Carlo EM uses sampling for inference and is too expensive for the full comparison at the larger size.
That is a narrower check than Figure 2. It cannot establish the likelihood ranking for every latent width. Likewise, the smooth grid in Figure 4 helps us see what the decoder learned in two dimensions, but it cannot measure the probability of held-out images. The paper also sketches integrating over uncertain network parameters. In the main example it is the **code for each image** that we sample while learning a shared set of weights.`
}
]
