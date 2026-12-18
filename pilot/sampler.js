// A uniform empirical prior on eight pictures. Compute the optimal epsilon
// predictor analytically, then apply Alg. 2 with posterior variance.
const sw=96,sh=96,N=sw*sh*3,buf=canvas(sw,sh),bc=buf.getContext('2d',{willReadFrequently:true})
const templates=[],norms=[]
let path=[],seed=13
function sample(seed){
 const random=rng(seed)
 if(!templates.length)for(let j=0;j<8;j++){
  bc.drawImage(foxes[j],0,0,sw,sh)
  let img=bc.getImageData(0,0,sw,sh).data
  const v=Float32Array.from({length:N},(_,i)=>img[i+Math.floor(i/3)]/127.5-1)
  templates.push(v);norms.push(v.reduce((s,n)=>s+n*n,0))
 }
 const x=Float32Array.from({length:N},()=>gauss(random)),mu=new Float32Array(N)
 path=[]
 function frame(x){
  let img=bc.createImageData(sw,sh),d=img.data
  for(let i=0,k=0;i<N;i+=3,k+=4){
   d[k]=127.5*(1+x[i]);d[k+1]=127.5*(1+x[i+1]);d[k+2]=127.5*(1+x[i+2]);d[k+3]=255
  }
  return img
 }
 for(let t=1000;t>0;t--){
  const a=Math.sqrt(ab[t]),b=1-ab[t],betaT=beta[t],sig=Math.sqrt(betaT*(1-ab[t-1])/b)
  const logits=templates.map((v,j)=>{
   let dot=0
   for(let i=0;i<N;i++)dot+=x[i]*v[i]
   return (a*dot-.5*ab[t]*norms[j])/b
  })
  const peak=Math.max(...logits),weights=logits.map(v=>Math.exp(v-peak)),sum=weights.reduce((a,b)=>a+b)
  mu.fill(0)
  for(let j=0;j<weights.length;j++){
   let w=weights[j]/sum,v=templates[j]
   if(w<1e-12)continue
   for(let i=0;i<N;i++)mu[i]+=w*v[i]
  }
  if(t%5===0)path.push([frame(x),frame(mu),t])
  const c1=Math.sqrt(1-betaT)*(1-ab[t-1])/b,c2=Math.sqrt(ab[t-1])*betaT/b
  for(let i=0;i<N;i++)x[i]=c1*x[i]+c2*mu[i]+(t>1?sig*gauss(random):0)
 }
 path.push([frame(x),frame(x),0])
}
