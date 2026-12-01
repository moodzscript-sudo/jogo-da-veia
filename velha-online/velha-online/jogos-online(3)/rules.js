const dirs=[[-1,-1],[-1,1],[1,-1],[1,1]];
const inside=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
const side=p=>Math.sign(p);
function initial(){return Array.from({length:64},(_,i)=>{let r=i>>3,c=i%8;return (r+c)%2?r<3?-1:r>4?1:0:0})}
function captures(b,i,used=new Set()){let p=b[i],r=i>>3,c=i%8,out=[];for(let [dr,dc] of dirs){let rr=r+dr,cc=c+dc,enemy=-1;while(inside(rr,cc)){let j=rr*8+cc,v=b[j];if(v){if(side(v)===side(p)||used.has(j)||enemy!==-1)break;enemy=j;}else if(enemy!==-1){out.push({to:j,take:enemy});if(Math.abs(p)===1)break;}else if(Math.abs(p)===1)break;if(Math.abs(p)===1&&enemy===-1)break;rr+=dr;cc+=dc;}}return out}
function chains(b,i,used=new Set()){let out=[];for(let m of captures(b,i,used)){let n=b.slice();n[m.to]=n[i];n[i]=0;let u=new Set(used);u.add(m.take);let rest=chains(n,m.to,u);if(rest.length)for(let a of rest)out.push([m,...a]);else out.push([m]);}return out}
function legal(b,s){let out=[];for(let i=0;i<64;i++)if(side(b[i])===s)for(let path of chains(b,i))out.push({from:i,path});if(out.length){let max=Math.max(...out.map(x=>x.path.length));return out.filter(x=>x.path.length===max)}for(let i=0;i<64;i++)if(side(b[i])===s){let p=b[i],r=i>>3,c=i%8;for(let [dr,dc] of dirs){if(Math.abs(p)===1&&dr!==-s)continue;let rr=r+dr,cc=c+dc;while(inside(rr,cc)&&!b[rr*8+cc]){out.push({from:i,path:[{to:rr*8+cc,take:null}]});if(Math.abs(p)===1)break;rr+=dr;cc+=dc;}}}return out}
module.exports={initial,legal};
