// All amounts are cents. This month's end is the first contribution date.
function shiftMonth(key,n){
 const [year,month]=key.split('-').map(Number);
 const d=new Date(year,month-1+n,1);
 return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')
}
function monthsLeft(start,end){
 return 12*(+end.slice(0,4)-start.slice(0,4))+(+end.slice(5)-start.slice(5))+1
}
function divideMoney(p,month){
 const gap=Math.max(0,p.target-p.saved),left=monthsLeft(month,p.deadline);
 const required=Math.ceil(gap/Math.max(1,left)),near=Math.min(required,p.cash);
 const future=p.kind==='soon'?0:p.cash-near;
 return {gap,left,required,near,future,unused:p.cash-near-future,short:Math.max(0,gap-p.cash*Math.max(0,left)),count:gap?Math.ceil(gap/near):0}
}
function growthEstimate(p,month,{skip=0,extra=0}={}){
 const {gap,near,future}=divideMoney(p,month);
 let remaining=gap,total=0,balance=0,points=[[0,0]];
 const rate=(1+p.rate/100)**(1/12);
 for(let i=1;i<=p.years*12;i++){
  const reserved=Math.min(remaining,near);
  remaining-=reserved;
  const base=p.redirect?p.cash-reserved:future;
  const contribution=i<skip||base<=0?0:base+extra;
  balance=balance*rate+contribution;
  total+=contribution;
  if(i%12===0)points.push([total,Math.round(balance)])
 }
 const value=Math.round(balance);
 return {value,total,change:value-total,real:Math.round(balance/1.03**p.years),points}
}
if(typeof module!=='undefined')module.exports={shiftMonth,monthsLeft,divideMoney,growthEstimate};
