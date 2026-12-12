(() => {
  const months = n => n.toLocaleString('en-US',{maximumFractionDigits:1}) + (n===1?' month':' months');
  const dollars = n => n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
  const calc = {
    runway:{
      title:'Emergency savings',label:'Estimated time covered',
      fields:[['Available savings ($)',15000],['Monthly essentials ($)',3000,0.01],['Other monthly income ($)',500]],
      answer:(cash,bills,income)=>bills<=income?'Income covers essentials':months(cash/(bills-income)),
      note:'Savings divided by monthly essentials after other income. Assumes steady spending and income, with no interest.'
    },
    goal:{
      title:'Savings goal',label:'Time to reach your goal',
      fields:[['Target ($)',10000,0.01],['Already saved ($)',2500],['Monthly savings ($)',500,0.01]],
      answer:(target,saved,monthly)=>saved>=target?'Goal reached':months(Math.ceil((target-saved)/monthly)),
      note:'Remaining amount divided by monthly savings, rounded up to full months. Assumes no interest or withdrawals.'
    },
    fees:{
      title:'Investment fees',label:'Estimated reduction in ending value',
      fields:[['Starting balance ($)',50000],['Gross return (%)',5,-50,30],['Annual fee (%)',1,0,10],['Years',20,1,60,1]],
      answer:(start,rate,fee,years)=>dollars(start*((1+rate/100)**years-((1+rate/100)*(1-fee/100))**years)),
      note:'Compares a fixed annual return with and without a year-end fee. Includes lost growth. No deposits, taxes or withdrawals. Hypothetical only.'
    }
  };
  const container=document.getElementById('params');
  let model;
  function update(){
    const inputs=[...container.querySelectorAll('input')];
    const invalid=inputs.find(el=>!el.checkValidity());
    document.getElementById('caption').textContent=invalid?'Check '+invalid.getAttribute('aria-label'):model.label;
    document.getElementById('answer').textContent=invalid?
      'Enter '+(invalid.step==='1'?'a whole number ':'a value ')+'from '+invalid.min+' to '+invalid.max+'.':
      model.answer(...inputs.map(i=>i.valueAsNumber));
  }
  function init(){
    const opts=new URLSearchParams(location.hash.slice(1));
    document.body.dataset.color=opts.get('tone')||'pine';
    document.getElementById('org').textContent=(opts.get('brand')||'Example Financial').slice(0,42);
    const next=Object.hasOwn(calc,opts.get('type'))?calc[opts.get('type')]:calc.runway;
    if(next===model)return;
    model=next;
    document.querySelector('h1').textContent=model.title;
    document.getElementById('method').textContent=model.note;
    container.replaceChildren();
    for(const [caption,value,min=0,max=100000000,step=0.01] of model.fields){
      const label=document.createElement('label'),input=document.createElement('input');
      label.textContent=caption;
      Object.assign(input,{type:'number',value,min,max,step,required:true,autocomplete:'off'});
      input.setAttribute('aria-label',caption);
      label.append(input);container.append(label);
    }
    update();
  }
  container.addEventListener('input',update);
  window.addEventListener('hashchange',init);
  init();
})();
