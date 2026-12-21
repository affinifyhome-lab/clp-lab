'use strict';
const $=id=>document.getElementById(id);
const viewer=$('viewer');let current=0,returnFocus=null;
function render(){
 const item=industrialPhotos[current];
 $('v-image').src=item.src;$('v-image').alt=item.title;
 $('v-category').textContent=item.category;$('v-date').textContent=item.date;
 $('v-title').textContent=item.title;$('v-desc').textContent=item.desc;
 $('v-count').textContent=(current+1)+' / '+industrialPhotos.length;
}
function open(i,source){
 if(!industrialPhotos[i])return;current=i;returnFocus=source;render();viewer.showModal();$('v-close').focus()
}
function shift(n){current=(current+n+industrialPhotos.length)%industrialPhotos.length;render()}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-photo]');if(b)open(Number(b.dataset.photo),b)});
$('present').addEventListener('click',()=>open(0,$('present')));
$('v-close').addEventListener('click',()=>viewer.close());
$('v-next').addEventListener('click',()=>shift(1));$('v-prev').addEventListener('click',()=>shift(-1));
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();shift(1)}else if(e.key==='ArrowLeft'){e.preventDefault();shift(-1)}});
viewer.addEventListener('click',e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}});
viewer.addEventListener('close',()=>returnFocus?.focus());

// A preferência de tema é mantida no navegador, inclusive ao reabrir a página.
function setTheme(theme, save=true){
 const normalized=theme==='light'?'light':'dark';
 document.documentElement.dataset.theme=normalized;
 $('theme-light').setAttribute('aria-pressed',String(normalized==='light'));
 $('theme-dark').setAttribute('aria-pressed',String(normalized==='dark'));
 document.querySelector('meta[name="theme-color"]').content=normalized==='light'?'#f7f8f7':'#293137';
 if(save){try{localStorage.setItem('clp-theme',normalized)}catch(e){}}
}
$('theme-light').addEventListener('click',()=>setTheme('light'));
$('theme-dark').addEventListener('click',()=>setTheme('dark'));
setTheme(document.documentElement.dataset.theme,false);
