import './style.css';
import './experience.css';
import './tech.css';
import './custom.css';
import { profile, projects, chapters, achievements, certifications } from './content.js';
import { arrow, art, chapterArtwork } from './visuals.js';
import { renderPage } from './view.js';
import { initMotion } from './motion.js';

document.querySelector('#app').innerHTML = renderPage(profile, projects, chapters, achievements, certifications);

const mediaQuery = matchMedia('(prefers-reduced-motion: reduce)');
let paused = mediaQuery.matches;
function setMotion() {
  document.documentElement.classList.toggle('motion-paused', paused);
  document.querySelector('.motion-toggle').setAttribute('aria-pressed', String(paused));
  document.querySelector('.motion-toggle').setAttribute('aria-label', paused ? 'Play animations' : 'Pause animations');
  document.querySelector('.pause-icon').textContent = paused ? '▶' : 'Ⅱ';
  document.querySelector('.footer-motion').textContent = paused ? 'Play motion' : 'Pause motion';
  dispatchEvent(new Event('motionchange'));
}
document.querySelectorAll('.motion-toggle,.footer-motion').forEach(b=>b.addEventListener('click',()=>{paused=!paused;setMotion()}));
mediaQuery.addEventListener('change',e=>{paused=e.matches;setMotion()});
setMotion();

document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter;document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});let count=0;document.querySelectorAll('.project-card').forEach(card=>{card.hidden=filter!=='All projects'&&card.dataset.category!==filter;if(!card.hidden){count++;card.classList.add('visible')}});document.querySelector('.project-grid').classList.toggle('filtered',filter!=='All projects');document.querySelector('.filter-status').textContent=`Showing ${count} ${count===1?'project':'projects'}`;}));

function showChapter(index) {
  const c = chapters[index];
  document.querySelectorAll('button[data-chapter]').forEach((b, i) => {
    b.setAttribute('aria-selected', String(i === index));
    b.tabIndex = i === index ? 0 : -1;
  });
  const panel = document.querySelector('#chapter-panel');
  panel.setAttribute('aria-labelledby', `chapter-tab-${index}`);
  const linkMarkup = c.link
    ? `<a class="chapter-link" href="${c.link.href}" target="_blank" rel="noopener noreferrer">${c.link.label} <span>↗</span></a>`
    : '';
  panel.innerHTML = `<span class="eyebrow">CHAPTER ${c.number} · ${c.kicker}</span><h3>${c.title}</h3><p>${c.text}</p><span class="chapter-note">${c.note} <span>↗</span></span>${linkMarkup}`;
  document.querySelector('.journey-art').innerHTML = chapterArtwork(c.shape);
  document.querySelector('.journey').dataset.chapter = index;
}
showChapter(0);
const motion = initMotion({ isPaused: () => paused, selectChapter: showChapter });
document.querySelectorAll('button[data-chapter]').forEach((button, i) => {
  button.addEventListener('click', () => motion.goToChapter(i));
  button.addEventListener('keydown', event => {
    let next = i;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (i + 1) % chapters.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (i + chapters.length - 1) % chapters.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = chapters.length - 1;
    else return;
    event.preventDefault();
    motion.goToChapter(next);
    document.querySelector(`#chapter-tab-${next}`).focus({ preventScroll: true });
  });
});

const menuButton=document.querySelector('.menu-toggle');
function closeMenu(){menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation');document.querySelector('.mobile-nav').hidden=true;}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');document.querySelector('.mobile-nav').hidden=!open});
document.querySelectorAll('.mobile-nav a').forEach(a=>a.addEventListener('click',closeMenu));
addEventListener('keydown',e=>{if(e.key==='Escape'&&menuButton.getAttribute('aria-expanded')==='true'){closeMenu();menuButton.focus()}});

function openDialog(dialog){if(!dialog.open)dialog.showModal();document.body.classList.add('dialog-open')}
document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>document.body.classList.toggle('dialog-open',Boolean(document.querySelector('dialog[open]'))));dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})});
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{
  const p=projects.find(p=>p.id===button.dataset.project);
  const dialog=document.querySelector('.project-dialog');
  const actionsMarkup = p.links && p.links.length
    ? `<div class="case-actions">${p.links.map(l=>`<a class="button ${l.primary?'button-dark':'button-light'}" href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label} ${arrow}</a>`).join('')}</div>`
    : p.note
      ? `<p class="case-note">${p.note}</p>`
      : '';
  dialog.querySelector('.dialog-body').innerHTML=`<div class="dialog-art project-art ${p.art}">${art(p.art)}</div><div class="case-study"><p class="eyebrow">${p.year} / ${p.category.toUpperCase()}</p><h2 id="project-dialog-title">${p.title}<span class="orange">.</span></h2><p class="case-lead">${p.description}</p><div class="about-tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>${actionsMarkup}<div class="case-detail"><h3>The problem</h3><p>${p.question}</p></div><div class="case-detail"><h3>The implementation</h3><p>${p.approach}</p></div><div class="case-detail"><h3>Key results</h3><p>${p.lesson}</p></div><button class="text-link next-project">Next project ${arrow}</button></div>`;
  dialog.querySelector('.next-project').addEventListener('click',()=>{dialog.close();document.querySelector(`[data-project="${projects[(projects.indexOf(p)+1)%projects.length].id}"]`).click()});
  openDialog(dialog);
  dialog.scrollTop=0;
}));

const contactDialog=document.querySelector('.contact-dialog');
contactDialog.querySelector('.contact-explainer').textContent=`Write a note below to open a pre-addressed email to ${profile.email} in your email app.`;
contactDialog.querySelector('[type="submit"]').innerHTML='Open email draft'+arrow;
document.querySelector('.contact-open').addEventListener('click',()=>openDialog(contactDialog));
document.querySelector('#contact-form').addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(e.target);
  const name=String(data.get('name')).trim();
  const email=String(data.get('email')).trim();
  const message=String(data.get('message')).trim();
  const status=document.querySelector('.contact-status');
  if(!name||!message){status.textContent='Please add your name and a message.';return;}
  const body=`From: ${name} <${email}>\n\n${message}`;
  location.href=`mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(`Hello Hardik — from ${name}`)}&body=${encodeURIComponent(body)}`;
  status.textContent='Your email draft is ready. Send it from your email app.';
});
