refreshIcons();
initPasswordToggles();
document.getElementById('loginForm').addEventListener('submit', async function(e){
  e.preventDefault();
  const msg=document.getElementById('authMsg'); msg.className='ok'; msg.textContent='جارٍ تسجيل الدخول...';
  const loginEmail = document.getElementById('email').value.trim();
  const { error } = await supabaseClient.auth.signInWithPassword({ email: loginEmail, password: document.getElementById('password').value });
  if(error){
    if(error.message && error.message.toLowerCase().indexOf('not confirmed') !== -1 || error.message && error.message.toLowerCase().indexOf('email not confirmed') !== -1){
      sessionStorage.setItem('sa4t_pending_email', loginEmail);
      msg.className='error'; msg.textContent='بريدك الإلكتروني غير مؤكد بعد. تصفح صفحة التأكيد لإعادة إرسال الرسالة.';
      setTimeout(function(){ window.location.href='pending.html'; }, 1200);
    } else {
      msg.className='error'; msg.textContent='فشل الدخول: '+error.message;
    }
  }
  else { window.location.href='../dashboard/index.html'; }
});
redirectIfLoggedIn('../dashboard/index.html');
