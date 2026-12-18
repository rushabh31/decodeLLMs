export default {
  reading:{
    title:'Pixtral 12B · Architecture and multiple-image examples',
    url:'https://mistral.ai/news/pixtral-12b/',
    lesson:'Compare the vision encoder and full model drawings. The sequence can isolate pictures while it encodes them, then the language decoder can compare details across pictures.'
  },
  sections:[
    {
      heading:'Keep attention inside one image while packing a batch',page:3,ref:'§2.2 · Figure 2',
      text:"For efficient encoding, Pixtral can pack patches from multiple pictures into one attention input. A block-diagonal mask lets a patch read the other patches from its own picture. In an invented pack with two images of two patches each, select a query row and see which keys remain available. The decoder later receives the encoded pictures alongside the words.\nMove from the second patch to the third. This crosses from image A to image B, and the allowed keys move to the new block. Packing increases processing efficiency while the mask keeps unrelated images separated for that layer.",
      figure:{
        label:'Query patch',min:1,max:4,step:1,value:2,h:259,
        alt:'A thick outline moves through attention matrix rows. Only the two cells belonging to the same image are colored.',
        note:'This is a vision-encoder mask. It prevents attention across pictures within the encoder batch.',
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
      after:'Packing makes batching more efficient while keeping each image’s visual processing separate. Mixing information across images can happen at the later decoding stage.'
    },
    {
      heading:'Count a more expensive picture in a shared context',page:4,ref:'§2 · Figure 3',
      text:"A large picture consumes more patch positions than a small one. For an invented 6 by 4 patch grid, there are 24 patch tokens, three between-row markers, and one end marker, totaling 28. A second picture with a 2 by 3 grid contributes nine more positions. Within the same combined context window, earlier messages and eventual generated text must also fit.\nAdd the counts from the first and second images before including text. A larger image can claim more than one small picture in the example. That matters when a prompt needs to retain the original question and many turns alongside the photos.",
      figure:{
        label:'Input elements',kind:'shares',names:['First image','Second image','Text'],
        frames:[[28,0,0],[28,9,0],[28,9,11]],
        captions:['The wider toy image contributes 28 positions including row separators and one end marker.','The smaller image adds nine positions in the same decoder stream.','Eleven supplied text tokens raise the total to 48 positions before generation.'],
        note:'The toy count excludes other wrapper tokens. The report specifies a shared 128K token context for text and images.'
      }
    },
    {
      heading:'Check two instructions across image turns',page:11,ref:'§5 · Figure 8',
      text:"Figure 8 gives a qualitative example of multiple-image instruction following. In a toy task a menu photo identifies two vegetarian meals and a separate receipt lists their prices. The first user asks for meal names. The follow-up asks for a two-column table with prices. Correctness now depends on joining matching names from both images and using a table format rather than simply recalling one earlier price.\nThe last step requires agreement with what was already discovered about the meals. Check that the two names in the output table are drawn from the first image and each listed price from the second rather than losing one constraint.",
      figure:{
        label:'Conversation state',kind:'tokens',names:['Menu','Names','Receipt','Prices','Table'],
        frames:[[2,4,0,0,0],[2,2,2,1,0],[2,2,2,2,4]],
        captions:['From the first image, identify both vegetarian meals in the menu.','Use the receipt image to find prices for the same named dishes.','Combine the two sources and format the response into the requested columns.'],
        note:'The steps are derived from an invented conversation. The source figure illustrates transfer of constraints across several image inputs.'
      }
    },
    {
      heading:'Recognize when flexible parsing becomes too generous',page:8,ref:'§4.3 · Table 5',
      text:"The paper evaluates progressively looser response parsers. For ChartQA, Qwen2-VL 7B rises from 41.2 under the baseline parser to 73.8 in Flexible Level 1. The displayed 77.5 uses Flexible Level 3, which can mark a response containing “6000” right when the expected string is “6”. This makes the last setting a generous diagnostic upper bound rather than a fair estimate of semantic correctness.\nThe final gain in the plotted score comes from accepting a looser string match on the existing answers. A valid short equivalent may deserve credit, while a wrong longer number does not. The parser alone cannot always tell them apart.",
      figure:{
        label:'ChartQA parser',kind:'trace',names:['Baseline','Flexible 1','Flexible 2','Flexible 3'],
        frames:[[41.2,null,null,null],[41.2,73.8,73.8,null],[41.2,73.8,73.8,77.5]],
        captions:['The baseline scorer accepts responses consistent with its strict extraction protocol.','The first two flexible parsers give Qwen2-VL 7B a score of 73.8.','The broadest parser gives 77.5 and may credit incorrect substring matches.'],
        note:'All numbers are for the same model’s ChartQA answers. Differences reflect the parsing rule rather than a retrained model.'
      }
    },
    {
      heading:'Interpret the vision-encoder ablation',page:8,ref:'§4.4 · Figure 6',
      text:"The report compares its vision encoder with CLIPA while initializing the same Mistral-Nemo decoder in short-horizon instruction tuning experiments. A document question can depend on a tiny currency symbol, while a natural-image question can depend mostly on a large visible object. Figure 6 reports stronger document understanding with the Pixtral encoder in this comparison, with similar performance on the plotted natural-image task.\nA receipt question can demand very fine reading, while recognizing a single large object in a photo can succeed with coarser evidence. Holding the decoder constant for the compared runs helps attribute the measured difference to the vision choice under study.",
      figure:{
        label:'Evidence needed',kind:'tokens',names:['Page','Tiny text','Object','Compare'],
        frames:[[2,1,0,0],[2,2,1,0],[2,2,2,4]],
        captions:['A receipt question may depend on symbols that occupy just a few pixels.','A natural-image question can emphasize the visible object instead of fine text.','Compare encoders within matched decoder settings and inspect the task-specific results.'],
        note:'The pictured visual tasks are illustrative. The short runs isolate this design choice more directly than a leaderboard across full systems.'
      }
    }
  ]
};
