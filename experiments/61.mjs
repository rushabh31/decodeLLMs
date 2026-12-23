export default {
  heading:"Can five identical guesses beat a written record?",
  text:"Reveal up to five invented answers that all say 1910. Below them, the independent register says 1920. Count the model samples and the number of documentary sources separately.",
  figure:{
    label:'Samples to inspect',min:1,max:5,step:1,value:3,h:252,
    alt:"The model samples add more instances of the same date while the evidence from the register stays fixed.",
    note:"The archive and date are made up. Repeating the same answer tells us how consistent the writer is. Check the record to find out whether it is right.",
    draw(v,g){
      let svg=g.text(320,29,'Repeated answers to the same question',24);
      for(let i=0;i<5;i++){
        const x=104+i*108;
        svg+=g.rect(x-42,61,84,51,i<v?'#e6ddff':'#f6f5fb',8)
          +g.text(x,95,i<v?'1910':'·',25,i<v?'#6141c8':'#61667a');
      }
      return svg+g.rect(53,143,534,57,'#dceaff',10)+g.text(320,179,'Archive register: opened in 1920',25,'#235cb4')
        +g.text(320,239,'All sampled dates contradict the record',23,'#ba3863');
    },
    readout(v){return v+' of '+v+' samples say 1910. '+(v===1?'This one claim conflicts':'All '+v+' claims conflict')+' with the independent register.';}
  },
  after:"Five replies say 1910. They all came from one program. The register records 1920 and gives us a reason to correct all five."
};
