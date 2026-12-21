refreshIcons();
document.getElementById('registerForm').addEventListener('submit', async function(e){
  e.preventDefault();
  const msg=document.getElementById('authMsg');
  const fullName=document.getElementById('fullName').value.trim();
  const password=document.getElementById('password').value;
  const confirmPassword=document.getElementById('confirmPassword').value;
  if(!fullName){ msg.className='error'; msg.textContent='من فضلك أدخل الاسم الكامل.'; return; }
  if(password !== confirmPassword){ msg.className='error'; msg.textContent='كلمتا المرور غير متطابقتين. أعد الكتابة من فضلك.'; document.getElementById('confirmPassword').focus(); return; }
  msg.className='ok'; msg.textContent='جارٍ إنشاء الحساب...';
  const { data, error } = await supabaseClient.auth.signUp({ email: document.getElementById('email').value.trim(), password: password, options: { data: { full_name: fullName } } });
  if(error){ msg.className='error'; msg.textContent='تعذر إنشاء الحساب: '+error.message; return; }
  if(data && data.session){ window.location.href='../dashboard/index.html'; }
  else { msg.className='ok'; msg.textContent='تم إنشاء الحساب. إذا طلب Supabase تأكيد البريد، افتح بريدك وأكّد ثم سجّل الدخول.'; }
});
redirectIfLoggedIn('../dashboard/index.html');
