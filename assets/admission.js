// Admission form: validates, makes a 3% discount code, saves to Google Sheet via /api/admission, opens WhatsApp.
{
  const WA = '919462249787';
  const $ = id => document.getElementById(id);
  const form = $('form'), done = $('done'), err = $('err'), phone = $('phone'), submit = $('submit');
  let code = '';
  phone.addEventListener('input', () => { phone.value = phone.value.replace(/\D/g, '').slice(0, 10); });

  form.addEventListener('submit', async e => {
    e.preventDefault(); err.textContent = '';
    const v = id => $(id).value.trim();
    const d = { child: v('child'), cls: v('cls'), village: v('village'), parent: v('parent'), phone: v('phone'), prev: v('prev'), website: v('website') };
    for (const k of ['child', 'cls', 'village', 'parent', 'phone']) {
      if (!d[k]) { err.textContent = 'Please fill in all the required details.'; $(k).focus(); return; }
    }
    if (!/^[6-9]\d{9}$/.test(d.phone)) { err.textContent = 'Please enter a valid 10-digit mobile number.'; phone.focus(); return; }

    const L = 'ABCDEFGHJKMNPQRSTUVWXYZ', r = () => L[Math.floor(Math.random() * L.length)];
    code = 'LVS3-' + d.phone.slice(-4) + r() + r();
    d.code = code;

    submit.disabled = true; submit.textContent = 'Sending…';
    let saved = false;
    try {
      const res = await fetch('/api/admission', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
      saved = res.ok;
    } catch (_) { saved = false; }
    submit.disabled = false; submit.textContent = 'Register & get 3% discount code';

    $('code').textContent = code;
    $('doneTxt').textContent = `Registration for ${d.child} (${d.cls}). Your 3% discount code:`;
    $('saved').textContent = saved
      ? '✓ Your details have reached the school. We will contact you soon.'
      : 'Please tap “Send on WhatsApp” below so that your details reach the school.';
    $('saved').style.color = saved ? 'var(--ok)' : '#b5651d';
    const msg = `Hello Lotus Valley School,\nI am registering for admission through the website.\n\nChild's name: ${d.child}\nClass: ${d.cls}\nParent: ${d.parent}\nVillage: ${d.village}\nMobile: ${d.phone}${d.prev ? `\nPrevious school: ${d.prev}` : ''}\n\n3% discount code: ${code}`;
    $('wa').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
    form.hidden = true; done.hidden = false; done.scrollIntoView({ block: 'center' });
  });

  $('copy').addEventListener('click', async e => {
    try { await navigator.clipboard.writeText(code); e.target.textContent = 'Copied ✓'; } catch (_) { e.target.textContent = code; }
  });
  $('again').addEventListener('click', () => {
    form.reset(); form.hidden = false; done.hidden = true; $('copy').textContent = 'Copy code'; $('child').focus();
  });
}
