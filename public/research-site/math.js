export const validD=d=>Number.isInteger(d)&&d>6&&(d%6===0||d%6===2)&&d<=80;
export function setup(d1,d2){
 if(!validD(d1)||!validD(d2)||d1===d2)throw Error('Choose two distinct admissible discriminants.');
 if(d1%6===0&&d2%6===2||d1%6===d2%6&&d1>d2)[d1,d2]=[d2,d1];
 const p=d1%6===2?1:0,q=d2%6===2?1:0,a=(d1+p*p)/3,b=(d2+q*q)/3;
 return {d1,d2,p,q,a,b,caseName:p&&q?'i':p?'ii':'iii'};
}
export function candidate(s,t){
 const {p,q,a,b}=s;
 const det=3*a*b-3*t*t-p*p*b-q*q*a+2*p*q*t;
 const positive=det>0; // first two leading minors are 3 and d1
 let root=null;
 if(positive){
  // Cauchy–Schwarz: x_i² <= 2 (G^-1)_ii. Integer comparisons avoid rounding.
  const cof=[a*b-t*t,3*b-q*q,3*a-p*p];
  const bound=cof.map(c=>{let r=0;while((r+1)**2*det<=2*c)r++;return r});
  search: for(let x=-bound[0];x<=bound[0];x++)for(let y=-bound[1];y<=bound[1];y++)for(let z=-bound[2];z<=bound[2];z++){
   if(3*x*x+a*y*y+b*z*z+2*p*x*y+2*q*x*z+2*t*y*z===2){root=[x,y,z];break search}
  }
 }
 return {t,det,positive,root,gram:[[3,p,q],[p,a,t],[q,t,b]]};
}
export function enumerate(s){
 // Positive definiteness implies t² < a*b (principal 2x2 minor).
 let lim=0;while((lim+1)**2<s.a*s.b)lim++;
 const start=s.caseName==='i'?-lim:0;
 return Array.from({length:lim-start+1},(_,i)=>candidate(s,start+i));
}
