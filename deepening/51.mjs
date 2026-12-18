export default {
  reading:{"title": "DoRA Project Page · Method Overview", "url": "https://nbasyl.github.io/DoRA-project-page/", "lesson": "Follow one weight column through the magnitude and direction branches in the overview. Our worked figures recombine a rotated column and compare the gradient with and without differentiation through normalization."},
  sections:[
    {heading:"A correction can rotate a column and keep its length",
      page:4,ref:"§4.1 · Equations 4–5",
      text:"Take the invented raw directional column [3, 4] and magnitude 5. Add [δ, 0] to the raw column. At δ = 1, this yields [4, 4] with length √32. Normalization then sets its direction to roughly [0.707, 0.707], and rescaling by 5 gives [3.54, 3.54]. Move δ to watch the raw correction and effective weight diverge.\nAt a raw norm of about 5.66, the normalized arrow is shorter than [4, 4], and multiplying by 5 puts it at the fixed-length guide. Compare the raw point with the tip of the purple arrow. They share a bearing and have different distances from the origin.",
      figure:{
 label:'Add to first entry',min:0,max:4,step:1,value:1,h:283,
 alt:'A raw direction walks rightward as the corresponding normalized weight rotates on a fixed-radius arc.',
 note:'The arrow and dotted guide connect a normalized column with its unnormalized input. The values are invented.',
 draw(v,g){
  const x=n=>86+28*n,y=n=>236-28*n,m=Math.hypot(3+v,4);
  const a=5*(3+v)/m,b=20/m;
  return g.text(320,29,'Normalize the direction, then use length five',24)+g.line(x(0),y(0),x(8),y(0),'#a09aaf',2)+g.line(x(0),y(0),x(0),y(6.5),'#a09aaf',2)
   +g.path('M'+x(0)+' '+y(5)+' A140 140 0 0 1 '+x(5)+' '+y(0),'#00796e',2)
   +g.line(x(a),y(b),x(3+v),y(4),'#a09aaf',2)+g.circle(x(3+v),y(4),10,'#235cb4','white',2)
   +g.arrow(x(0),y(0),x(a),y(b),'#6141c8',4)+g.circle(x(a),y(b),7,'#6141c8')
   +g.text(468,95,'Raw ['+(3+v)+', 4]',22,'#235cb4')+g.text(468,144,'Length '+m.toFixed(2),22)
   +g.text(468,194,'New weight',22,'#6141c8')+g.text(468,229,'['+a.toFixed(2)+', '+b.toFixed(2)+']',24,'#6141c8');
 },
 readout(v){const m=Math.hypot(v+3,4);return 'At correction '+v+', the raw column has length '+m.toFixed(2)+'. The effective column is ['+(5*(v+3)/m).toFixed(2)+', '+(20/m).toFixed(2)+'] with length 5.';}
},
      after:"The normalized column stays on the same circle because the learned magnitude remains fixed. In DoRA the adapter can supply this raw correction while a separate parameter sets any change in length."
    },
    {heading:"What differentiating a normalized vector removes",
      page:4,ref:"§4.2 · Equations 6–7",
      text:"Suppose a length-five weight points along the first coordinate and its loss gradient is [3, 4]. The first component points along the weight. Increasing magnitude can change that coordinate. Rotating a unit direction to first order cannot move it radially. Full differentiation through normalization projects the gradient away from the current direction, so the direction receives [0, 4] when magnitude equals raw norm.\nA gradient gives the direction and size of a local change to the loss. An infinitesimal rotation on a circle moves along the tangent. The first coordinate of the displayed arrow therefore has no first-order response to rotation, even though a larger finite rotation can eventually change it.",
      figure:{
  "kind": "grid",
  "label": "Project the loss gradient",
  "names": [
    "Along weight",
    "Across axis"
  ],
  "frames": [
    [
      [
        3,
        4
      ],
      [
        null,
        null
      ]
    ],
    [
      [
        3,
        4
      ],
      [
        0,
        4
      ]
    ],
    [
      [
        3,
        0
      ],
      [
        0,
        4
      ]
    ]
  ],
  "captions": [
    "The unconstrained gradient has a radial component of three and a sideward component of four.",
    "Removing the radial component leaves a tangent update for the direction.",
    "The magnitude parameter receives the radial component, while the directional parameter receives the tangent."
  ],
  "note": "Invented vector with magnitude equal to its raw norm, so the gradient’s common scale is one.",
  "rows": [
    "Radial",
    "Direction"
  ]
},
      after:"The magnitude gradient is 3, the projection of the loss gradient onto the current unit bearing. The split comes from the geometry of normalization, not a heuristic ranking of feature importance."
    },
    {heading:"What still stays live when the norm is detached?",
      page:5,ref:"§4.3 · Equation 11",
      text:"Using the same [3, 4] loss gradient, a detached norm means the backward computation treats the denominator as a constant. The directional gradient remains [3, 4] under our unit scale, instead of the projected [0, 4]. The next forward pass still recomputes the corrected column norm, so the output has its specified magnitude. The magnitude gradient itself is unchanged.\nA detach changes the calculation of derivatives while keeping the value of the norm available. First follow how the raw vector is divided by its current length. Then compare which arrows remain when the backward pass is allowed to change the denominator versus holding it constant.",
      figure:{
  "kind": "grid",
  "label": "Gradient graph choices",
  "names": [
    "First coord",
    "Second coord"
  ],
  "frames": [
    [
      [
        3,
        4
      ],
      [
        null,
        null
      ]
    ],
    [
      [
        3,
        4
      ],
      [
        0,
        4
      ]
    ],
    [
      [
        3,
        4
      ],
      [
        3,
        4
      ]
    ]
  ],
  "captions": [
    "The loss sends two coordinate gradients into the effective weight.",
    "With the norm connected, backpropagation projects the first coordinate away from the direction component.",
    "Detaching the norm retains both coordinate gradients in the approximation used for the directional update."
  ],
  "note": "The numerical gradient uses the guide’s invented vector. See Table 7 for the memory and quality ablation.",
  "rows": [
    "Loss grad",
    "Dir. grad"
  ]
},
      after:"The tested change reduced measured training memory in their LLaMA-7B and VL-BART implementations. It is a gradient approximation rather than a new definition of the forward layer."
    },
    {heading:"Measure rank and column magnitudes separately",
      page:6,ref:"§5.1 · Table 1",
      text:"Suppose a 1,000-by-1,000 layer gets a rank-eight LoRA update. The factors cost 16,000 parameters. Adding one trainable magnitude per output column raises that to 17,000 with DoRA. At rank four a DoRA layer still needs the 1,000 magnitudes, yielding 9,000 parameters. Halving rank therefore does not exactly halve the total.\nThe two factors at rank eight have 8,000 numbers each. The extra 1,000 numbers are a different kind of control and are retained at rank four. If the team counts only factors, the resulting estimate misses part of the training budget and the layer’s adaptation capability.",
      figure:{
  "kind": "bars",
  "label": "Toy layer parameters",
  "names": [
    "Factors",
    "Magnitudes"
  ],
  "frames": [
    [
      16000,
      0
    ],
    [
      16000,
      1000
    ],
    [
      8000,
      1000
    ]
  ],
  "captions": [
    "A rank-eight plain LoRA layer trains only the two factors.",
    "A rank-eight DoRA layer adds a thousand separately learned magnitude values.",
    "Rank four halves the direction budget but retains that same thousand-value magnitude vector."
  ],
  "note": "These counts are for one hypothetical square layer. Table 1 reports whole-model parameter shares."
},
      after:"In the LLaMA-7B experiments, half-rank DoRA scores 77.5 percent and full-rank DoRA 78.4 percent on average. The toy parameter count illustrates why trainable parameter ratios should use the exact configuration."
    },
    {heading:"When direction and magnitude target different modules",
      page:9,ref:"§5.6 · Table 6",
      text:"A training recipe can assign both updates to query and value matrices but adjust only scale in another matrix. Think of a toy key projection whose columns already point toward suitable features but whose responses are too weak. Giving it magnitude-only adaptation scales those responses without adding another pair of low-rank factors. If the features themselves are wrong, a direction update offers extra flexibility.\nA query projection helps form what an attention position looks for, key projections help it be matched, and value projections help supply the retrieved information. Changing only a projection’s column scales can be a cheaper adjustment when the associated patterns already work well.",
      figure:{
  "kind": "tokens",
  "label": "Pick modules to adapt",
  "names": [
    "Query",
    "Key",
    "Value",
    "Output"
  ],
  "frames": [
    [
      1,
      0,
      1,
      0
    ],
    [
      2,
      4,
      2,
      0
    ],
    [
      2,
      4,
      2,
      4
    ]
  ],
  "captions": [
    "Start by adapting directions for a limited subset of attention projections.",
    "Keep those flexible directions and let the key column magnitudes change too.",
    "Extend the cheaper magnitude-only behavior to another module if the task benefits."
  ],
  "note": "The module selections are schematic. Separate marks indicate different update types."
},
      after:"Table 6 examines this capacity trade-off by changing which matrices get trainable magnitude and directional parts. Rank is only one way to set a budget."
    }
  ]
};
