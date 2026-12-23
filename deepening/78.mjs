export default {
  reading:{
    title:'Pixtral 12B · Architecture and multiple-image examples',
    url:'https://mistral.ai/news/pixtral-12b/',
    lesson:'Compare the vision encoder and full model drawings. The sequence can isolate pictures while it encodes them, then the language decoder can compare details across pictures.'
  },
  sections:[
    {
      heading:'Keep attention inside one image while packing a batch',page:3,ref:'§2.2 · Figure 2',
      text:"In the mask, A1 and A2 belong to image A. B1 and B2 belong to image B. Select A2 and read along its row, where both A keys are available. Move to B1 and the visible cells jump to the other block. The flattened batch is shared but vision attention stays inside each image.",
      figure:{
        label:'Query patch',min:1,max:4,step:1,value:2,h:259,
        alt:'A thick outline moves through attention matrix rows. Only the two cells belonging to the same image are colored.',
        note:"This two-image mask is invented. Figure 2 documents the block-diagonal rule.",
        draw(v,g){
          let s=g.text(320,26,'Which key can this patch read?',25), names=['A1','A2','B1','B2'];
          for(let i=0;i<4;i++){
            s+=g.text(228+i*52,57,names[i],20)+g.text(160,94+i*43,names[i],20);
            for(let j=0;j<4;j++){
              const open=Math.floor(i/2)===Math.floor(j/2);
              s+=g.rect(204+j*52,66+i*43,48,39,open?(i===v-1?'#74c6b4':'#d1ebdf'):'#f0ebf7',5);
              if(i===v-1&&open)s+=g.circle(228+j*52,85+i*43,6,'#197f71');
            }
          }
          return s+g.rect(200,64+(v-1)*43,211,43,'none',5,'#6e50c4',3);
        },
        readout(v){
          const a=v<=2?'A':'B',b=v<=2?'B':'A';
          return a+(v%2===0?'2':'1')+' is the current query. It can attend to '+a+'1 and '+a+'2, while '+b+'1 and '+b+'2 are masked.';
        }
      },
      after:"A mask that left the A keys available from B1 would let unrelated pictures alter each other’s vision features. The decoder intentionally combines encoded pictures later in the generation context."
    },
    {
      heading:'Count a more expensive picture in a shared context',page:4,ref:'§2 · Figure 3',
      text:"The first grid has six columns and four rows. That means 24 patches, three break markers, and an end marker, totaling 28. Two columns and three rows make six patches, two breaks, and an end for nine. With eleven text tokens the input occupies 28 + 9 + 11 = 48 positions.\n\nThe reported decoder has a shared 128K context. Images, earlier text, and generated output all use positions in that budget.",
      figure:{
        label:'Input elements',kind:'shares',names:['First image','Second image','Text'],
        frames:[[28,0,0],[28,9,0],[28,9,11]],
        "captions": [
          "Image one adds 28 positions.",
          "Image two adds 9 more positions.",
          "The text adds 11 for 48 input positions."
        ],
        note:"The invented position count excludes extra prompt formatting."
      }
    },
    {
      heading:'Check two instructions across image turns',page:11,ref:'§5 · Figure 8',
      text:"The first turn names the bowl and wrap from the menu. The second supplies a receipt with prices and asks for a two-column table. A correct output carries both dish names across turns and pairs them with their corresponding numbers. Including a receipt item that failed the original condition would break that task.\n\nReading both images is only part of the evaluation. Check that the output preserves the eligibility condition and follows the latest requested format.",
      figure:{
        label:'Conversation state',kind:'tokens',names:['Menu','Names','Receipt','Prices','Table'],
        frames:[[2,4,0,0,0],[2,2,2,1,0],[2,2,2,2,4]],
        "captions": [
          "Name the two meals that qualify from the menu.",
          "Locate their prices in the receipt.",
          "Combine the evidence in a two-column table."
        ],
        note:"The menu and receipt are invented. Figure 8 illustrates instruction following through several images."
      }
    },
    {
      heading:'Recognize when flexible parsing becomes too generous',page:8,ref:'§4.3 · Table 5',
      text:"With the Qwen2-VL 7B replies held fixed, ChartQA goes from 41.2 at baseline to 73.8 at flexible levels 1 and 2, then 77.5 at level 3. When an expected ‘6’ can be matched inside ‘6000,’ the added credit need not reflect a correct answer.\n\nFor a robust extraction rule, distinguish harmless formatting from a string that happens to contain the answer’s characters.",
      figure:{
        label:'ChartQA parser',kind:'trace',names:['Baseline','Flexible 1','Flexible 2','Flexible 3'],
        frames:[[41.2,null,null,null],[41.2,73.8,73.8,null],[41.2,73.8,73.8,77.5]],
        "captions": [
          "The original extraction protocol gives 41.2.",
          "Flexible levels 1 and 2 each give 73.8.",
          "Flexible level 3 gives 77.5."
        ],
        note:"Table 5 gives the measured parser variants for the same outputs."
      }
    },
    {
      heading:'Interpret the vision-encoder ablation',page:8,ref:'§4.4 · Figure 6',
      text:"A tiny currency symbol is evidence for a receipt problem. Naming the main object in a natural photo asks for a different kind of detail. Figure 6 compares the Pixtral vision encoder and CLIPA with the Mistral-Nemo decoder initialized in common across short instruction-tuning runs. Pixtral has stronger document results and similar performance in the plotted natural-image comparison.\n\nA shared decoder makes the short comparison more directly about the vision encoder. The gain on one image task does not quantify gains on other forms of visual evidence.",
      figure:{
        label:'Evidence needed',kind:'tokens',names:['Page','Tiny text','Object','Compare'],
        frames:[[2,1,0,0],[2,2,1,0],[2,2,2,4]],
        "captions": [
          "A document question can hinge on fine text.",
          "Natural image recognition can rely on a much larger region.",
          "Compare the encoders under a common decoder setup."
        ],
        note:"The receipt and object questions are illustrative. Figure 6 provides the measured comparisons."
      }
    }
  ]
};
