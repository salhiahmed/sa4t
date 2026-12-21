const statusEl=document.getElementById('status');
const fullNameEl=document.getElementById('fullName'), classNameEl=document.getElementById('className'), notesEl=document.getElementById('studentNotes');
const searchEl=document.getElementById('searchInput'), listEl=document.getElementById('studentsList');
const formTitle=document.getElementById('formTitle'), saveBtn=document.getElementById('saveStudentBtn'), cancelBtn=document.getElementById('cancelEditBtn');
let currentUser=null, editingId=null, allStudents=[];
function setStatus(m,ok){ statusEl.textContent=m||''; statusEl.className=ok?'ok':'error'; }
function resetForm(){ editingId=null; fullNameEl.value=''; classNameEl.value=''; notesEl.value=''; formTitle.innerHTML='<i data-lucide="user-plus" style="color:#1B7A4D"></i> إضافة تلميذ'; saveBtn.innerHTML='<i data-lucide="check"></i> حفظ التلميذ'; cancelBtn.classList.add('hidden'); refreshIcons(); }
cancelBtn.addEventListener('click', function(){ resetForm(); setStatus(''); });
async function loadStudents(){
  setStatus('جارٍ تحميل التلاميذ...', true);
  const q=searchEl.value.trim();
  let query=supabaseClient.from('students').select('*').eq('user_id',currentUser.id).order('created_at',{ascending:false});
  if(q) query=query.ilike('full_name','%'+q+'%');
  const { data, error } = await query;
  if(error){ setStatus('خطأ: '+error.message); return; }
  allStudents=data||[]; renderStudents();
  setStatus(allStudents.length?'':'لا يوجد تلاميذ بعد. أضف أول تلميذ.', true);
}
function renderStudents(){
  listEl.innerHTML='';
  if(!allStudents.length){ listEl.innerHTML='<p class="muted">لا توجد نتائج.</p>'; return; }
  for(const s of allStudents){
    const box=document.createElement('div'); box.className='student';
    const h=document.createElement('h3'); h.textContent=s.full_name; box.appendChild(h);
    if(s.class_name){ const p=document.createElement('div'); p.className='muted'; p.style.fontWeight='700'; p.textContent='القسم: '+s.class_name; box.appendChild(p); }
    if(s.notes){ const p=document.createElement('div'); p.textContent=s.notes; box.appendChild(p); }
    const a=document.createElement('div'); a.className='actions';
    const eb=document.createElement('button'); eb.type='button'; eb.className='btn btn-light small-btn'; eb.innerHTML='<i data-lucide="pencil"></i> تعديل'; eb.addEventListener('click',function(){startEdit(s);});
    const db=document.createElement('button'); db.type='button'; db.className='btn btn-danger small-btn'; db.innerHTML='<i data-lucide="trash-2"></i> حذف'; db.addEventListener('click',function(){deleteStudent(s);});
    a.appendChild(eb); a.appendChild(db); box.appendChild(a); listEl.appendChild(box);
  }
  refreshIcons();
}
function startEdit(s){ editingId=s.id; fullNameEl.value=s.full_name||''; classNameEl.value=s.class_name||''; notesEl.value=s.notes||''; formTitle.innerHTML='<i data-lucide="pencil" style="color:#1B7A4D"></i> تعديل التلميذ'; saveBtn.innerHTML='<i data-lucide="check"></i> تحديث التلميذ'; cancelBtn.classList.remove('hidden'); refreshIcons(); window.scrollTo({top:0,behavior:'smooth'}); fullNameEl.focus(); }
async function deleteStudent(s){ if(!confirm('حذف '+s.full_name+'؟')) return; const { error } = await supabaseClient.from('students').delete().eq('id',s.id).eq('user_id',currentUser.id); if(error){ setStatus('خطأ: '+error.message); return; } setStatus('تم حذف التلميذ.',true); resetForm(); loadStudents(); }
document.getElementById('studentForm').addEventListener('submit', async function(e){
  e.preventDefault();
  const payload={ user_id:currentUser.id, full_name:fullNameEl.value.trim(), class_name:classNameEl.value.trim()||null, notes:notesEl.value.trim()||null };
  if(!payload.full_name){ setStatus('من فضلك أدخل اسم التلميذ.'); return; }
  setStatus('جارٍ الحفظ...',true);
  let r; if(editingId) r=await supabaseClient.from('students').update(payload).eq('id',editingId).eq('user_id',currentUser.id); else r=await supabaseClient.from('students').insert(payload);
  if(r.error){ setStatus('خطأ: '+r.error.message); return; }
  setStatus(editingId?'تم تحديث التلميذ.':'تم حفظ التلميذ.',true); resetForm(); loadStudents();
});
searchEl.addEventListener('input', function(){ loadStudents(); });
(async function init(){
  refreshIcons(); bindLogout('../auth/login.html');
  currentUser = await requireUser('../auth/login.html');
  if(!currentUser) return;
  const displayName = (currentUser.user_metadata && currentUser.user_metadata.full_name) || '';
  document.getElementById('teacherName').textContent = displayName;
  document.getElementById('userEmail').textContent = currentUser.email || '';
  loadStudents();
})();
