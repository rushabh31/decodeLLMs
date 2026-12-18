export default [
{
 heading:'Why the training target is available',ref:'§2 · Equations 1–7',page:3,
 text:`Imagine being handed one frame of a film running backward. Given only a noisy image, many earlier images could have led to it. During training we have an extra clue, the clean starting image. A Gaussian is the familiar bell-shaped distribution. Draw from it repeatedly and most changes land near the center, with occasional larger changes in either direction. The spread controls how far the dots tend to move.
The forward chain adds Gaussian noise in small steps, each depending only on the preceding state. Knowing **both endpoints** makes the distribution of the previous frame a Gaussian we can calculate.
That distribution is written q(xₜ₋₁ | xₜ, x₀). Its mean is a weighted blend of the clean image and the current noisy image. The reverse model pθ(xₜ₋₁ | xₜ) must get by without x₀. Training it across many known starting images teaches one network to approximate those backward steps when the extra clue disappears.`
},
{
 heading:'A likelihood bound with three kinds of cost',ref:'§§2–3.1 · Equation 5',page:3,
 text:`Imagine counting the cost of describing a picture to someone who shares your model. If your model gives a particular outcome a high probability, a short description can identify it. A very surprising outcome costs more. Negative log likelihood turns that intuition into a number we can add across independent choices.
A single finished image could have emerged along countless noisy paths. Summing their probabilities directly is expensive. The paper uses the known forward process to obtain an upper bound on negative log likelihood. Smaller is better. Rearranging the terms lets the authors measure the cost of each reverse step separately.`,
 table:[['Term','What is being compared?','What can training change?'],['Final noise at t = T','Forward endpoint versus a standard normal','Nothing with the schedule fixed'],['Middle steps','Known conditional Gaussian versus the learned step','How well the network reverses that noise level'],['Last step, L₀','Probability assigned to the original pixel values','How well the decoder recovers the image']],
 after:`The middle costs are KL divergences. They vanish when the two distributions agree. Using the known Gaussian conditional lets us evaluate them analytically instead of drawing yet another random previous frame. That reduces variation in the training signal.`
},
{
 heading:'Turn one noise prediction into a sample',ref:'§3.2 · Equation 11 and Algorithm 2',page:4,
 text:`Track just one color value. First calculate the center of the proposed step. Only after that do we decide how far to wander from the center. The distinction matters because two runs can agree on their prediction and still sample different next pictures.
Let β be the variance added in this step, α = 1 − β, and ᾱ the product of all the α values up through this time. The reverse mean subtracts β times the predicted noise divided by √(1 − ᾱ), then divides the result by √α.
Try one invented coordinate. Take β = 0.01, ᾱ = 0.75, a noisy value of 0.60 and a noise estimate of 0.50. The mean is (0.60 − 0.01 × 0.50 / 0.50) / √0.99 ≈ 0.593. With variance β and a standard normal draw of −1, the next value is about 0.493. The algorithm skips the fresh noise on the final step.
The paper also tests using the smaller conditional variance derived from the forward chain. Choosing a variance determines how far a random sample can wander from the mean.`
},
{
 heading:'Why denoising resembles following a slope',ref:'§§3.2–3.4 · Equations 12–14',page:4,
 text:`Put a dot on a map for every noisy example at one time. A heavily populated region is a place where many slightly different inputs could have landed. The slope here describes how the concentration of dots changes as you move across the map. The map has a coordinate for each image value, so even a tiny picture needs many directions.
At a fixed noise level, squared error rewards the average noise compatible with the observed noisy picture. Negate that average and divide by the accumulated noise standard deviation. For Gaussian corruption this gives the **score**, the direction and steepness of the log density of noisy images. Each noise level has its own landscape. This connects the sampler to Langevin dynamics, which mixes a move toward higher density with a random step.
The last output needs special care. Training values are scaled from integers 0–255 into [−1, 1]. For likelihood evaluation, integrate the decoder’s Gaussian over the small interval that rounds to each observed integer. The edge intervals extend to infinity. A density at one point would not be the probability of that stored pixel.`
},
{
 heading:'Which change actually improved the samples?',ref:'Tables 1–2 · CIFAR-10',page:5,
 text:`Imagine missing the target by the same amount on two practice questions. One has a nearly clean fox and the other a field of static. A weighting rule decides how much each mistake counts toward the update. A larger weight asks the network to spend more of its effort on that type of mistake.
With fixed variance, the full bound gives a different weight to noise prediction errors at different times. The simplified loss samples a time uniformly and drops those weights. This reduces the relative emphasis on some nearly clean steps. Table 2 changes both what the network predicts and how the errors are weighted. Read the first two rows below before the third.`,
 table:[['Prediction and objective','Inception Score ↑','FID ↓'],['Reverse mean, full bound','8.06','13.22'],['Noise, full bound','7.67','13.51'],['Noise, simplified loss','9.46','3.17']],
 after:`Switching the prediction alone leaves FID similar. The large change comes with the simplified loss in this comparison. Table 1 reports a trade-off. The test negative log likelihood bound for the noise models goes from 3.70 to 3.75 bits per dimension while FID improves. The authors also tried learned diagonal variances. Some runs were unstable, so the blank cells in Table 2 are missing results, not zero error.`
},
{
 heading:'How one network handles a thousand times',ref:'Appendix B · Architecture and training',page:14,
 text:`Shrink a drawing until a whole ear covers only a few cells. Distant parts of the head can now be compared with a small filter, but individual hairs disappear. A U-Net shrinks the grid in stages and then expands it. It also passes earlier high-resolution features across to a matching expansion stage, helping the network place fine edges again.
For CIFAR-10 the U-Net works at four spatial resolutions, from 32 × 32 down to 4 × 4. Skip connections carry fine detail across the network. A sinusoidal representation of the time enters each residual block, so the same patch can receive different treatment early and late. Self-attention at 16 × 16 lets distant regions exchange information. The authors also use group normalization and average model weights over training with exponential decay 0.9999.
The linear variance schedule goes from 0.0001 to 0.02 in 1,000 steps. The authors selected the shape of the schedule using sample quality but did not sweep the number of steps. Training can jump to any one of these times. Generating a sample with Algorithm 2 requires a thousand successive predictions.`
},
{
 heading:'How many bits buy the last details?',ref:'§4.3 · Table 4',page:13,
 text:`Imagine a sender who knows the clean picture and a receiver who only knows the model. At each stage the sender supplies enough extra information for the receiver to follow a path consistent with this particular picture. Stop early and let the receiver estimate the image. The table reports the accumulated rate per color value and the reconstruction error on a 0–255 scale.`,
 table:[['Reverse steps','Bits per dimension','Pixel RMSE ↓'],['500','0.00716','38.03'],['800','0.05415','18.47'],['900','0.11994','12.02'],['1,000','1.77581','0.95']],
 after:`Read the last two rows together. Subtract 0.11994 from 1.77581 to get 1.65587 additional bits per color value. Over the same stretch the typical error measured by the root mean square falls from 12.02 to 0.95. Squaring errors before averaging gives particularly large misses more influence.
The final hundred steps spend over 1.65 extra bits per dimension. Much of that information sharpens small details. Even the last row here is a lossy reconstruction. The proposed coding procedure relies on a sampling method that is impractical in high dimensions, so these are theoretical rates rather than measured file sizes from a working compressor.`
},
{
 heading:'What can two faces and a bedroom tell us?',ref:'§4.4 · Figure 8 and Table 3',page:8,
 text:`The authors noise two source faces to the same time, blend the noisy representations, then run the learned reverse chain. Starting the blend at a lower noise level keeps more recognizable features. At higher noise levels the sampler has more freedom to invent a face. Smooth changes along this path are visual evidence about these examples. They do not establish separate controls for pose, identity or lighting.
For a fair comparison, try varying the blend while holding the noise level fixed. Then hold the blend fixed and change the noise level. Otherwise a change in a face could be caused by moving closer to one source, by losing more of both sources, or by both at once.
On larger LSUN images the ordinary model reports FID 6.36 for bedrooms, 7.89 for churches and 19.75 for cats. A larger bedroom model improves to 4.90. The varied results limit what we can infer from CIFAR-10 alone. Likewise, looking at nearby training images can catch obvious copies but cannot certify that the model never memorizes a training example.`
}
]
