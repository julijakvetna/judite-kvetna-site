const settings=JSON.parse(document.getElementById('contact-settings').textContent);
const menu=document.querySelector('.menu-toggle');
const navigation=document.getElementById('navigation');
function closeMenu(){menu.setAttribute('aria-expanded','false');navigation.classList.remove('is-open');menu.querySelector('span').textContent='＋';}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));navigation.classList.toggle('is-open',open);menu.querySelector('span').textContent=open?'−':'＋';});
navigation.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
document.addEventListener('click',event=>{if(!event.target.closest('.site-header'))closeMenu();});
const interest=document.getElementById('interest');
const selectedTalk=document.getElementById('selected-talk');
const telegramLink=document.querySelector('[data-telegram-contact]');
const talkInput=document.getElementById('talk-input');
let talk='';
function updateTelegram(lecture=false){
  const text=talk?settings.telegramTalkDraft+talk:(lecture?settings.telegramLectureDraft:settings.telegramDraft);
  const url=new URL(settings.telegramUrl);url.searchParams.set('text',text);telegramLink.href=url.href;
}
function setTalk(value){
  talk=value;document.getElementById('selected-talk-title').textContent=value;selectedTalk.hidden=!value;
  if(talkInput)talkInput.value=value;
  updateTelegram(interest?.value==='lecture');
}
document.querySelectorAll('[data-talk]').forEach(link=>link.addEventListener('click',()=>{if(interest)interest.value='lecture';setTalk(link.dataset.talk);}));
document.querySelector('[data-book-general]').addEventListener('click',()=>{if(interest)interest.value='lecture';setTalk('');updateTelegram(true);} );
document.getElementById('clear-talk').addEventListener('click',()=>{setTalk('');(interest||telegramLink).focus();});
interest?.addEventListener('change',()=>{if(interest.value!=='lecture')setTalk('');else updateTelegram(true);});
const emailText=document.getElementById('contact-email');
const copyStatus=document.getElementById('copy-status');
document.getElementById('copy-email').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(settings.email);copyStatus.textContent=settings.emailCopiedMessage;}
  catch{
    const temporary=document.createElement('textarea');temporary.value=settings.email;temporary.setAttribute('readonly','');temporary.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(temporary);temporary.select();
    let copied=false;try{copied=document.execCommand('copy');}catch{}temporary.remove();document.getElementById('copy-email').focus();
    if(copied){copyStatus.textContent=settings.emailCopiedMessage;return;}
    const selection=window.getSelection();const range=document.createRange();range.selectNodeContents(emailText);selection?.removeAllRanges();selection?.addRange(range);
    copyStatus.textContent=settings.emailCopyFallback;
  }
});
const form=document.getElementById('contact-form');
if(form){
  const status=document.getElementById('form-status');
  const button=form.querySelector('[type="submit"]');
  const label=button.querySelector('.submit-label');
  let submitting=false;
  form.addEventListener('input',()=>{if(!submitting){status.textContent='';status.removeAttribute('data-state');label.textContent=settings.submitLabel;}});
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(submitting||!form.reportValidity())return;
    const data=new FormData(form);
    for(const name of ['name','email','message']){
      const value=String(data.get(name)||'').trim();
      if(!value){status.textContent=settings.validationMessage;status.dataset.state='error';document.getElementById(name).focus();return;}
      data.set(name,value);
    }
    submitting=true;button.disabled=true;form.querySelectorAll('input,select,textarea').forEach(control=>control.disabled=true);form.setAttribute('aria-busy','true');label.textContent=settings.sendingLabel;status.textContent='';status.removeAttribute('data-state');
    const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),20000);
    try{
      const response=await fetch(settings.formEndpoint,{method:'POST',body:data,headers:{Accept:'application/json'},signal:controller.signal});
      if(!response.ok)throw new Error('Form submission rejected');
      const result=await response.json();
      if(result.errors?.length||result.error||result.ok===false||result.next?.includes('captcha'))throw new Error('Form submission needs attention');
      form.reset();setTalk('');status.textContent=settings.successMessage;status.dataset.state='success';label.textContent=settings.sentLabel;status.focus();
    }catch(error){
      status.textContent=['Form submission rejected','Form submission needs attention'].includes(error.message)?settings.errorMessage:settings.uncertainMessage;
      status.dataset.state='error';label.textContent=settings.submitLabel;status.focus();
    }finally{clearTimeout(timeout);submitting=false;button.disabled=false;form.querySelectorAll('input,select,textarea').forEach(control=>control.disabled=false);form.removeAttribute('aria-busy');}
  });
}
