// Video list. To add a YouTube video: put its ID in "yt" (the part after v= in the link).
{
  const videos = [
    { k: 'promo', t: 'Every child can bloom like a lotus', d: 'Our 36-second introduction — play it above.', dur: '0:36', local: true },
    { k: 'promo', t: 'Campus tour', d: 'Classrooms, smart class and playground — the whole school in one minute.', dur: '1:00', yt: '' },
    { k: 'promo', t: 'A message from the management', d: 'Why we are reopening the school, and our dream for the children.', dur: '2:00', yt: '' },
    { k: 'promo', t: 'Meet our teachers', d: 'A short introduction to each teacher — subject and experience.', dur: '1:30', yt: '' },
    { k: 'edu', t: 'One English sentence a day', d: 'Easy everyday English for children.', dur: '0:45', yt: '' },
    { k: 'edu', t: 'Easy Maths tricks', d: 'Tables, quick addition, subtraction and multiplication.', dur: '1:00', yt: '' },
    { k: 'edu', t: 'Rajasthan GK', d: 'Districts, forts, folk art and great people of our state.', dur: '1:00', yt: '' }
  ];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const box = document.getElementById('vids');
  const thumb = v => `<div class="thumb"><span class="kind">${v.k === 'edu' ? 'Learning' : 'Our School'}</span><span class="play" aria-hidden="true"></span><span class="dur">${esc(v.dur)}</span></div>`;
  const card = v => {
    const top = v.yt ? `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.yt)}" title="${esc(v.t)}" loading="lazy" allowfullscreen allow="encrypted-media; picture-in-picture"></iframe>` : thumb(v);
    const link = v.local ? '<a href="#videos">Watch now ↑</a>' : v.yt ? '' : '<span class="soon">Coming soon</span>';
    return `<article class="vid">${top}<div class="body"><h3>${esc(v.t)}</h3><p>${esc(v.d)}</p>${link}</div></article>`;
  };
  const draw = k => { box.innerHTML = videos.filter(v => k === 'all' || v.k === k).map(card).join(''); };
  const tabs = [...document.querySelectorAll('.tab')];
  tabs.forEach(b => b.addEventListener('click', () => { tabs.forEach(x => x.setAttribute('aria-selected', x === b)); draw(b.dataset.k); }));
  draw('all');
}
