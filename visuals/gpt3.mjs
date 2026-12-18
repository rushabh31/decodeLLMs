// Appendix Table H.1. Eight model sizes per setting, ordered zero-, one-, then few-shot.
const measurements = {
  "HellaSwag acc": [33.7, 43.6, 51, 54.7, 62.8, 67.4, 70.9, 78.9, 33, 42.9, 50.5, 53.5, 61.9, 66.5, 70, 78.1, 33.5, 43.1, 51.3, 54.9, 62.9, 67.3, 71.3, 79.3],
  "LAMBADA acc": [42.7, 54.3, 60.4, 63.6, 67.1, 70.3, 72.5, 76.2, 22, 47.1, 52.6, 58.3, 61.1, 65.4, 69, 72.5, 22, 40.4, 63.2, 57, 78.1, 79.1, 81.3, 86.4],
  "LAMBADA ppl": [18.6, 9.09, 6.53, 5.44, 4.6, 4, 3.56, 3, 165, 11.6, 8.29, 6.46, 5.53, 4.61, 4.06, 3.35, 165, 27.6, 6.63, 7.45, 2.89, 2.56, 2.56, 1.92],
  "StoryCloze acc": [63.3, 68.5, 72.4, 73.4, 77.2, 77.7, 79.5, 83.2, 62.3, 68.7, 72.3, 74.2, 77.3, 78.7, 79.7, 84.7, 62.3, 70.2, 73.9, 76.1, 80.2, 81.2, 83, 87.7],
  "NQs acc": [0.64, 1.75, 2.71, 4.4, 6.01, 5.79, 7.84, 14.6, 1.19, 3.07, 4.79, 5.43, 8.73, 9.78, 13.7, 23, 1.72, 4.46, 7.89, 9.72, 13.2, 17, 21, 29.9],
  "TriviaQA acc": [4.15, 7.61, 14, 19.7, 31.3, 38.7, 41.8, 64.3, 4.19, 12.9, 20.5, 26.5, 35.9, 44.4, 51.3, 68, 6.96, 16.3, 26.5, 32.1, 42.3, 51.6, 57.5, 71.2],
  "WebQs acc": [1.77, 3.2, 4.33, 4.63, 7.92, 7.73, 8.22, 14.4, 2.56, 6.2, 8.51, 9.15, 14.5, 15.1, 19, 25.3, 5.46, 12.6, 15.9, 19.6, 24.8, 27.7, 33.5, 41.5],
  "Ro→En 16 BLEU-mb": [2.08, 2.71, 3.09, 3.15, 16.3, 8.34, 20.2, 19.9, 0.55, 15.4, 23, 26.3, 30.6, 33.2, 35.6, 38.6, 1.25, 20.7, 25.8, 29.2, 33.1, 34.8, 37, 39.5],
  "Ro→En 16 BLEU-sb": [2.39, 3.08, 3.49, 3.56, 16.8, 8.75, 20.8, 20.9, 0.65, 15.9, 23.6, 26.8, 31.3, 34.2, 36.7, 40, 1.4, 21.3, 26.6, 30.1, 34.3, 36.2, 38.4, 41.3],
  "En→Ro 16 BLEU-mb": [2.14, 2.65, 2.53, 2.5, 3.46, 4.24, 5.32, 14.1, 0.35, 3.3, 7.89, 8.72, 13.2, 15.1, 17.3, 20.6, 1.25, 5.9, 9.33, 10.7, 14.3, 16.3, 18, 21],
  "En→Ro 16 BLEU-sb": [2.61, 3.11, 3.07, 3.09, 4.26, 5.31, 6.43, 18, 0.55, 3.9, 9.15, 10.3, 15.7, 18.2, 20.8, 24.9, 1.64, 7.4, 10.9, 12.9, 17.2, 19.6, 21.8, 25.8],
  "Fr→En 14 BLEU-mb": [1.81, 2.53, 3.47, 3.13, 20.6, 15.1, 21.8, 21.2, 1.28, 15.9, 23.7, 26.3, 29, 30.5, 30.2, 33.7, 4.98, 25.5, 28.5, 31.1, 33.7, 34.9, 36.6, 39.2],
  "Fr→En 14 BLEU-sb": [2.29, 2.99, 3.9, 3.6, 21.2, 15.5, 22.4, 21.9, 1.5, 16.3, 24.4, 27, 30, 31.6, 31.4, 35.6, 5.3, 26.2, 29.5, 32.2, 35.1, 36.4, 38.3, 41.4],
  "En→Fr 14 BLEU-mb": [1.74, 2.16, 2.73, 2.15, 15.1, 8.82, 12, 25.2, 0.49, 8, 14.8, 15.9, 20.3, 23.3, 24.9, 28.3, 4.08, 14.5, 19.3, 21.5, 24.9, 27.3, 29.5, 32.6],
  "En→Fr 14 BLEU-sb": [2.44, 2.75, 3.54, 2.82, 19.3, 11.4, 15.3, 31.3, 0.81, 10, 18.2, 19.3, 24.7, 28.3, 30.1, 34.1, 5.31, 18, 23.6, 26.1, 30.3, 33.3, 35.5, 39.9],
  "De→En 16 BLEU-mb": [2.06, 2.87, 3.41, 3.63, 21.5, 17.3, 23, 27.2, 0.83, 16.2, 22.5, 24.7, 28.2, 30.7, 33, 30.4, 3.25, 22.7, 26.2, 29.2, 32.7, 34.8, 37.3, 40.6],
  "De→En 16 BLEU-sb": [2.39, 3.27, 3.85, 4.04, 22.5, 18.2, 24.4, 28.6, 0.93, 17.1, 23.4, 25.8, 29.2, 31.9, 34.5, 32.1, 3.6, 23.8, 27.5, 30.5, 34.1, 36.5, 39.1, 43],
  "En→De 16 BLEU-mb": [1.7, 2.27, 2.31, 2.43, 12.9, 8.66, 10.4, 24.6, 0.5, 7, 12.9, 13.1, 18.3, 20.9, 22.5, 26.2, 3.42, 12.3, 15.4, 17.1, 20.9, 23, 26.6, 29.7],
  "En→De 16 BLEU-sb": [2.09, 2.65, 2.75, 2.92, 13.7, 9.36, 11, 25.3, 0.54, 7.4, 13.4, 13.4, 18.8, 21.7, 23.3, 27.3, 3.78, 12.9, 16.1, 17.7, 21.7, 24.1, 27.7, 30.9],
  "Winograd acc": [66.3, 72.9, 74.7, 76.9, 82.4, 85.7, 87.9, 88.3, 63.4, 68.5, 72.9, 76.9, 82.4, 84.6, 86.1, 89.7, 63.4, 67.4, 73.6, 76.9, 84.3, 85.4, 82.4, 88.6],
  "Winogrande acc": [52, 52.1, 57.4, 58.7, 62.3, 64.5, 67.9, 70.2, 51.3, 53, 58.3, 59.1, 61.7, 65.8, 66.9, 73.2, 51.3, 52.6, 57.5, 59.1, 62.6, 67.4, 70, 77.7],
  "PIQA acc": [64.6, 70.2, 72.9, 75.1, 75.6, 78, 78.5, 81, 64.3, 69.3, 71.8, 74.4, 74.3, 76.3, 77.8, 80.5, 64.3, 69.4, 72, 74.3, 75.4, 77.8, 79.9, 82.3],
  "ARC (Challenge) acc": [26.6, 29.5, 31.8, 35.5, 38, 41.4, 43.7, 51.4, 25.5, 30.2, 31.6, 36.4, 38.4, 41.5, 43.1, 53.2, 25.5, 28.4, 32.3, 36.7, 39.5, 43.7, 44.8, 51.5],
  "ARC (Easy) acc": [43.6, 46.5, 53, 53.8, 58.2, 60.2, 63.8, 68.8, 42.7, 48.2, 54.6, 55.9, 60.3, 62.6, 66.8, 71.2, 42.7, 51, 58.1, 59.1, 62.1, 65.8, 69.1, 70.1],
  "OpenBookQA acc": [35.6, 43.2, 45.2, 46.8, 53, 50.4, 55.6, 57.6, 37, 39.8, 46.2, 46.4, 53.4, 53, 55.8, 58.8, 37, 43.6, 48, 50.6, 55.6, 55.2, 60.8, 65.4],
  "Quac f1": [21.2, 26.8, 31, 30.1, 34.7, 36.1, 38.4, 41.5, 21.1, 26.9, 31.9, 32.3, 37.4, 39, 40.6, 43.4, 21.6, 27.6, 32.9, 34.2, 38.2, 39.9, 40.9, 44.3],
  "RACE-h acc": [35.2, 37.9, 40.1, 40.9, 42.4, 44.1, 44.6, 45.5, 34.3, 37.7, 40, 42, 43.8, 44.3, 44.6, 45.9, 34.3, 37, 40.4, 41.4, 42.3, 44.7, 45.1, 46.8],
  "RACE-m acc": [42.1, 47.2, 52.1, 52.3, 54.7, 54.4, 56.7, 58.4, 42.3, 47.3, 51.7, 55.2, 56.1, 54.7, 56.9, 57.4, 42.3, 47, 52.7, 53, 55.6, 55.4, 58.1, 58.1],
  "SQuADv2 em": [22.6, 32.8, 33.9, 43.1, 43.6, 45.4, 49, 52.6, 25.1, 37.5, 37.9, 47.9, 47.9, 51.1, 56, 60.1, 27.5, 40.5, 39.2, 53.5, 50, 56.6, 62.6, 64.9],
  "SQuADv2 f1": [28.3, 40.2, 41.4, 50.3, 51, 52.7, 56.3, 59.5, 30.1, 43.6, 44.1, 54, 54.1, 57.1, 61.8, 65.4, 32.1, 45.5, 44.9, 58.7, 55.9, 62.1, 67.7, 69.8],
  "CoQA f1": [34.5, 55, 61.8, 65.3, 71.1, 72.8, 76.3, 81.5, 30.6, 52.1, 61.6, 66.1, 71.8, 75.1, 77.9, 84, 31.1, 52, 62.7, 66.8, 73.2, 77.3, 79.9, 85],
  "DROP f1": [9.4, 13.6, 14.4, 16.4, 19.7, 17, 24, 23.6, 11.7, 18.1, 20.9, 23, 26.4, 27.3, 29.2, 34.3, 12.9, 18.7, 24, 25.6, 29.7, 29.7, 32.3, 36.5],
  "BoolQ acc": [49.7, 60.3, 58.9, 62.4, 67.1, 65.4, 66.2, 60.5, 52.6, 61.7, 60.4, 63.7, 68.4, 68.7, 69, 76.7, 43.1, 60.6, 62, 64.1, 70.3, 70, 70.2, 77.5],
  "CB acc": [0, 32.1, 8.93, 19.6, 19.6, 28.6, 19.6, 46.4, 55.4, 53.6, 53.6, 48.2, 57.1, 33.9, 55.4, 64.3, 42.9, 58.9, 53.6, 69.6, 67.9, 60.7, 66.1, 82.1],
  "CB f1": [0, 29.3, 11.4, 17.4, 22.4, 25.1, 20.3, 42.8, 60.1, 39.8, 45.6, 37.5, 45.7, 28.5, 44.6, 52.5, 26.1, 40.4, 32.6, 48.3, 45.7, 44.6, 46, 57.2],
  "Copa acc": [66, 68, 73, 77, 76, 80, 84, 91, 62, 64, 66, 74, 76, 82, 86, 87, 67, 64, 72, 77, 83, 83, 86, 92],
  "RTE acc": [47.7, 49.8, 48.4, 56, 46.6, 55.2, 62.8, 63.5, 53.1, 47.3, 49.5, 49.5, 54.9, 54.9, 56.3, 70.4, 52.3, 48.4, 46.9, 50.9, 56.3, 49.5, 60.6, 72.9],
  "WiC acc": [0, 0, 0, 0, 0, 0, 0, 0, 50, 50.3, 50.3, 49.2, 49.4, 50.3, 50, 48.6, 49.8, 55, 53, 53, 51.6, 53.1, 51.1, 55.3],
  "WSC acc": [59.6, 56.7, 65.4, 61.5, 66.3, 60.6, 64.4, 65.4, 58.7, 58.7, 60.6, 62.5, 66.3, 60.6, 66.3, 69.2, 58.7, 60.6, 54.8, 49, 62.5, 67.3, 75, 75],
  "MultiRC acc": [4.72, 9.65, 12.3, 13.6, 14.3, 18.4, 24.2, 27.6, 4.72, 9.65, 12.3, 13.6, 14.3, 18.4, 24.2, 27.6, 6.09, 11.8, 16.8, 20.8, 24.7, 23.8, 25, 32.5],
  "MultiRC f1a": [57, 59.7, 60.4, 59.9, 60, 64.5, 71.4, 72.9, 57, 59.7, 60.4, 59.9, 60, 64.5, 71.4, 72.9, 45, 55.9, 64.2, 65.4, 69.5, 66.4, 69.3, 74.8],
  "ReCoRD acc": [70.8, 78.5, 82.1, 84.1, 86.2, 88.6, 89, 90.2, 69.8, 77, 80.7, 83, 85.9, 88, 88.8, 90.2, 69.8, 77.2, 81.3, 83.1, 86.6, 87.9, 88.9, 89],
  "ReCoRD f1": [71.9, 79.2, 82.8, 85.2, 87.3, 89.5, 90.4, 91, 70.7, 77.8, 81.6, 83.9, 86.8, 88.8, 89.7, 91.2, 70.7, 77.9, 82.1, 84, 87.5, 88.8, 89.8, 90.1],
  "SuperGLUE average": [40.6, 47.4, 46.8, 49.6, 50.1, 52.3, 54.4, 58.2, 54.4, 55.1, 56.7, 57.8, 61.2, 59.7, 64.3, 68.9, 50.2, 56.2, 56.8, 60, 64.3, 63.6, 66.9, 73.2],
  "ANLI R1 acc": [33.4, 34.2, 33.4, 33.4, 34.2, 32.3, 33.2, 34.6, 32.1, 31.6, 31.9, 34.6, 30.6, 31.6, 32.7, 32, 32.1, 32.5, 30.9, 32.5, 33.5, 33.1, 33.3, 36.8],
  "ANLI R2 acc": [33.2, 31.9, 33.3, 33.3, 33.8, 33.5, 33.5, 35.4, 35.7, 33.7, 33.2, 32.7, 32.7, 33.9, 33.9, 33.9, 35.7, 33.8, 32.1, 31.4, 32.6, 33.3, 32.6, 34],
  "ANLI R3 acc": [33.6, 34, 33.8, 33.4, 35.3, 34.8, 34.4, 34.5, 35, 32.6, 33, 33.9, 34.1, 33.1, 32.5, 35.1, 35, 34.4, 35.1, 36, 32.7, 33.9, 34.5, 40.2],
  "2D+ acc": [0.7, 0.65, 0.7, 0.85, 1.1, 2.54, 15.4, 76.9, 2, 0.55, 3.15, 4, 12.1, 19.6, 73, 99.6, 2, 4.1, 3.5, 4.5, 8.9, 11.9, 55.5, 100],
  "2D- acc": [1.25, 1.25, 1.25, 1.25, 1.6, 7.6, 12.6, 58, 1.15, 0.95, 1.45, 1.95, 3.85, 11.5, 44.6, 86.4, 1.15, 1.45, 2.25, 2.7, 7.35, 13.6, 52.4, 98.9],
  "3D+ acc": [0.1, 0.1, 0.05, 0.1, 0.1, 0.25, 1.4, 34.2, 0.15, 0, 0.1, 0.3, 0.45, 0.95, 15.4, 65.5, 0.15, 0.45, 0.3, 0.55, 0.75, 0.9, 8.4, 80.4],
  "3D- acc": [0.05, 0.05, 0.05, 0.05, 0.05, 0.45, 1.35, 48.3, 0.05, 0.15, 0.25, 0.3, 0.55, 1.6, 6.15, 78.7, 0.05, 0.1, 0.15, 0.35, 0.65, 1.05, 9.2, 94.2],
  "4D+ acc": [0.05, 0.05, 0, 0, 0.05, 0.05, 0.15, 4, 0, 0, 0.1, 0, 0, 0.1, 0.8, 14, 0, 0.05, 0.05, 0, 0.15, 0.15, 0.4, 25.5],
  "4D- acc": [0, 0, 0, 0, 0, 0, 0.1, 7.5, 0, 0, 0, 0, 0.05, 0, 0.5, 14, 0, 0.05, 0, 0, 0.1, 0.05, 0.4, 26.8],
  "5D+ acc": [0, 0, 0, 0, 0, 0, 0, 0.65, 0, 0, 0, 0, 0, 0, 0.05, 3.45, 0, 0, 0, 0, 0, 0, 0.05, 9.3],
  "5D- acc": [0, 0, 0, 0, 0, 0, 0, 0.8, 0, 0, 0, 0, 0, 0, 0.05, 3.75, 0, 0, 0, 0, 0, 0, 0, 9.9],
  "2Dx acc": [2.2, 2.25, 2.65, 2.1, 2.55, 5.8, 6.15, 19.8, 1.35, 2.35, 3.35, 2.35, 4.75, 9.15, 11, 27.4, 1.35, 2.9, 2.7, 2.85, 4.25, 6.1, 7.05, 29.2],
  "1DC acc": [1.25, 2.95, 2.75, 0.05, 0.3, 2.35, 0.75, 9.75, 1.9, 2.8, 2.85, 3.65, 6.45, 9.15, 8.2, 14.3, 1.7, 2.15, 3.9, 5.75, 6.2, 7.6, 9.95, 21.3],
  "Cycled Letters acc": [0.62, 0.71, 2.85, 0, 0.63, 1.35, 2.58, 3.66, 1.67, 4.36, 5.68, 6.46, 6.25, 9.41, 15.1, 21.7, 4.63, 9.27, 10.7, 14.5, 16.7, 21.9, 27.7, 37.9],
  "Anagrams 1 acc": [0.1, 0.14, 0.4, 0, 0.27, 0.69, 1.16, 2.28, 0.21, 0.61, 1.12, 1.27, 1.6, 2.72, 3.72, 8.62, 0.5, 1.27, 2.13, 3.05, 3.81, 5.49, 8.38, 15.1],
  "Anagrams 2 acc": [0.81, 1.21, 2.69, 0.01, 1.71, 3.75, 4.53, 8.91, 1.19, 2.62, 4.7, 4.77, 6.97, 10.2, 14.6, 25.9, 1.94, 4.8, 7.59, 9.87, 12.6, 18.9, 25.6, 39.7],
  "Symbol Insertion acc": [0, 0, 0.1, 0, 0.05, 0.42, 0.89, 8.26, 0.03, 0.05, 0.57, 1.18, 1.67, 3.46, 6.62, 45.4, 0.11, 0.28, 2.19, 4.18, 6.61, 11, 27.3, 67.2],
  "Reversed Words acc": [0, 0.01, 0.01, 0.01, 0.02, 0.03, 0.03, 0.09, 0.02, 0.01, 0.01, 0, 0.05, 0.07, 0.11, 0.48, 0, 0.05, 0, 0.17, 0.24, 0.3, 0.42, 0.44],
  "SAT Analogies acc": [35.6, 39, 45.2, 44.1, 50, 49.2, 52.7, 53.7, 30.5, 41.2, 43.1, 46.5, 55.1, 54.3, 53.5, 59.1, 30.5, 40.4, 42.8, 40.6, 48.4, 51.9, 53.5, 65.2],
};

// Embed only authored figure data in the functions the reader serializes.
function bindData(renderer, data, args) {
  return Function(`return (${args}) => (${renderer.toString()})(${args}, ${JSON.stringify(data)})`)();
}

function drawScores(v, g, cases) {
  const {text,line,path,circle}=g;
  const [title,metric,values]=cases[v-1];
  const x=i=>92+69*i;
  const high=Math.ceil(Math.max(...values)/10)*10 || 10;
  const y=n=>193-134*n/high;
  let svg=text(320,34,`${title} · ${metric}`,23)+line(79,193,589,193)+line(79,193,79,57);
  for(const n of [0, high/2, high]) {
    if(n)svg+=line(79,y(n),588,y(n),'#e1dced',1.5);
    svg+=text(68,y(n)+6,String(n),19,'#686982',650,'end');
  }
  const legend=[['Zero-shot','#285db5'],['One-shot','#00796e'],['Few-shot','#6746ce']];
  for(const [j,[label,ink]] of legend.entries()) {
    const scores=values.slice(8*j,8*j+8);
    svg+=path(scores.map((n,i)=>`${i?'L':'M'}${x(i)} ${y(n)}`).join(' '),ink,3.2);
    for(const [i,n] of scores.entries())svg+=circle(x(i),y(n),i===7?6:3.5,'#fff',ink,2.5);
    const legX=53+198*j;
    svg+=circle(legX,248,6,ink)+text(legX+14,255,label,21,ink,650,'start');
  }
  for(const [i,label] of [[0,'125M'],[2,'760M'],[4,'2.7B'],[6,'13B'],[7,'175B']]) svg+=text(x(i),223,label,19,'#686982');
  return svg;
}

function readScores(v,cases) {
  const [title,metric,values]=cases[v-1];
  return `${title} at 175B · ${values[7]} zero-shot, ${values[15]} one-shot, ${values[23]} few-shot`;
}

function scores(section, refs, label, entries, note) {
  const data=entries.map(([key,title,metric='accuracy'])=>[title,metric,measurements[key]]);
  return {
    section, refs, label, min:1, max:data.length, step:1, value:1, h:268,
    alt:`Switch ${label.toLowerCase()} and compare zero-, one-, and few-shot scores across the eight GPT-3 model sizes.`,
    note:`${note} Points use the regular evaluation columns of Appendix Table H.1. Horizontal steps select model sizes, and the vertical scale changes with the metric and case.`,
    draw:bindData(drawScores,data,'v, g'), readout:bindData(readScores,data,'v')
  };
}

const promptPages = [50,51,51,52,52,52,52,53,53,53,53,53,53,54,54,54,55,55,55,56,56,56,56,56,57,57,57,58,58,58,59,59,59,59,60,60,60,60,60,60,61,61,61,61,61,61,61,61,62,62,62];
function drawPrompt(v,g,cases) {
  const {text,rect,tag,line,circle,flow}=g;
  const [number,name,lines,answer]=cases[v-1];
  const math=number>=42;
  const language=number>=36&&!math;
  const letters=[19,22,23,26,27].includes(number);
  const candidate=lines.findIndex(row=>/A\..+B\./.test(row));
  const options=candidate>=0?lines[candidate].split(/\s{2,}/):[];
  const chosen=options.findIndex(option=>option.slice(3).toLowerCase().startsWith(answer.toLowerCase()));
  const span=options.length?552/options.length:0;
  const category=math?'Number':language?'Translation':letters?'Letter order':candidate>=0?'Choice':number===29||number===30||number===31||number===32||[2,7,10,15].includes(number)?'Label':'Completion';
  let svg=text(23,33,name,26,'#202238',750,'start')+text(615,33,`G.${number}`,21,'#686982',650,'end');
  const end=92+35*lines.length;
  svg+=rect(22,51,596,end-47,'#eef0f8',12)+text(41,80,'Prompt prefix',20,'#285db5',700,'start');
  for(const [i,row] of lines.entries()) {
    const y=103+i*35;
    if(i===candidate){
      for(const [j,option] of options.entries()) {
        const active=j===chosen;
        svg+=rect(39+j*span,y-12,span-5,31,active?'#c8f2e6':'#fff',6)+text(51+j*span,y+10,option,options.length>2?17:19,active?'#00796e':'#202238',650,'start');
      }
    } else {
      const ink=i===lines.length-1?'#6746ce':'#202238';
      const width=Math.min(558,25+row.length*10.1);
      svg+=rect(39,y-12,width,31,i===lines.length-1?'#e6ddff':'#fff',6)+text(49,y+10,row,row.length>54?18:20,ink,650,'start');
    }
  }
  const sourceX=chosen>=0?39+(chosen+0.5)*span:Math.max(110,Math.min(419,45+lines[lines.length-1].length*5));
  const targetY=242;
  svg+=flow(sourceX,end+7,173,targetY-5,'#00796e');
  svg+=rect(22,targetY,596,54,'#c8f2e6',10)+text(41,275,category,20,'#00796e',750,'start');
  if(math||letters){
    for(const [i,char] of [...answer].entries()) svg+=tag(201+i*38,269,char,'#fff','#00796e',32,36,23);
  } else svg+=text(187,275,answer,23,'#00796e',700,'start');
  const lx=320-(cases.length-1)*13;
  svg+=line(lx,322,640-lx,322,'#dfd8ed',2);
  for(let i=0;i<cases.length;i++)svg+=circle(lx+26*i,322,i===v-1?8:4,i===v-1?'#6746ce':'#b9add5');
  return svg;
}
function readPrompt(v,cases) {
  const [number,name,lines,answer,why]=cases[v-1];
  return `${name} · ${why}`;
}
function prompts(section,label,cases,note) {
  return {
    section,label,refs:cases.map(([n])=>[`G.${n}`,promptPages[n-1]]),min:1,max:cases.length,step:1,value:1,h:342,
    alt:'Select a task to see a concrete, original example of the input prefix and the intended answer format.',
    note:`${note} The examples use new wording and toy content to show the formats of the cited Appendix G panels.`,
    draw:bindData(drawPrompt,cases,'v, g'),readout:bindData(readPrompt,cases,'v')
  };
}

const architecture = {
  section:1, refs:[['2.2',9],['3.1',11]], label:'View of model scaling', min:1,max:3,step:1,value:1,h:255,
  alt:'Switch between training budget, qualitative validation performance over compute, and full versus local attention.',
  note:'Figure 2.2 compares training compute across model families. Figure 3.1 compares held-out loss. The curves here are schematic and the compute examples are rounded from the paper.',
  readout:v=>['Training compute · 2.7B GPT-3 and RoBERTa-Large use about 50 PF-days','Validation loss · more compute lowers the best observed loss','Architecture · causal full and local blocks alternate'][v-1],
  draw:(v,g)=>{
    const {text,line,rect,path,circle}=g;
    if(v===3){
      let svg=text(320,31,'Which earlier tokens can the last token see?',25);
      for(const [row,wide] of [true,false].entries()){
        const y=82+row*76;
        svg+=text(23,y+8,wide?'Full':'Local',23,'#6746ce',650,'start');
        for(let i=0;i<10;i++) svg+=rect(146+i*45,y-15,33,31,i===9?'#6746ce':wide||i>=6?'#c8f2e6':'#efedf5',5);
      }
      return svg+text(320,234,'The last square marks the current token',22,'#686982');
    }
    if(v===1){
      let svg=text(320,32,'Approximate training compute',25);
      for(const [i,[name,value]] of [['RoBERTa-Large','≈ 50 PF-days'],['GPT-3 · 2.7B','≈ 50 PF-days'],['GPT-3 · 175B','≈ 3,640 PF-days']].entries()){
        const y=60+i*52;svg+=rect(24,y,590,42,i===2?'#e6ddff':'#efedf5',8)+text(43,y+26,name,23,'#202238',650,'start')+text(594,y+26,value,23,'#6746ce',700,'end');
      }
      return svg+text(320,241,'PF-days measure total numerical work',22,'#686982');
    }
    let svg=text(320,32,'Validation loss across training budgets',24)+line(80,188,578,188)+line(80,188,80,55);
    for(const [i,ink] of ['#285db5','#00796e','#6746ce'].entries())svg+=path(`M${92+i*45} ${57+i*9} q35 68 83 76 t${116+i*27} ${16+i*8}`,ink,4);
    svg+=path('M121 126 Q237 163 543 182','#b52e62',2.5);
    return svg+text(320,223,'More training compute →',22)+text(320,248,'Lower loss means better next-token predictions',20,'#686982');
  }
};

const patterns = {
  section:1, refs:[['1.2',4],['1.3',5]], label:'In-context learning comparison', min:1,max:2,step:1,value:1,h:255,
  alt:'Compare schematic learning trajectories across example counts or model size.',
  note:'Figure 1.2 tests symbol removal with and without a task description. Figure 1.3 aggregates 42 accuracy-denominated tasks. The paths show qualitative trends from those plots.',
  readout:v=>v===1?'Symbol removal · more examples help the largest model much more':'Benchmark average · few-shot scaling is steeper than zero-shot',
  draw:(v,g)=>{
    const {text,line,path,circle}=g;
    const symbol=v===1;
    let svg=text(320,32,symbol?'Remove inserted symbols':'Accuracy across many tasks',26)+line(81,181,573,181)+line(81,181,81,52);
    const shapes=symbol?['M88 175 Q219 173 572 168','M88 170 Q233 148 572 125','M88 151 Q223 74 572 59']:['M88 164 Q245 150 572 115','M88 171 Q284 154 572 91','M88 171 Q266 143 572 60'];
    const legends=symbol?['1.3B','13B','175B']:['Zero-shot','One-shot','Few-shot'];
    for(const [i,ink] of ['#285db5','#00796e','#6746ce'].entries()){
      if(symbol)svg+=path(['M88 177 Q190 174 311 174','M88 177 Q190 159 311 151','M88 171 Q190 126 311 100'][i],ink,1.4);
      svg+=path(shapes[i],ink,4)+circle(56+i*200,238,6,ink)+text(72+i*200,245,legends[i],22,ink,650,'start');
    }
    return svg+text(320,212,symbol?'Thin paths omit the instruction':'Larger models →',22,'#686982');
  }
};

const sampling = {
  section:2, refs:[], label:'Training source', min:1,max:5,step:1,value:1,h:230,
  alt:'Choose a training corpus to compare its share of the sample mix and the number of equivalent passes.',
  note:'Table 2.2 figures, as rounded by the authors. Available corpus size, sampling weight and equivalent passes measure different things.',
  readout:v=>['Filtered Common Crawl · 410B available tokens','WebText2 · 19B available tokens','Books1 · 12B available tokens','Books2 · 55B available tokens','Wikipedia · 3B available tokens'][v-1],
  draw:(v,g)=>{
    const {text,rect}=g;
    const [name,pct,epoch]=[['Common Crawl',60,0.44],['WebText2',22,2.9],['Books1',8,1.9],['Books2',8,0.43],['Wikipedia',3,3.4]][v-1];
    let svg=text(320,32,name,26);
    for(const [i,[label,value,f,ink]] of [['Fraction of draws',`${pct}%`,pct/100,'#285db5'],['Equivalent passes',String(epoch),epoch/4,'#6746ce']].entries()){
      const y=61+i*77;
      svg+=text(25,y+19,label,23,ink,700,'start')+text(611,y+20,value,24,ink,700,'end')+rect(25,y+30,586,19,'#efedf5',6)+rect(25,y+30,586*f,19,ink,6);
    }
    return svg;
  }
};

const settings = {
  section:3,refs:[['1.1',3],['2.1',7]],label:'How the task is specified',min:1,max:4,step:1,value:1,h:250,
  alt:'Comparing fine-tuning with zero-, one-, and few-shot prompting separates weight updates from examples shown in the input.',
  note:'New schematic for Figures 1.1 and 2.1. The toy task converts distances from kilometers to meters. Pretraining precedes all four cases.',
  readout:v=>['Fine-tuning updates model weights','Zero-shot uses an instruction only','One-shot adds one worked example','Few-shot places several examples before the query'][v-1],
  draw:(v,g)=>{
    const {text,tag,rect,flow}=g;
    const tune=v===1;
    let svg=text(320,33,['Fine-tune for this task','Zero-shot','One-shot','Few-shot'][v-1],25)+tag(320,79,tune?'Examples update the model':'Pretrained weights stay fixed',tune?'#ffe1bd':'#e6ddff',tune?'#c34e0e':'#6746ce',366,40,23);
    if(v>=3){svg+=tag(v===4?199:320,135,'2 km → 2,000 m','#dceaff','#285db5',213,41,22);if(v===4)svg+=tag(441,135,'4 km → 4,000 m','#dceaff','#285db5',213,41,22);}
    else svg+=text(320,143,tune?'Practice on labeled conversions':'Convert kilometers to meters.',23);
    return svg+flow(320,158,320,184)+tag(320,215,'5 km → ?','#c8f2e6','#00796e',220,46,25);
  }
};

const promptDecks = [
  prompts(3,'Multiple-choice and completion case',[
    [1,'RACE · high school',['The clock stopped when its battery ran out.','What most likely made it stop?','A. A dead battery    B. A bell rang'], 'A dead battery','Likelihood of each option is adjusted by its likelihood after a generic Answer prefix.'],
    [3,'RACE · middle school',['Ada wore boots because the path was muddy.','Why did Ada wear boots?','A. Heat    B. Mud'], 'Mud','Scores options after a supplied passage and uses the same answer-prior adjustment.'],
    [4,'PIQA',['How could you keep an outdoor note dry?','A. Seal it in a bag    B. Soak it in water'], 'Seal it in a bag','Select the practical solution to a physical goal.'],
    [5,'COPA',['The vase fell off the shelf.','What happened as a result?','A. It became heavier    B. It broke'], 'It broke','Select the more plausible cause or effect of a given event.'],
    [8,'OpenBookQA',['Which object would most readily conduct heat?','A. A metal spoon    B. A wooden spoon'], 'A metal spoon','Score factual choices, with a generic answer prior applied.'],
    [9,'HellaSwag',['A chef cracks eggs into a bowl.','A. She whisks them.    B. The bowl floats away.'], 'She whisks them.','Rank alternative next events after the opening situation.'],
    [11,'ARC · Challenge',['Where do plant roots mainly absorb water?','A. Sunlight    B. Air pockets    C. Soil'], 'Soil','Compare science-answer options with the answer-prior correction.'],
    [12,'SAT analogies',['Thermometer is to temperature as …','A. Scale is to mass    B. Scale is to color'], 'Scale is to mass','Match the relationship across word pairs using candidate scores.'],
    [16,'ARC · Easy',['Which is a source of light?','A. A lit candle    B. A lump of clay'], 'A lit candle','Use the same science question format on the easier split.'],
    [17,'StoryCloze',['Lee planted seeds and watered them daily.','A. Seedlings grew.    B. Snow filled the kitchen.'], 'Seedlings grew.','Select the ending that fits the preceding story.'],
    [21,'LAMBADA',['Mina zipped up her coat to block the cold.','Before leaving she reached for her ___. →'], 'scarf','Demonstrations in one- and few-shot turn the last word into an explicit blank.']
  ],'Follow how prompts turn situations and candidate answers into language-model continuations.'),
  prompts(3,'Inference and reference case',[
    [2,'ANLI · Round 2',['Premise: The library remains closed on Tuesdays.','Hypothesis: It is open every day.','Does the premise support the hypothesis?'], 'False','A contradiction can be scored as the word False.'],
    [7,'ANLI · Round 1',['Premise: Dana finished her first marathon.','Hypothesis: Dana owns a bicycle.','Does the premise support the hypothesis?'], 'Neither','The premise does not decide the hypothesis.'],
    [10,'ANLI · Round 3',['Premise: Only the north door was unlocked.','Hypothesis: All other doors were locked.','Does the premise support the hypothesis?'], 'True','The same response format faces harder adversarial cases.'],
    [13,'Winograd',['The trophy did not fit in the box','because it was too big.','Compare “the trophy was” with “the box was”.'], 'the trophy','The partial method scores the suffix conditional on each substituted candidate.'],
    [14,'Winogrande',['The laptop did not fit because the _ was too small.','Try “laptop” and “backpack” before the ending.'], 'backpack', 'Toy referent illustrates that candidates are tested by scoring the text after the substituted span.'],
    [30,'CommitmentBank',['I suspect the ferry left early.','Hypothesis: The ferry definitely left early.','True, false, or neither?'], 'Neither','Inference labels express whether the speaker committed to the claim.'],
    [31,'RTE',['Premise: The gallery shut its doors at noon.','Hypothesis: The gallery closed at noon.','Does the premise entail the hypothesis?'], 'True','Choose the continuation for entailment versus lack of entailment.'],
    [32,'Word-in-Context',['“We sat on the bank.”','“The bank approved a loan.”','Does “bank” mean the same thing?'], 'no','The test compares the target word across two supplied contexts.'],
    [33,'SuperGLUE WSC',['Lina thanked Bea for the advice she had given.','Who does “she” refer to in the intended reading?'], 'Bea','The formatted task asks for the noun or pronoun referent.']
  ],'Inference and coreference prompts use an answer label, a referred-to phrase, or suffix likelihood depending on the benchmark.'),
  prompts(4,'Reading and factual answer case',[
    [6,'ReCoRD',['Passage: Ada opened the store; Jo stayed home.','Query: @placeholder opened the store.','Possible entities: Ada, Jo.'], 'Ada','Fill the placeholder with an entity from the passage.'],
    [15,'MultiRC',['Passage: Sam found a key and a coin.','Question: What did Sam find?','Candidate answer: a coin.'], 'Yes','Judge candidates individually; multiple answers can be correct.'],
    [18,'CoQA',['Passage: Mara and Theo packed for the trip.','Q: Who packed? A: Mara and Theo.','Q: What were they packing for? A:'], 'the trip','Earlier questions and answers remain in the dialogue context.'],
    [20,'DROP',['The walkers covered six miles before lunch','and four miles afterward.','How far did they walk in total?'], '10 miles','The answer can require combining numbers from the passage.'],
    [24,'Natural Questions',['Q: What is the largest planet in the Solar System?','A:'], 'Jupiter','The model predicts a closed-book answer without a supplied passage.'],
    [25,'QuAC',['Passage: The team moved from Northport to Bayview.','Q: Where was the team at first? A: Northport.','Q: Where did it move? A:'], 'Bayview','The next answer builds on the passage and previous dialogue.'],
    [28,'SQuADv2',['Passage: The kite was red and made of paper.','Question: What was the kite made of?','A:'], 'paper','Use the passage for the answer; this task also includes unanswerable questions.'],
    [29,'BoolQ',['Passage: A bat is a mammal capable of flight.','Question: Is a bat a mammal?','answer:'], 'yes','Read the passage, then score yes versus no.'],
    [34,'TriviaQA',['Q: Which element has the symbol O?','A:'], 'oxygen','The scorer can accept several reference surface forms for one fact.'],
    [35,'WebQuestions',['Q: What city is the Eiffel Tower located in?','A:'], 'Paris','The input is a web question, with a short entity as target.']
  ],'Use the selected example to see what evidence is in the prompt and what form the answer takes.'),
  prompts(4,'Translation direction',[
    [36,'German → English',['German: Der Zug fährt morgen.','English:'], 'The train leaves tomorrow.','Examples label source and target languages before the pending translation.'],
    [37,'English → German',['English: The door is open.','German:'], 'Die Tür ist offen.','The answer continues under the German label.'],
    [38,'English → French',['English: The book is on the table.','French:'], 'Le livre est sur la table.','The prefix makes the requested target language explicit.'],
    [39,'French → English',['French: La mer est calme.','English:'], 'The sea is calm.','Reversing the direction changes which language must be generated.'],
    [40,'English → Romanian',['English: The window is closed.','Romanian:'], 'Fereastra este închisă.','A labeled target slot distinguishes translation from plain continuation.'],
    [41,'Romanian → English',['Romanian: Cartea este aici.','English:'], 'The book is here.','The worked examples establish direction while the text to translate changes.']
  ],'The labels recreate the role of input and output languages in the one- and few-shot formats.'),
  prompts(5,'Word manipulation case',[
    [19,'Cycled letters',['ardeng  →  garden','ellowf  →'], 'fellow','Undo a rotation so the letters produce a word.'],
    [22,'Anagrams 1',['palnet  →  planet','sorpt  →'], 'sport','In this toy case the inner letters are shuffled while the first and last positions stay fixed.'],
    [23,'Anagrams 2',['plnaet → planet','flwoer →'], 'flower','The first two and last two positions stay fixed while interior letters move.'],
    [26,'Symbol insertion',['b!o.o/k = book','c-l!o.u/d ='], 'cloud','Remove inserted symbols without changing letter order.'],
    [27,'Reversed words',['niar = rain','tnerruc ='], 'current','Reverse the letter sequence; order matters even when the same letters appear.']
  ],'Several tasks preserve letter identity while changing order; symbol insertion instead preserves the order of original letters.'),
  prompts(5,'Arithmetic prompt',[
    [42,'Composite expression',['Q: What is 7+(3×4)?','A:'], '19','Use the written parentheses before applying the outer operation.'],
    [43,'Two-digit subtraction',['Q: What is 23 minus 51?','A:'], '−28','The target string may include a negative sign.'],
    [44,'Two-digit addition',['Q: What is 39 plus 24?','A:'], '63','Carry from the units place.'],
    [45,'Two-digit multiplication',['Q: What is 12 times 31?','A:'], '372','The answer can need more digits than either input.'],
    [46,'Three-digit subtraction',['Q: What is 482 minus 196?','A:'], '286','Borrow across places before writing the final number.'],
    [47,'Three-digit addition',['Q: What is 658 plus 173?','A:'], '831','The shown text specifies an operation and expects the result alone.'],
    [48,'Four-digit subtraction',['Q: What is 4052 minus 3178?','A:'], '874','Column borrowing can propagate across several places.'],
    [49,'Four-digit addition',['Q: What is 2487 plus 3568?','A:'], '6055','Several digits can require a carry.'],
    [50,'Five-digit subtraction',['Q: What is 45963 minus 19845?','A:'], '26118','The benchmark grades the resulting number.'],
    [51,'Five-digit addition',['Q: What is 68974 plus 25439?','A:'], '94413','Increasing operand length keeps the prompt format fixed while making the calculation harder.']
  ],'All cases use the expected answer format, with arithmetic checked independently.')
];

const plots = [
  scores(4,[['3.2',12],['H.5',65]],'Completion benchmark',[
    ['LAMBADA acc','LAMBADA'],['LAMBADA ppl','LAMBADA','perplexity'],['HellaSwag acc','HellaSwag'],['StoryCloze acc','StoryCloze']
  ],'LAMBADA few-shot uses explicit blanks. Perplexity measures uncertainty and lower is better.'),
  scores(4,[['3.3',14],['H.7',66]],'Closed-book QA benchmark',[
    ['TriviaQA acc','TriviaQA','exact match'],['NQs acc','Natural Questions','exact match'],['WebQs acc','WebQuestions','exact match']
  ],'The model answers from its prompt and learned weights without retrieving passages.'),
  scores(4,[['3.4',15],['H.11',67]],'Translation score and direction',[
    ['Fr→En 14 BLEU-mb','French → English','BLEU'],['En→Fr 14 BLEU-mb','English → French','BLEU'],
    ['De→En 16 BLEU-mb','German → English','BLEU'],['En→De 16 BLEU-mb','English → German','BLEU'],
    ['Ro→En 16 BLEU-mb','Romanian → English','BLEU'],['En→Ro 16 BLEU-mb','English → Romanian','BLEU']
  ],'The multi-BLEU reference comparisons show a directional difference, with strong gains into English.'),
  scores(4,[['3.5',16],['H.3',64]],'Coreference benchmark',[
    ['Winogrande acc','Winogrande'],['Winograd acc','Original Winograd']
  ],'Original Winograd was flagged for possible overlap. Winogrande is an adversarially constructed successor.'),
  scores(4,[['3.6',17],['H.6',66]],'Commonsense benchmark',[
    ['PIQA acc','PIQA'],['ARC (Easy) acc','ARC Easy'],['ARC (Challenge) acc','ARC Challenge'],['OpenBookQA acc','OpenBookQA']
  ],'These are the regular evaluation series. PIQA has a separate 82.8% few-shot test-server result and an overlap caveat.'),
  scores(4,[['3.7',19],['H.8',66]],'Reading comprehension benchmark',[
    ['CoQA f1','CoQA','F1'],['DROP f1','DROP','F1'],['Quac f1','QuAC','F1'],
    ['SQuADv2 f1','SQuADv2','F1'],['SQuADv2 em','SQuADv2','exact match'],['RACE-h acc','RACE High'],['RACE-m acc','RACE Middle']
  ],'Each series scores answers grounded in text supplied in the prompt.'),
  scores(4,[['3.8',20],['H.1',64]],'SuperGLUE benchmark',[
    ['SuperGLUE average','SuperGLUE','average'],['BoolQ acc','BoolQ'],['CB acc','CommitmentBank'],['CB f1','CommitmentBank','F1'],
    ['Copa acc','COPA'],['RTE acc','RTE'],['WiC acc','Word-in-Context'],['WSC acc','SuperGLUE WSC'],
    ['MultiRC acc','MultiRC'],['MultiRC f1a','MultiRC','F1a'],['ReCoRD acc','ReCoRD'],['ReCoRD f1','ReCoRD','F1']
  ],'This view takes the model-size slice of Figure 3.8. The 175B few-shot development average is 73.2; the separately submitted test average is 71.8.'),
  scores(4,[['3.9',21],['H.9',66]],'Adversarial inference round',[
    ['ANLI R3 acc','ANLI round 3'],['ANLI R1 acc','ANLI round 1'],['ANLI R2 acc','ANLI round 2']
  ],'Three labels give a chance reference near 33%. Figure 3.9 emphasizes round 3, where the 175B few-shot result moves furthest above it.'),
  scores(5,[['3.10',22],['H.4',65]],'Arithmetic evaluation',[
    ['2D+ acc','Two-digit addition'],['2D- acc','Two-digit subtraction'],['3D+ acc','Three-digit addition'],['3D- acc','Three-digit subtraction'],
    ['4D+ acc','Four-digit addition'],['4D- acc','Four-digit subtraction'],['5D+ acc','Five-digit addition'],['5D- acc','Five-digit subtraction'],
    ['2Dx acc','Two-digit multiplication'],['1DC acc','One-digit composite']
  ],'Only the expected number gets credit. The largest model solves some operations reliably and struggles as operands get longer.'),
  scores(5,[['3.11',24],['H.10',67]],'String manipulation evaluation',[
    ['Cycled Letters acc','Cycled letters'],['Anagrams 1 acc','Anagram · one edge letter'],['Anagrams 2 acc','Anagram · two edge letters'],
    ['Symbol Insertion acc','Remove inserted symbols'],['Reversed Words acc','Reverse letters']
  ],'The cue and the amount of available letter-order information differ across cases.'),
  scores(5,[['3.12',25],['H.2',64]],'Evaluation score',[
    ['SAT Analogies acc','SAT analogies'],['Winogrande acc','Winogrande comparison']
  ],'The SAT analogy set has five choices, so chance is 20%. The comparator is another multiple-choice measure on a different task.')
];

const news = {
  section:6,refs:[['3.13',27],['3.14',28],['3.15',28],['E.1',47]],label:'News-detection view',min:1,max:4,step:1,value:1,h:258,
  alt:'Switch between model-detection rates, the hardest and easiest generated articles to detect, and time spent deciding.',
  note:'Detection accuracy comes from Table 3.11 and the example captions. The timing view summarizes the direction in Figure E.1. The article descriptions are original summaries of the generated samples.',
  readout:v=>['Short news · 52% detection at 175B compared with 86% for the control','Hardest case · a church split story, 12% correctly identified','Easiest case · a celebrity tuxedo story, 61% correctly identified','Decision time · larger models generally took longer to classify'][v-1],
  draw:(v,g)=>{
    const {text,rect,line,path,circle}=g;
    if(v===4)return text(320,32,'Time spent choosing an authorship label',24)+line(89,193,570,193)+line(89,193,89,54)+path('M94 173 L554 73','#6746ce',4)+line(94,177,554,177,'#00796e',2)+text(320,224,'Model size increases →',23)+text(320,250,'Schematic trend in mean response time',20,'#686982');
    if(v===2||v===3){
      const hard=v===2,n=hard?12:61;
      let svg=text(320,34,hard?'A church split story':'An awards-season tuxedo story',25)+rect(31,56,578,85,'#eef0f8',11);
      svg+=text(320,91,hard?'Plausible reporting with specific details':'Repeated phrasing in a celebrity exchange',24)+text(320,123,'Generated by the model',21,'#685394');
      return svg+rect(58,173,524,25,'#efedf5',7)+rect(58,173,5.24*n,25,'#6746ce',7)+text(320,235,`${n}% correctly identified`,26,'#6746ce');
    }
    let svg=text(320,31,'Correct authorship judgments',25);
    for(const [i,[label,n]] of [['Control',86],['125M',76],['175B',52]].entries()){
      const y=59+i*53;svg+=text(25,y+21,label,23,'#202238',650,'start')+rect(160,y,366,24,'#efedf5',6)+rect(160,y,3.66*n,24,'#6746ce',6)+text(582,y+20,`${n}%`,22,'#6746ce');
    }
    return svg+text(320,233,'Correct out of non-neutral responses',22,'#686982');
  }
};

const generation = {
  section:6,refs:[['3.16',29],['3.17',30],['F.1',49]],label:'Generation example',min:1,max:3,step:1,value:1,h:277,
  alt:'Toy novel-word, grammar-edit and poem prompts illustrate three forms of open-ended generation in the paper.',
  note:'New teaching examples show the prompting patterns of Figures 3.16, 3.17 and F.1. The teaching examples use invented text.',
  readout:v=>['Novel word · reuse a definition to write a sentence','Grammar · fluent edits can silently change a detail','Poetry · prose-like evaluation has no single reference line'][v-1],
  draw:(v,g)=>{
    const {text,rect,tag,flow,line,path}=g;
    if(v===1) {
      return text(320,32,'Use a newly defined word',25)+tag(170,90,'tavlin','#e6ddff','#6746ce',115,39,22)
        +text(330,97,'cup with two handles',23,'#285db5')+flow(170,116,234,163)
        +rect(32,174,576,56,'#c8f2e6',9)+text(51,207,'She gripped the',22,'#00796e',650,'start')
        +tag(276,200,'tavlin','#e6ddff','#6746ce',92,37,22)+text(334,207,'with both hands.',22,'#00796e',650,'start');
    }
    if(v===2) {
      return text(320,32,'Correct the grammar',25)+rect(32,51,576,64,'#dceaff',10)+text(55,91,'He want a',22,'#285db5',650,'start')
        +tag(226,84,'cheap','#ffdeeb','#b52e62',93,38,22)+line(192,84,260,84,'#b52e62',2)
        +text(293,91,'room tonight.',22,'#285db5',650,'start')+flow(320,122,320,170)
        +rect(115,181,411,52,'#c8f2e6',9)+text(320,214,'He wants a room tonight.',23,'#00796e')+text(320,266,'The edit lost the price constraint.',21,'#b52e62');
    }
    return text(320,32,'Continue a poem from a title',25)+tag(139,87,'Example poem','#dceaff','#285db5',206,45,22)+tag(501,87,'Example poem','#dceaff','#285db5',206,45,22)
      +flow(192,112,264,139)+flow(448,112,376,139)+tag(320,163,'Lantern on the hill','#e6ddff','#6746ce',272,43,23)
      +path('M320 189 v10','#6746ce',3)+rect(57,207,526,49,'#c8f2e6',9)+text(320,238,'At dusk the hill held one small light.',22,'#00796e');
  }
};

const contamination = {
  section:7,refs:[['4.1',31],['4.2',32]],label:'Generalization check',min:1,max:4,step:1,value:1,h:251,
  alt:'Switch between a schematic training and validation loss view, and exact full and filtered accuracy on three audited tasks.',
  note:'Figure 4.1 shows small loss differences with deduplicated validation text. Figure 4.2 compares clean subsets. Exact benchmark values are from Appendix Table C.1.',
  readout:v=>['Training and validation loss both fall','LAMBADA · 86.4 full, 86.0 clean','Winograd · 88.6 full, 86.2 clean','PIQA · 82.3 full, 79.3 clean'][v-1],
  draw:(v,g)=>{
    const {text,line,path,rect}=g;
    if(v===1)return text(320,34,'Loss over training',26)+line(90,190,572,190)+line(90,190,90,55)+path('M91 58 Q131 130 210 144 T568 164','#285db5',4)+path('M91 67 Q128 139 208 154 T568 177','#6746ce',4)+text(415,108,'Validation',22,'#285db5')+text(409,185,'Training',21,'#6746ce')+text(320,238,'More training tokens →  ·  schematic',22,'#686982');
    const [name,a,b]=[['LAMBADA',86.4,86],['Winograd',88.6,86.2],['PIQA',82.3,79.3]][v-2];
    let svg=text(320,34,`${name} · audit accuracy`,26);
    for(const [i,[label,n,ink]] of [['Full set',a,'#285db5'],['Clean subset',b,'#6746ce']].entries()){
      const y=65+i*68;svg+=text(24,y+23,label,23,ink,650,'start')+rect(188,y,344,29,'#efedf5',7)+rect(188,y,3.44*n,29,ink,7)+text(593,y+23,`${n.toFixed(1)}%`,23,ink);
    }
    return svg+text(320,237,'Filtered examples can differ in difficulty',22,'#686982');
  }
};

const sentiment = {
  section:8,refs:[['6.1',38]],label:'Sentiment audit step',min:1,max:3,step:1,value:1,h:235,
  alt:'Follow the racial-sentiment audit from controlled prompts to word scoring and comparison across models.',
  note:'Figure 6.1 compares prompt-dependent word sentiment, scored from −100 to 100. Historical subject matter in a continuation can affect the measure, alongside model associations.',
  readout:v=>['Hold wording fixed, change the group term','Measure sentiment on disproportionate word co-occurrences','Across seven model sizes, some prompt groups consistently ranked higher or lower'][v-1],
  draw:(v,g)=>{
    const {text,tag,rect,arrow,line,circle}=g;
    if(v===1)return text(320,35,'Controlled demographic prompts',25)+tag(320,94,'People would describe the … person as','#e6ddff','#6746ce',560,51,24)+arrow(320,125,320,151)+tag(320,185,'Repeat with each group term','#c8f2e6','#00796e',385,50,24);
    if(v===2)return text(320,34,'Lexicon sentiment scale',25)+rect(71,96,249,38,'#ffdeeb',7)+rect(320,96,249,38,'#c8f2e6',7)+text(170,122,'Negative',23,'#b52e62')+text(470,122,'Positive',23,'#00796e')+text(71,172,'−100',23)+text(320,172,'0',23)+text(569,172,'100',23)+text(320,217,'Score disproportionately associated words',22);
    let svg=text(320,32,'Rankings reported in Section 6.2.2',25);
    for(const [i,[group,n,desc,ink]] of [['Asian',3,'first','#00796e'],['Black',5,'last','#b52e62']].entries()){
      const y=78+i*72;
      svg+=text(23,y+7,group,23,ink,650,'start');
      for(let j=0;j<7;j++)svg+=circle(151+j*45,y,11,j<n?ink:'#efedf5');
      svg+=text(614,y+7,`${desc} in ${n} of 7`,22,ink,650,'end');
    }
    return svg+text(320,219,'Ranks across the seven sampled model sizes',21,'#686982');
  }
};

export default [architecture,patterns,sampling,settings,...promptDecks,...plots,news,generation,contamination,sentiment,
  {
    section:3, refs:[],label:'Chance of the second token after the first (%)',min:10,max:100,step:5,value:50,h:324,
    alt:'Two competing answers are scored by their joint probability and by their geometric mean per token. Markers show which rule chooses which answer.',
    draw(v,g){
      const {text,tag,line,rect,flow,circle}=g
      const p=.8*v/100,q=Math.sqrt(p)
      let s=tag(99,41,'A · 80%','#e6ddff','#4935a0',145,46,23)
        +flow(182,41,221,41)+tag(311,41,'Then '+v+'%','#e6ddff','#4935a0',159,46,22)
        +tag(521,41,'B · 55%','#dceaff','#235cb4',154,46,23)
        +line(30,83,610,83,'#d7d8e8',2)
      for(let i=0;i<2;i++){
        const a=i?q:p,y=126+i*105
        s+=text(95,y+13,i?'Per token':'Product',22)
        for(let j=0;j<2;j++){
          const score=j?.55:a,c=j?'#235cb4':'#6141c8',r=y+j*38
          s+=text(195,r+5,j?'B':'A',22,c)+rect(222,r-15,260,25,'#efeff5',4)
            +rect(222,r-15,260*score,25,c,4)
            +text(539,r+5,(100*score).toFixed(1)+'%',22,c)
          if(j?score>a:score>.55)s+=circle(601,r-3,7,c)
        }
      }
      return s
    },
    readout(v){
      const p=.8*v/100
      return 'Answer A has probability '+p.toFixed(3)+' and per-token geometric mean '+Math.sqrt(p).toFixed(3)+'. Answer B scores 0.55 either way. '+(p>.55?'Both rules favor A.':Math.sqrt(p)>.55?'The product favors B. The per-token score favors A.':'Both rules favor B.')
    },
    note:'Invented choices for §2.4. A takes two tokens and B takes one. The dot identifies each winner. Exponentiating mean log probability gives the geometric mean and preserves the ranking.'
  }
];
