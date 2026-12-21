refreshIcons();
(function(){
  var msg = document.getElementById('pendingMsg');
  var emailEl = document.getElementById('pendingEmail');
  var email = sessionStorage.getItem('sa4t_pending_email') || '';
  if(emailEl && email){ emailEl.textContent = email; }
  function setMsg(text, ok){ if(msg){ msg.textContent = text; msg.className = ok ? 'ok' : 'error'; } }
  function goDashboard(){ window.location.href = '../dashboard/index.html'; }
  async function checkConfirmed(){
    try {
      var res = await supabaseClient.auth.getSession();
      var user = res.data && res.data.session ? res.data.session.user : null;
      if(user && user.email_confirmed_at){ goDashboard(); return true; }
      if(user){ goDashboard(); return true; }
    } catch(e){}
    return false;
  }
  if(supabaseClient.auth.onAuthStateChange){
    supabaseClient.auth.onAuthStateChange(function(_event, session){
      if(session && session.user){ goDashboard(); }
    });
  }
  checkConfirmed();
  var continueBtn = document.getElementById('continueBtn');
  if(continueBtn){
    continueBtn.addEventListener('click', async function(){
      setMsg('جارٍ التحقق...', true);
      var done = await checkConfirmed();
      if(!done){ setMsg('لم يتم تأكيد البريد بعد. افتح الرسالة في بريدك واضغط رابط التأكيد ثم حاول مرة أخرى.', false); }
    });
  }
  var resendBtn = document.getElementById('resendBtn');
  if(resendBtn){
    resendBtn.addEventListener('click', async function(){
      if(!email){ email = window.prompt('أدخل بريدك الإلكتروني لإعادة إرسال رسالة التأكيد:'); if(!email) return; email = email.trim(); sessionStorage.setItem('sa4t_pending_email', email); if(emailEl) emailEl.textContent = email; }
      setMsg('جارٍ إعادة الإرسال...', true);
      var redirectTo = new URL('../dashboard/index.html', window.location.href).href;
      var result = await supabaseClient.auth.resend({ type: 'signup', email: email, options: { emailRedirectTo: redirectTo } });
      if(result.error){ setMsg('تعذر إعادة الإرسال: ' + result.error.message, false); }
      else { setMsg('تمت إعادة إرسال رسالة التأكيد. تحقق من بريدك الإلكتروني.', true); }
    });
  }
})();
