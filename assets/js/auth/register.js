refreshIcons();
document.getElementById('registerForm').addEventListener('submit', async function(e){
  e.preventDefault();
  const msg=document.getElementById('authMsg'); msg.className='ok'; msg.textContent='جارٍ إنشاء الحساب...';
  const { data, error } = await supabaseClient.auth.signUp({ email: document.getElementById('email').value.trim(), password: document.getElementById('password').value });
  if(error){ msg.className='error'; msg.textContent='تعذر إنشاء الحساب: '+error.message; return; }
  if(data && data.session){ window.location.href='../dashboard/index.html'; }
  else { msg.className='ok'; msg.textContent='تم إنشاء الحساب. إذا طلب Supabase تأكيد البريد، افتح بريدك وأكّد ثم سجّل الدخول.'; }
});
redirectIfLoggedIn('../dashboard/index.html');
