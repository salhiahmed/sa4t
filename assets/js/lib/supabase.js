const SUPABASE_URL = 'https://yhkbyhissejerqhpndsi.supabase.co';
const SUPABASE_KEY = 'sb_publishable_YaNSGiq_3N3CiLWWdg776w_P-hBlmhG';
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
function refreshIcons(){ if(window.lucide) window.lucide.createIcons(); }
function initPasswordToggles(){
  document.querySelectorAll('.password-toggle').forEach(function(btn){
    btn.addEventListener('click', function(){
      var input = document.getElementById(btn.getAttribute('data-target'));
      if(!input) return;
      var show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.innerHTML = '<i data-lucide="' + (show ? 'eye-off' : 'eye') + '"></i>';
      btn.setAttribute('aria-label', show ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور');
      btn.title = show ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور';
      refreshIcons();
      input.focus();
    });
  });
}
async function requireUser(redirectTo){
  const { data } = await supabaseClient.auth.getSession();
  if(!data.session){ window.location.href = redirectTo; return null; }
  return data.session.user;
}
async function redirectIfLoggedIn(target){
  const { data } = await supabaseClient.auth.getSession();
  if(data.session) window.location.href = target;
}
function bindLogout(target){
  const btn = document.getElementById('logoutBtn');
  if(btn) btn.addEventListener('click', async function(){ await supabaseClient.auth.signOut(); window.location.href = target || 'login.html'; });
}
