(() => {
  'use strict';
  // All answers stay in memory. Examples never enter the editable record.
  const sections = [
    ['First calls','Use first names or roles. Point to a contact list instead of recording phone numbers here.',[
      ['Household name','The Taylor family'],['First person to contact','Sam, my sister'],['Backup contact','Jordan, family friend'],['Where to find contact details','Address book in the study'],['First task','Check the calendar for upcoming household payments.']
    ]],
    ['Monthly bills','Name the bill, who handles it and where to find the schedule. Skip balances and payment credentials.',[
      ['Home and utilities','Mortgage and energy bills are on autopay. See the blue bills folder.'],['Insurance and transport','Car insurance renews in May. Sam has the renewal checklist.'],['Other recurring commitments','Child care and phone bills are listed on the kitchen calendar.'],['Where to check due dates','Household calendar and monthly ledger']
    ]],
    ['Accounts & savings','List institutions and general record locations only. Leave out account numbers and balances.',[
      ['Bank or credit union','Example Credit Union, monthly statements folder'],['Retirement plans','Current and former employer plans, benefits folder'],['Other investments','Example Brokerage, annual statement folder'],['Digital assets','See separate inventory with family records.']
    ]],
    ['Insurance & benefits','Point to policy documents and the people who can explain them.',[
      ['Employer benefits contact','People team, work directory'],['Health coverage','Benefits booklet in the health folder'],['Life and disability coverage','Employer benefits file'],['Home and vehicle policies','Example Mutual, annual renewal folder']
    ]],
    ['Important documents','Describe how to locate records. Never include PINs, combination codes or key material.',[
      ['Estate documents','Ask our estate attorney about the signed originals.'],['Tax records','Annual folders in the study'],['Professional contacts','Attorney and accountant in the household directory'],['Other instructions','Check the pet care sheet in the family folder.']
    ]],
    ['Yearly review','Pick a review month and check off what you have already done.',[
      ['Next review month','Every January'],['Review with','Sam and Jordan']
    ]]
  ];
  const checklist=['Confirm contacts and document locations.','Review recurring bills and renewal dates.','Check that benefits and account lists are current.','Tell a trusted person where to find the updated guide.'];
  const $ = id => document.getElementById(id);
  const make = (tag,text) => {const el=document.createElement(tag);el.textContent=text;return el};
  let step=0,example=false,previous='welcome';
  const draft=sections.map(s=>s[2].map(()=>''));
  const done=new Set();
  const hasData=()=>done.size||draft.some(group=>group.some(Boolean));
  function display(active){
    for(const id of ['welcome','review','editor'])$(id).hidden=id!==active;
    $('privacy').hidden=active==='review';
    $('eraseRow').hidden=active==='welcome'&&!hasData()||active==='review'&&example;
    $('related').hidden=active==='editor';
    $('begin').textContent=hasData()?'Continue my binder →':'Start my binder →';
    if(active==='welcome')$('begin').focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  const chapters=document.querySelectorAll('.chapters button');
  const picker=$('sectionPicker');
  sections.forEach(([name],i)=>{
    const button=make('button',(i+1)+'. '+name);
    button.onclick=()=>openStep(i);
    $('steps').append(button);
    chapters[i].onclick=()=>openStep(i);
    picker.add(new Option(button.textContent,i));
  });
  const review=make('button','Review & print →');
  review.onclick=()=>showReview(false);
  $('steps').append(review);
  picker.add(new Option('Review & print','review'));
  picker.onchange=()=>picker.value==='review'?showReview(false):openStep(Number(picker.value));
  function openStep(i){
    step=i;display('editor');
    const [name,hint,items]=sections[i];
    [...$('steps').children].forEach((b,j)=>j===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
    picker.value=String(i);
    $('position').value=i+1;
    $('counter').textContent='Section '+(i+1)+' of '+sections.length;
    $('stepTitle').textContent=name;
    $('hint').textContent=hint;
    $('fields').replaceChildren();
    $('warning').textContent='';
    items.forEach(([title],j)=>{
      const label=make('label',title);
      const input=document.createElement('textarea');
      input.rows=2;input.maxLength=160;input.spellcheck=false;input.autocomplete='off';
      input.value=draft[i][j];
      input.oninput=()=>{
        if(HHPSafety.check(input.value)||/(?:\d[ .-]?){6}/.test(input.value)){
          input.value=draft[i][j];
          $('warning').textContent='That entry looks sensitive and was removed. Use a name or document location only.';
          return;
        }
        $('warning').textContent='';
        draft[i][j]=input.value;
      };
      label.append(input);$('fields').append(label);
    });
    if(i===sections.length-1){
      const list=make('fieldset','');list.append(make('legend','Review checklist'));
      checklist.forEach((task,n)=>{
        const label=make('label',task),box=document.createElement('input');
        box.type='checkbox';box.checked=done.has(n);box.onchange=()=>box.checked?done.add(n):done.delete(n);
        label.prepend(box);list.append(label);
      });
      $('fields').append(list);
    }
    $('back').textContent=i?'Back':'Overview';
    $('next').textContent=i===5?'Review & print →':'Next →';
    $('stepTitle').focus({preventScroll:true});
  }
  function showReview(sample){
    example=sample;
    previous=$('editor').hidden?'welcome':'editor';
    display('review');
    $('reviewTitle').textContent=example?'Fictional example':'Your family binder';
    $('reviewNote').textContent=example?'Sample answers only. Your own draft is unchanged.':'Blank lines can be filled in by hand. Keep the finished copy private. This guide does not grant account access or replace estate documents.';
    $('print').textContent=example||unlocked?'Print or save PDF':'Preview $49 print option';
    $('edit').textContent=example?'Back to overview':'Edit answers';
    $('fromSample').hidden=!example;
    $('fromSample').textContent=$('begin').textContent;
    $('output').replaceChildren();
    for(let page=0;page<3;page++){
      const sheet=make('article','');sheet.className='spread';
      const art=make('img','');
      art.alt='';art.src='cottage-small.webp';art.className='binder-art';
      const signature=make('div','');signature.className='binder-signature';
      signature.append(art,make('strong','PYMTW'),make('span','Put Your Money to Work'));
      sheet.append(signature);
      sheet.append(make('p','Family Financial Binder · '+(example?'Fictional example':'Private')+' · '+(page+1)+' / 3'));
      sheet.append(make('h2',example?'The Taylor family':draft[0][0].trim()||'Household records'));
      for(let i=page*2;i<page*2+2;i++){
        const [title,,fields]=sections[i],dl=make('dl','');
        sheet.append(make('h3',title));
        fields.forEach(([key,sampleValue],j)=>{
          const pair=make('div','');
          pair.append(make('dt',key),make('dd',example?sampleValue:draft[i][j].trim()));
          dl.append(pair);
        });
        sheet.append(dl);
      }
      if(page===2){
        const tasks=make('ul','');
        checklist.forEach((text,n)=>tasks.append(make('li',((example?n<2:done.has(n))?'[x] ':'[  ] ')+text)));
        sheet.append(tasks);
      }
      sheet.append(make('p','Keep this guide private. It does not grant legal authority or access to accounts.'));
      $('output').append(sheet);
    }
    $('reviewTitle').focus({preventScroll:true});
  }
  $('begin').onclick=()=>openStep(step);
  $('fromSample').onclick=()=>openStep(step);
  $('sample').onclick=()=>showReview(true);
  $('intro').onclick=()=>display('welcome');
  $('next').onclick=()=>step===5?showReview(false):openStep(step+1);
  $('back').onclick=()=>step?openStep(step-1):display('welcome');
  $('edit').onclick=()=>previous==='editor'?openStep(step):display('welcome');
  const unlock = $('purchase');
  let unlocked = false;
  $('print').onclick=()=>{
    if(example || unlocked){window.print();return}
    unlock.showModal();
  };
  $('simulate').onclick=()=>{
    unlocked=true;
    unlock.close();
    $('print').textContent='Print or save PDF';
    $('reviewNote').textContent='Preview unlocked. No charge was made. Keep the finished copy private. This guide does not grant legal authority or account access.';
  };
  $('cancel').onclick=()=>unlock.close();
  $('erase').onclick=()=>{
    if(!confirm('Erase all answers and checked tasks from this tab?'))return;
    unlocked=false;done.clear();draft.forEach(group=>group.fill(''));step=0;
    $('fields').replaceChildren();$('output').replaceChildren();display('welcome');
  };
  window.addEventListener('beforeunload',e=>{if(hasData()){e.preventDefault();e.returnValue=''}});
})();
