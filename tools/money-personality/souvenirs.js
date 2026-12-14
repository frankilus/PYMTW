// Reusable letterpress details for the illustrated weekend. Prices and other
// information needed to answer are always present in the question text too.
const star=(x,y,r=1)=>'<path transform="translate('+x+' '+y+') scale('+r+')" fill="currentColor" d="M0-11Q1 0 8 0Q1 0 0 11Q-1 0-8 0Q-1 0 0-11"/>';
const lettering=(x,y,s,copy,style='smallprint')=>'<text x="'+x+'" y="'+y+'" font-size="'+s+'" class="'+style+'">'+copy+'</text>';
const skyline='<g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M-22 0a22 22 0 0 1 44 0 M-56 0q14-5 28 0t28 0t28 0t28 0 M-37 8q10-4 20 0t20 0t20 0t20 0 M-17 16q10-3 20 0t20 0"/>'+
 Array.from({length:11},(_,i)=>'<path d="M0-28v-'+(i%2?13:6)+'" transform="rotate('+(i-5)*15+')"/>').join('')+'</g>';
const paper='#fff2d4',ink='#164639',clay='#983f24';
function print(width,height,inside,kind){
 return '<div class="souvenir '+kind+'" aria-hidden="true"><svg viewBox="0 0 '+width+' '+height+'" xmlns="http://www.w3.org/2000/svg">'+inside+'</svg></div>';
}
const ticket=print(440,184,
 '<path d="M0 0H440V76a16 16 0 0 0 0 32v76H0v-76a16 16 0 0 0 0-32Z" fill="'+paper+'"/>'+
 '<path fill="'+clay+'" d="M342 0H440V76a16 16 0 0 0 0 32v76h-98Z"/><path stroke="'+clay+'" fill="none" stroke-width="2" d="M10 66V10H332V174H10V118 M26 52H316 M26 132H316"/>'+
 '<g color="'+clay+'">'+star(39,32)+star(303,32)+lettering(172,38,16,'FRIDAY  •  8 PM')+'</g>'+
 lettering(171,109,50,'Live at the Pier','display')+lettering(171,159,15,'ADMIT ONE   /   NO. 0085')+
 '<g color="'+paper+'">'+lettering(391,43,13,'ENTRY')+lettering(391,105,36,'$85','display')+star(391,141,1.4)+'</g>'+
 '<path d="M342 0V184" stroke="#ecbf94" stroke-width="4" stroke-dasharray="4 6"/>','concert-ticket');
const bike=print(425,186,
 '<path d="M0 93 58 7H420V179H58Z" fill="'+paper+'"/><path d="M12 93 64 16H410V170H64Z" stroke="'+ink+'" fill="none" stroke-width="2"/>'+
 '<circle cx="39" cy="93" r="10" fill="#83623f"/><circle cx="39" cy="93" r="6" fill="#1e3e32"/>'+
 '<g stroke="'+ink+'" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"><circle cx="108" cy="107" r="31"/><circle cx="205" cy="107" r="31"/><path d="M108 107l32-45 18 45H108l32-45 43-1-25 46M205 107l-29-61h21 M140 62l-5-14m-10 0h22"/></g>'+
 '<g color="'+clay+'">'+lettering(323,61,16,'SOLD')+lettering(323,121,51,'$180','display')+'<path d="M260 136H386" stroke="'+clay+'" stroke-width="2"/></g>','bike-tag');
const shift=print(358,208,
 '<rect x="2" y="18" width="354" height="188" rx="10" fill="'+paper+'"/><path d="M2 77V28q0-10 10-10h334q10 0 10 10v49" fill="'+clay+'"/>'+
 [45,312].map(x=>'<rect x="'+x+'" width="10" height="38" rx="5" fill="#bd9553" stroke="#77522a"/>').join('')+
 '<g color="'+paper+'">'+lettering(179,60,20,'SUNDAY')+'</g>'+lettering(179,143,55,'+ $250','display')+lettering(179,182,16,'ONE EXTRA SHIFT'),'payday');
const magic=print(305,314,
 '<rect x="1" y="1" rx="28" width="303" height="312" fill="#163849"/><rect x="11" y="11" rx="20" width="283" height="292" fill="none" stroke="#efc880" stroke-width="2"/>'+
 '<g color="#f8d587">'+star(41,48,1.5)+star(264,48,1.5)+star(54,153,1.1)+star(246,174,.9)+
 '<g transform="translate(152 132)"><circle r="79" fill="none" stroke="currentColor" stroke-width="2"/><circle r="72" fill="none" stroke="currentColor" stroke-dasharray="1 6" stroke-width="3"/>'+skyline+star(29,-36,.75)+
 '<path d="M-48 64l-15 21H63L48 64" fill="#163849" stroke="currentColor" stroke-width="3"/></g>'+lettering(152,254,17,'ONE FORTUNE')+lettering(152,285,23,'25¢','display')+'</g>','crystal');
const bill=print(294,266,
 '<path fill="#fffaf0" d="M0 0H294V254'+('l-7 7-7-7'.repeat(21))+'Z"/>'+lettering(147,45,29,'The Boardwalk','display')+
 lettering(147,71,11,'TABLE  7   /   TWO GUESTS')+
 '<path d="M23 88H271M23 169H271" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>'+
 '<g class="receipt" font-size="21"><text x="25" y="119">Tacos</text><text x="25" y="150">Lobster</text><text x="25" y="203" font-weight="bold">Split</text></g>'+
 '<g class="receipt total" font-size="21"><text x="268" y="119">$32</text><text x="268" y="150">$84</text><text x="268" y="203" font-weight="bold">$58 ea.</text></g>'+
 '<ellipse cx="222" cy="198" rx="62" ry="24" stroke="'+clay+'" stroke-width="3" fill="none" transform="rotate(-7 222 198)"/>','tab');
const bakery=print(337,258,
 '<ellipse cx="168" cy="129" rx="166" ry="127" fill="#732e22"/><ellipse cx="168" cy="129" rx="154" ry="115" stroke="#ffca8b" stroke-width="2" fill="none"/>'+
 '<g color="'+paper+'">'+star(59,114,1.2)+star(277,114,1.2)+lettering(168,72,15,'FRESH BAKED')+lettering(168,138,63,'Sam’s','display')+lettering(168,172,20,'BROWNIES')+star(168,205,1)+'</g>','brownies');
const film=print(408,192,
 '<rect width="408" height="192" rx="6" fill="#173229"/><g fill="'+paper+'">'+[8,171].map(y=>Array.from({length:14},(_,i)=>'<rect x="'+(10+28.5*i)+'" y="'+y+'" width="16" height="13" rx="2"/>').join('')).join('')+
 '<rect x="22" y="30" width="364" height="132" rx="4"/></g>'+lettering(204,77,16,'THE WEEKEND')+lettering(204,132,50,'Outtakes','display'),'reel');
const finale=print(344,190,'<rect x="2" y="2" width="340" height="186" rx="10" fill="'+paper+'"/>'+
 '<path d="M5 6L172 113 339 6M6 185L133 89M338 185L211 89" fill="none" stroke="#cb9759" stroke-width="2"/><circle cx="172" cy="104" r="47" fill="'+clay+'"/><circle cx="172" cy="104" r="42" stroke="'+paper+'" fill="none"/><g color="'+paper+'" transform="translate(172 113) scale(.59)">'+skyline+'</g>','envelope');
export function souvenir(i,q){
 if(q.reply)return '<div class="sam"><span>Sam</span>'+q.reply+'</div>';
 if(q.prop)return q.prop==='reel'?film:finale;
 if(i>=10)return journal(i-10);
 return [ticket,'',bike,shift,magic,bill,bakery][i]||'';
}
function journal(index){
 const entry=['Real life','The impulse','The envelope','The treat','The raise','The invitation','The hesitation'][index];
 const tint=index%2?clay:ink;
 return print(394,208,'<rect x="1" y="1" width="392" height="206" rx="8" fill="'+paper+'"/>'+
  '<rect x="11" y="11" width="372" height="186" rx="5" fill="none" stroke="#b99261"/>'+
  '<g color="'+tint+'">'+lettering(197,48,15,'THE LAST 90 DAYS')+lettering(197,116,42,entry,'display')+
  '<path d="M46 161h301" stroke="currentColor" opacity=".45"/>'+
  Array.from({length:7},(_,i)=>'<circle cx="'+(47+i*50)+'" cy="161" r="'+(index===i?9:5)+'" fill="'+(index<i?tint:paper)+'" stroke="currentColor" stroke-width="2"/>'+
    (index===i?star(47+i*50,161,.65):'')).join('')+'</g>','journal');
}
export const powers={
 people:'M3 21v-2a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v2M9 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8M16 4a3.5 3.5 0 0 1 0 7m1 3a5 5 0 0 1 4 5v2',
 shield:'M12 2 3 6v5c0 5 5 9 9 11 4-2 9-6 9-11V6L12 2ZM8 12l3 3 5-6',
 paths:'M12 22v-5c0-5-8-5-8-10V3m-3 4 3-4 4 4M12 17c0-5 8-5 8-10V3m-4 4 4-4 3 4',
 ticket:'M3 3h9l10 10-9 9L3 12ZM7 8a1 1 0 1 0 2 0 1 1 0 1 0-2 0Z',
 calendar:'M3 5h18v16H3ZM7 2v6m10-6v6M3 10h18m-13 5 3 3 5-5'
};
