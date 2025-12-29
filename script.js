// Minimal JS: validation, submit, UI states, confetti
const form = document.getElementById('signup-form');
const emailInput = document.getElementById('email');
const submitBtn = document.getElementById('submit-btn');
const messageBox = document.getElementById('message');
function validateEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setLoading(loading){
  submitBtn.disabled = loading;
  emailInput.disabled = loading;
  submitBtn.textContent = loading ? 'Sending…' : 'Join';
}

function showMessage(text, type=''){
  messageBox.textContent = text;
  messageBox.className = 'message ' + (type ? type : '');
}

// helper that sends the signup request once and returns a result object
async function sendSignup(email){
  const url = `https://mail-list-phi.vercel.app/add-email?email=${encodeURIComponent(email)}`;
  try{
    const res = await fetch(url, { method: 'GET' });
    const text = await res.text().catch(()=>"");
    return { ok: res.ok, status: res.status, text };
  }catch(err){
    return { ok:false, error: err && err.message ? err.message : String(err) };
  }
}

form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const email = emailInput.value.trim();
  if(!validateEmail(email)){
    showMessage('Please enter a valid email address.', 'error');
    emailInput.focus();
    return;
  }
  setLoading(true);
  showMessage('');

  try{
    // Send the signup request twice (as requested). Consider it successful if at least one succeeds.
    const attempt1 = await sendSignup(email);
    const attempt2 = await sendSignup(email);

    if(attempt1.ok || attempt2.ok){
      showMessage('Thanks — you’re on the list. We will email you!', 'success');
      form.reset();
      if(!attempt1.ok || !attempt2.ok){
        console.warn('One signup attempt failed:', attempt1, attempt2);
      }
    } else {
      console.error('Both signup attempts failed', attempt1, attempt2);
      showMessage('Something went wrong. Please try again later.', 'error');
    }
  }catch(err){
    console.error(err);
    showMessage('Network error. Please check your connection and try again.', 'error');
  }finally{
    setLoading(false);
  }
});

// small UX: press Enter anywhere focuses submit
emailInput.addEventListener('input', ()=>{
  if(messageBox.textContent) messageBox.textContent = '';
});
