export const defaultShortcuts=[
 {id:'github',name:'GitHub',url:'https://github.com',category:'',icon:''},
 {id:'x',name:'X',url:'https://x.com/home',category:'',icon:''},
 {id:'google',name:'Google',url:'https://google.com',category:'',icon:''},
 {id:'facebook',name:'Facebook',url:'https://www.facebook.com/',category:'',icon:''},
 {id:'youtube',name:'YouTube',url:'https://www.youtube.com/',category:'',icon:''},
 {id:'threads',name:'Threads',url:'https://www.threads.com/',category:'',icon:''}
];
export function normalizedUrl(raw){
 let value=String(raw??'').trim();
 if(!value)throw new Error('請輸入網址');
 // Treat common bare domains (www.example.com) as HTTPS URLs.
 if(!/^[a-zA-Z][a-zA-Z\d+.-]*:\/\//.test(value))value=`https://${value}`;
 let u;try{u=new URL(value);}catch{throw new Error('網址格式不正確，請輸入例如 www.example.com');}
 if(!['http:','https:'].includes(u.protocol))throw new Error('僅支援 http:// 或 https:// 網址');
 if(!u.hostname.includes('.')||u.hostname.startsWith('.')||u.hostname.endsWith('.'))throw new Error('請輸入有效的網域名稱');
 return u.href;
}
export function renderShortcuts(items,categories,activeCategory,onAction,onReorder){
 const root=document.querySelector('#shortcuts');root.replaceChildren();const filtered=activeCategory==='*'?items:items.filter(x=>activeCategory===''?(x.categories||[]).length===0:(x.categories||[]).includes(activeCategory));
 filtered.forEach((item,index)=>{const card=document.createElement('div');card.className='shortcut-card';card.draggable=true;card.dataset.id=item.id;
  const a=document.createElement('a');a.className='shortcut';a.href=item.url;a.title=item.name;a.draggable=false;
  const badge=document.createElement('span');badge.className='badge';const letter=document.createElement('span');letter.textContent=item.name.slice(0,1).toUpperCase();badge.append(letter);
  const img=document.createElement('img');img.alt='';img.hidden=true;img.onerror=()=>{img.hidden=true;};img.onload=()=>{img.hidden=false;letter.hidden=true;};img.src=item.icon||new URL('/favicon.ico',item.url).href;
  const label=document.createElement('span');label.textContent=item.name;a.append(badge,label);badge.prepend(img);card.append(a);
  card.addEventListener('contextmenu',e=>{e.preventDefault();onAction('shortcut',item,e.clientX,e.clientY);});
  card.addEventListener('dragstart',e=>{e.dataTransfer.setData('application/x-lithetab-shortcut',item.id);e.dataTransfer.setData('text/plain',item.id);e.dataTransfer.effectAllowed='move';});card.addEventListener('dragover',e=>{if(!e.dataTransfer.types.includes('application/x-lithetab-shortcut'))return;e.preventDefault();card.classList.add('drag-over');});card.addEventListener('dragleave',()=>card.classList.remove('drag-over'));card.addEventListener('drop',e=>{const id=e.dataTransfer.getData('application/x-lithetab-shortcut');if(!id)return;e.preventDefault();card.classList.remove('drag-over');onReorder(id,item.id,activeCategory);});root.append(card);
 });
}
