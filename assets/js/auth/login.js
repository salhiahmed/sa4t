refreshIcons();
document.getElementById('loginForm').addEventListener('submit', async function(e){
  e.preventDefault();
  const msg=document.getElementById('authMsg'); msg.className='ok'; msg.textContent='جارٍ تسجيل الدخول...';
  const { error } = await supabaseClient.auth.signInWithPassword({ email: document.getElementById('email').value.trim(), password: document.getElementById('password').value });
  if(error){ msg.className='error'; msg.textContent='فشل الدخول: '+error.message; }
  else { window.location.href='../dashboard/index.html'; }
});
redirectIfLoggedIn('../dashboard/index.html');
