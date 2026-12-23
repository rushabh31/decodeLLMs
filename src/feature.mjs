// A small, complete calculation from the Transformer guide. Emphasis follows
// the dependency order. Every value remains readable with animations paused.
export const featureArt=`<g font-family="Public,Arial,sans-serif" font-size="17" font-weight="700" text-anchor="middle" fill="#202437">
<g fill="none" stroke="#202437" stroke-width="1.8">
<path d="M81 62V84H117V105M244 62V84H206V105M405 62V105M303 131H341"/>
<path fill="#202437" stroke="none" d="M112 98h10l-5 9zM201 98h10l-5 9zM400 98h10l-5 9zM334 126v10l9-5z"/>
</g>
<g class="match">
<rect x="3" y="4" width="156" height="58" rx="5" stroke="#202437" stroke-width="1.65" fill="#DCEBFF"/>
<rect x="166" y="4" width="156" height="58" rx="5" stroke="#202437" stroke-width="1.65" fill="#DCEBFF"/>
<text x="81" y="28">Query · make</text><text x="244" y="28">Key · difficult</text>
<text x="81" y="50" font-weight="400">[2, 0]</text><text x="244" y="50" font-weight="400">[√2, 1]</text></g>
<g class="weigh">
<rect x="23" y="106" width="280" height="50" rx="5" stroke="#202437" stroke-width="1.65" fill="#FFEBB8"/>
<text x="163" y="137">Scale + softmax · 4 scores</text>
<path d="M163 156V177" stroke="#202437" stroke-width="1.8"/><path d="M158 173h10l-5 9z"/>
<text x="163" y="203">Weight on “difficult”</text><text x="163" y="228" fill="#4F40B8" font-size="21">57.9%</text></g>
<g class="mix">
<rect x="329" y="4" width="152" height="58" rx="5" stroke="#202437" stroke-width="1.65" fill="#C9F1E6"/>
<text x="405" y="28">Value · difficult</text><text x="405" y="50" font-weight="400">[2, 0]</text>
<rect x="343" y="106" width="125" height="50" rx="5" stroke="#202437" stroke-width="1.65" fill="#E6E1FF"/>
<text x="405" y="137">Multiply</text>
<path d="M405 156V177" stroke="#202437" stroke-width="1.8"/><path d="M400 173h10l-5 9z"/>
<text x="405" y="203">Contribution</text><text x="405" y="228" fill="#4F40B8" font-size="21">≈ [1.16, 0]</text></g></g>`
export const feature='<svg class="scene" viewBox="0 0 484 242" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="One attention head. After scoring four keys, difficult receives weight 0.579. Multiply its value [2, 0] by that weight to contribute about [1.16, 0].">'+featureArt+'</svg>'
