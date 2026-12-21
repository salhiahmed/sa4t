refreshIcons();
initPasswordToggles();
document.getElementById('registerForm').addEventListener('submit', async function(e){
  e.preventDefault();
  const msg=document.getElementById('authMsg');
  const fullName=document.getElementById('fullName').value.trim();
  const password=document.getElementById('password').value;
  const confirmPassword=document.getElementById('confirmPassword').value;
  if(!fullName){ msg.className='error'; msg.textContent='من فضلك أدخل الاسم الكامل.'; return; }
  if(password !== confirmPassword){ msg.className='error'; msg.textContent='كلمتا المرور غير متطابقتين. أعد الكتابة من فضلك.'; document.getElementById('confirmPassword').focus(); return; }
  msg.className='ok'; msg.textContent='جارٍ إنشاء الحساب...';
  const email = document.getElementById('email').value.trim();
  const { data, error } = await supabaseClient.auth.signUp({ email: email, password: password, options: { data: { full_name: fullName }, emailRedirectTo: new URL('../dashboard/index.html', window.location.href).href } });
  if(error){ msg.className='error'; msg.textContent='تعذر إنشاء الحساب: '+error.message; return; }
  sessionStorage.setItem('sa4t_pending_email', email);
  if(data && data.session){ window.location.href='../dashboard/index.html'; }
  else { window.location.href='pending.html'; }
});
redirectIfLoggedIn('../dashboard/index.html');
