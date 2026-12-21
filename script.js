const frame=document.getElementById('frame');
const thumbs=document.getElementById('thumbs');
const count=document.getElementById('count');
const placeholder=document.getElementById('placeholder');
let works=[],current=0;
function show(i){
 if(!works.length){count.textContent='0 / 0';return;}
 current=(i+works.length)%works.length;
 frame.querySelectorAll('img').forEach((im,n)=>im.classList.toggle('active',n===current));
 thumbs.querySelectorAll('.thumb').forEach((b,n)=>b.classList.toggle('active',n===current));
 count.textContent=`${current+1} / ${works.length}`;
}
function render(){
 frame.querySelectorAll('img').forEach(im=>im.remove());thumbs.innerHTML='';
 works.forEach((w,i)=>{
  const im=document.createElement('img');im.src=w.url;im.alt=w.name||`Татуировка — работа ${i+1}`;if(i===0)im.className='active';frame.appendChild(im);
  const b=document.createElement('button');b.className='thumb';b.type='button';b.setAttribute('aria-label',`Открыть работу ${i+1}`);b.addEventListener('click',()=>show(i));thumbs.appendChild(b);
 });
 placeholder.style.display=works.length?'none':'block';show(0);
}
async function loadGallery(){
 try{
  const {data,error}=await window.supabaseClient.storage.from('tattoo-works').list('',{limit:300,sortBy:{column:'created_at',order:'desc'}});
  if(error)throw error;
  works=(data||[]).filter(f=>f.name&&!f.name.startsWith('.')).map(f=>({name:f.name,url:window.supabaseClient.storage.from('tattoo-works').getPublicUrl(f.name).data.publicUrl}));
  render();
 }catch(err){console.error(err);placeholder.innerHTML='<b>Не удалось загрузить галерею</b>Проверьте подключение к хранилищу Supabase.';render();}
}
document.getElementById('prev').addEventListener('click',()=>show(current-1));
document.getElementById('next').addEventListener('click',()=>show(current+1));
document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1);});
loadGallery();
