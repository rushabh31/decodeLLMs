export default {
  reading:{"title": "DoRA Project Page · Method Overview", "url": "https://nbasyl.github.io/DoRA-project-page/", "lesson": "Follow one weight column through the magnitude and direction branches in the overview. Our worked figures recombine a rotated column and compare the gradient with and without differentiation through normalization."},
  sections:[
    {heading:"A correction can rotate a column and keep its length",
      page:4,ref:"§4.1 · Equation 5",
      text:"Add [1, 0] to raw column [3, 4] and obtain [4, 4]. Its norm is √32 ≈ 5.66. Normalize to [0.707, 0.707] and apply the fixed five to get roughly [3.54, 3.54].",
      figure:{
 label:'Add to first entry',min:0,max:4,step:1,value:1,h:283,
 alt:'A raw direction walks rightward as the corresponding normalized weight rotates on a fixed-radius arc.',
 note:"The raw column and scalar update are invented.",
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
      after:"The updated output and raw column point in the same direction while their lengths differ. The raw delta changed the bearing, while the separate magnitude fixed the length."
    },
    {heading:"What differentiating a normalized vector removes",
      page:4,ref:"§4.2 · Equations 6–7",
      text:"A length-five vector points along x and has output gradient [3, 4]. Along the direction branch, full differentiation of the normalization removes radial movement. At magnitude equal to raw norm, the gradient entering the direction is [0, 4].",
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
    "Start from gradient [3, 4].",
    "Remove the component parallel to the column, retaining [0, 4].",
    "Compare the radial [3, 0] with the tangential [0, 4]."
  ],
  "note": "The equal-norm toy setup isolates the projection in the direction derivative.",
  "rows": [
    "Radial",
    "Direction"
  ]
},
      after:"The lost x component belongs to the radial change, which the magnitude parameter can learn. An infinitesimal turn in this case is tangent to the circle at the tip."
    },
    {heading:"What still stays live when the norm is detached?",
      page:5,ref:"§4.3 · Equation 11",
      text:"Detach the norm in backward and divide by a constant for purposes of differentiating. The toy direction gradient [3, 4] stays intact rather than becoming [0, 4]. Forward still normalizes the current raw vector before applying magnitude.",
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
    "Begin with the same incoming gradient [3, 4].",
    "Full normalization differentiation yields [0, 4].",
    "The detached-norm approximation retains [3, 4] at unit scale."
  ],
  "note": "Both backward choices use the same normalized forward value.",
  "rows": [
    "Loss grad",
    "Dir. grad"
  ]
},
      after:"Detaching changes the denominator’s derivative, not the number used to divide. The independent magnitude receives its normal gradient."
    },
    {heading:"Measure rank and column magnitudes separately",
      page:6,ref:"§5.1 · Table 1",
      text:"Two factors for a 1,000 × 1,000 rank-eight correction require 8,000 weights each. DoRA also needs 1,000 column magnitudes, giving 17,000. At rank four, the factor total becomes 8,000 and the magnitudes are still 1,000, giving 9,000.",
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
    "Rank-eight LoRA trains 16,000 factor weights.",
    "The extra magnitudes make rank-eight DoRA cost 17,000.",
    "Rank four with magnitudes costs 9,000."
  ],
  "note": "The counts are for the toy matrix and omit any other trainable components."
},
      after:"Halving the rank cuts only the factor part. The 1,000 magnitude parameters remain even when a smaller-rank setting uses far fewer directional values."
    },
    {heading:"When direction and magnitude target different modules",
      page:9,ref:"§5.6 · Table 6",
      text:"Give a query projection both direction and magnitude updates. For a key projection that already points toward relevant features, try changing only the magnitude. A second pair of direction factors becomes useful if the features need to change their relative weighting across coordinates.",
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
    "Choose the projections that will receive adaptation.",
    "Apply the directional update only where the recipe enables it.",
    "Include independent scale controls where the recipe permits them."
  ],
  "note": "The highlighted cells indicate which parameter types are adapted for illustrative modules."
},
      after:"A magnitude-only adaptation can change response strength with fewer parameters. It cannot supply a different direction by itself."
    }
  ]
};
