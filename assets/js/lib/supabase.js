const SUPABASE_URL = 'https://yhkbyhissejerqhpndsi.supabase.co';
const SUPABASE_KEY = 'sb_publishable_YaNSGiq_3N3CiLWWdg776w_P-hBlmhG';
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
function refreshIcons(){ if(window.lucide) window.lucide.createIcons(); }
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
