document.querySelectorAll('.card').forEach(c=>c.addEventListener('click',()=>
  c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')!=='true')));

const priv=document.getElementById('privacidad');
document.querySelector('a[href="#privacidad"]').addEventListener('click',()=>priv.open=true);

const form=document.getElementById('form'), estado=document.getElementById('estado');
form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(form.action.includes('ID_FORMSPREE')){estado.textContent='El formulario aún no está activado. Escríbenos a contacto@stout.cl';return}
  const boton=form.querySelector('.btn'); boton.disabled=true; estado.textContent='Enviando…';
  try{
    const r=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
    if(!r.ok) throw 0;
    form.reset(); estado.textContent='Inscripción enviada. Te contactaremos.';
  }catch{estado.textContent='No se pudo enviar. Intenta de nuevo o escribe a contacto@stout.cl'}
  boton.disabled=false;
});
