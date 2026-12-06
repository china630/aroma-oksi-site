(function(){
'use strict';
var d=document;
// mobile menu
var b=d.querySelector('.burger'),n=d.getElementById('nav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
n.addEventListener('click',function(e){if(e.target.closest('a')){n.classList.remove('open');b.setAttribute('aria-expanded','false')}})}
// pyramid: open card in dialog
var dlg=d.getElementById('card-dialog');
function openCard(id){
  var src=d.getElementById(id);if(!src||!dlg||typeof dlg.showModal!=='function')return false;
  var box=dlg.querySelector('.dlg-body');var c=src.cloneNode(true);c.removeAttribute('id');
  box.textContent='';box.appendChild(c);
  try{dlg.showModal()}catch(e){return false}
  history.replaceState(null,'','#'+id);return true;
}
d.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a.bottle');
  if(a){var h=a.getAttribute('href');if(h&&h.charAt(0)==='#'&&openCard(h.slice(1)))e.preventDefault();return}
  if(dlg&&e.target===dlg){dlg.close()}
  if(e.target.closest&&e.target.closest('.x')&&dlg)dlg.close();
});
if(dlg)dlg.addEventListener('close',function(){history.replaceState(null,'',location.pathname+location.search)});
// request forms -> WhatsApp message
var CFG=window.AROMA_CFG||{};
function waUrl(t){return (CFG.wa||'https://wa.me/')+'?text='+encodeURIComponent(t)}
d.querySelectorAll('form[data-wa]').forEach(function(f){
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var g=function(k){var el=f.elements[k];return el?String(el.value||'').trim():''};
    var lines=[f.dataset.intro];
    lines.push('Имя: '+g('name'));lines.push('Контакт: '+g('contact'));lines.push('Город: '+g('city'));
    lines.push('Тип пространства: '+g('space'));
    var fmt=f.querySelector('input[name=format]:checked');if(fmt)lines.push('Формат: '+fmt.value);
    lines.push('Задача: '+g('task'));
    var files=f.elements.files;if(files&&files.files&&files.files.length){var nm=[];for(var i=0;i<files.files.length;i++)nm.push(files.files[i].name);lines.push('Фото или план: отправлю файлами в этом чате ('+nm.join(', ')+')')}
    var url=waUrl(lines.join('\n'));
    var msg=f.querySelector('.formmsg');if(msg)msg.textContent='Открываю WhatsApp с готовым сообщением…'+(files&&files.files&&files.files.length?' Отправьте выбранные файлы в чате следом за сообщением.':'');
    f.dataset.lastUrl=url;
    var w=window.open(url,'_blank');if(w){try{w.opener=null}catch(_){}}else{location.href=url}
  });
});
// file list preview
d.querySelectorAll('input[type=file]').forEach(function(i){i.addEventListener('change',function(){var o=i.parentNode.querySelector('.files');if(o){var t=[];for(var k=0;k<i.files.length;k++)t.push(i.files[k].name);o.textContent=t.length?'Выбрано: '+t.join(', ')+'. Файлы нужно будет отправить в чате WhatsApp.':''}})});
})();
