'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const review = $('#review');
let resetPreview = () => {};
function preview(rows,onClear) {
  resetPreview = onClear;
  const list = $('#review dl');
  list.replaceChildren();
  for (const [title,value] of rows) {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent=title; dd.textContent=value;
    list.append(dt,dd);
  }
  review.showModal();
  review.scrollTop=0;
}
$('#review .exit').onclick = $('#review .edit').onclick = () => review.close();
$('#review .finish').onclick = () => {review.close();resetPreview();};
review.addEventListener('close',()=>{if(!review.open)$('#review dl').replaceChildren()});
review.addEventListener('keydown',e=>{
  if(e.key!=='Tab')return;
  const first=$('#review .exit'),last=$('#review .finish');
  if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus()}
  if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus()}
});

const collections=[
 ['莓果情書','玫紅・棉花糖粉・象牙白','玫紅、淡粉和奶油色的混合花束'],
 ['霧藍小夜曲','藤紫・霧藍・月光白','淡紫、藍色與月光白的混合花束'],
 ['杏桃晴日','杏橙・淡奶油・櫻粉','杏橙、奶油色與粉色的混合花束']
];
let chosen=0;
function choose(index) {
 chosen=index;
 const [name,poem,desc]=collections[index];
 document.body.dataset.palette=index;
 $$('.choices button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
 for(const id of ['#selected','#name','#cardChoice']) $(id).textContent=name;
 $('#flowers').alt=desc;
 for(const id of ['#flowers','#mini'])$(id).src='assets/bouquet-'+index+'.webp';
 $('#sealFlower').src='assets/bloom-'+index+'.webp';
 $('#poem').textContent=poem;
 $('figcaption b').textContent='0'+(index+1);
}
$$('.choices button').forEach((b,i)=>b.onclick=()=>choose(i));
$$('[data-bloom]').forEach((b,i)=>b.onclick=()=>{
 choose(i);$('.choices [aria-pressed=true]').focus({preventScroll:true});
 $('.portrait').scrollIntoView({block:'center'});
});
function refresh(){
 document.body.dataset.bow=$('input:checked').value;
 $('.card-text').textContent=$('#words').value||'等你選一句話，寫進這張卡片。';
}
$('#order').onchange=refresh;
function clearDesign(){
 $('#order').reset();choose(0);refresh();
 $('.choices button').focus({preventScroll:true});
 $('#atelier').scrollIntoView();
}
$('#restartDesign').onclick=clearDesign;
$('#order').onsubmit=e=>{
 e.preventDefault();
 preview([['花束',collections[chosen][0]],['緞帶',$('input:checked').value],['小卡',$('#words').value]],clearDesign);
};
choose(0);refresh();
