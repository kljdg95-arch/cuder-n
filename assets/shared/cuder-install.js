/* Shows an "Install app" button inside BizFlow / DownFlow when the browser offers installation (beforeinstallprompt).
   Nothing is shown where the browser cannot install the app; the download pages explain the manual steps for those browsers. */
(function(){var ev=null,btn=null,biz=location.pathname.indexOf('/bizflow/')>-1;
function en(){try{return localStorage.getItem('cuder_app_lang')=='en'}catch(e){return false}}
function standalone(){return window.matchMedia&&matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}
function mk(){if(!ev||standalone())return;var sb=document.getElementById('sbf');if(!sb||(btn&&sb.contains(btn)))return;
 var lab=en()?'Install app':'نصب برنامه';btn=document.createElement('button');btn.type='button';btn.className=biz?'nv':'fb2';btn.title=lab;
 btn.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/></svg><span>'+lab+'</span>';
 btn.onclick=function(){if(!ev)return;ev.prompt();ev.userChoice.then(function(){ev=null;if(btn){btn.remove();btn=null}},function(){})};sb.insertBefore(btn,sb.firstChild)}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();ev=e;mk()});
window.addEventListener('appinstalled',function(){ev=null;if(btn){btn.remove();btn=null}});
setInterval(mk,1500);
/* "Install" button on the download page opens the app with ?install=1. A browser only allows the install prompt after a click,
   so show a small bar with a real "Install" button when the browser offers installation, or an honest note when it does not. */
(function(){if(!/[?&]install=1\b/.test(location.search))return;var done=false;
function bar(msg,withBtn){if(done&&withBtn===undefined)return;var o=document.getElementById('cuder-inst');if(o)o.remove();var d=document.createElement('div');d.id='cuder-inst';
 d.setAttribute('role','status');d.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9998;max-width:min(94vw,520px);display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:center;padding:12px 16px;border-radius:16px;background:var(--cd,#14201a);border:1px solid var(--bd,#27342c);color:var(--tx,#F6F5F1);box-shadow:0 18px 50px rgba(0,0,0,.4);font-size:.9rem;line-height:1.7';
 var s=document.createElement('span');s.textContent=msg;d.appendChild(s);
 if(withBtn){var b=document.createElement('button');b.type='button';b.textContent=en()?'Install':'نصب';b.style.cssText='min-height:38px;padding:0 18px;border-radius:12px;border:0;cursor:pointer;font-weight:600;color:#F6F5F1;background:var(--pb,#50795C)';b.onclick=function(){if(!ev)return;ev.prompt();ev.userChoice.then(function(){ev=null;d.remove()},function(){})};d.appendChild(b)}
 var x=document.createElement('button');x.type='button';x.textContent='×';x.setAttribute('aria-label',en()?'Close':'بستن');x.style.cssText='min-height:34px;min-width:34px;border-radius:10px;border:1px solid var(--bd,#27342c);background:none;color:inherit;cursor:pointer';x.onclick=function(){d.remove()};d.appendChild(x);document.body.appendChild(d)}
function offer(){if(standalone()){bar(en()?'The app is already installed on this device.':'برنامه از قبل روی این دستگاه نصب شده است.');return}
 if(ev){done=true;bar(en()?'Install this app on your device?':'برنامه روی این دستگاه نصب شود؟',true)}}
window.addEventListener('beforeinstallprompt',function(){setTimeout(offer,50)});
setTimeout(function(){if(done||standalone())return;if(!ev)bar(en()?'Your browser did not offer installation here. Use the steps for your system on the download page (for example Share → Add to Home Screen on iPhone).':'مرورگر شما در این‌جا امکان نصب را پیشنهاد نکرد. راهنمای سیستم خود را در صفحه‌ی دانلود ببینید (مثلاً در iPhone: اشتراک‌گذاری ← Add to Home Screen).')},3500);
if(standalone())setTimeout(offer,300)})();
})();
