import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import './style.css';
const site = import.meta.env.VITE_PATIENT_SITE || 'https://transcendingpsychiatry.com';
const allowed = new Set(['https://transcendingpsychiatry.com','https://www.transcendingpsychiatry.com','https://transcending-yzat-git-feature-patient-pwa-dariuss-projects.vercel.app']);
if (!allowed.has(new URL(site).origin)) throw new Error('Unapproved patient site');
const portal = 'https://transcendingpsych.intakeq.com/portal';
const logo = '<svg viewBox="0 0 114 82" aria-hidden="true"><circle cx="37" cy="41" r="35" stroke="#FF5A1F"/><circle cx="57" cy="41" r="35" stroke="#FF7A2F"/><circle cx="77" cy="41" r="35" stroke="#FF9B58"/></svg><span>TRANSCENDING<small>PSYCHIATRY LLC</small></span>';
const icons = {home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',login:'<path d="M10 17l5-5-5-5M15 12H3m10-9h8v18h-8"/>',book:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',phone:'<path d="M4 3h4l2 5-3 2a15 15 0 0 0 7 7l2-3 5 2v4c0 1-1 2-2 2C9 21 3 15 2 5c0-1 1-2 2-2z"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',services:'<path d="M3 12h4l3-7 4 14 3-7h4"/>',blog:'<path d="M12 5v16M3 4c4 0 6 1 9 3 3-2 5-3 9-3v15c-4 0-6 1-9 2-3-1-5-2-9-2z"/>',web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18z"/>',insurance:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-14 5h4"/>'};
const icon = k => '<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[k]+'</svg>';
const tile = (action,k,title,sub) => '<button class="tile" data-action="'+action+'">'+icon(k)+'<strong>'+title+'</strong><small>'+sub+'</small></button>';
const menu = [['home','home','Home'],['login','login','Patient Login'],['book','book','Book Appointment'],['services','services','Our Services'],['insurance','insurance','Insurance & Coverage'],['contact','phone','Contact'],['blog','blog','Patient Resources / Blog'],['web','web','Visit Website']];
document.querySelector('#app').innerHTML = '<main><header><button class="menu" data-action="menu" aria-label="Open menu">'+icon('menu')+'</button><div class="logo">'+logo+'</div></header><section class="hero"><span class="tag">YOUR PATIENT APP</span><h1>Welcome back.</h1><p>Your care, your appointments, your mental wellness journey. All within reach.</p><button class="primary" data-action="login">'+icon('login')+'<span><strong>Patient Login</strong><small>Access your patient portal</small></span><b>→</b></button><small>Patient portal provided by IntakeQ</small></section><button class="appointment" data-action="book">'+icon('book')+'<span><strong>Request an appointment</strong><small>Book directly from the app</small></span><b>›</b></button><h2>How can we help?</h2><div class="tiles">'+tile('contact','phone','Contact our office','We’re here to help')+tile('services','services','Our services','Explore your care')+tile('blog','blog','Patient resources','Articles & insights')+tile('web','web','Visit website','About our practice')+'</div><section class="insurance" id="insurance"><h2>Insurance & coverage</h2><div class="providers">'+['Aetna','Cigna','UnitedHealthcare','Horizon BCBS of New Jersey','Optum','AmeriHealth'].map(n=>'<span>'+n+'</span>').join('')+'</div><p>Participation and benefits vary by plan. Confirm eligibility and coverage before receiving services.</p><button class="secondary" data-action="contact">Contact us about coverage</button></section><footer>For emergencies, call 911. This app is not monitored for urgent messages.<br><button data-action="privacy">Privacy</button> · <button data-action="notice">Notice of Privacy Practices</button></footer></main><nav class="bottom">'+[['home','home','Home'],['book','book','Book'],['contact','phone','Contact'],['login','login','Login']].map(([a,k,t])=>'<button data-action="'+a+'">'+icon(k)+t+'</button>').join('')+'</nav><dialog id="menu"><div class="dialog-head"><h2>Explore</h2><button data-action="close" aria-label="Close menu">×</button></div><div class="logo">'+logo+'</div>'+menu.map(([a,k,t])=>'<button class="menu-item" data-action="'+a+'">'+icon(k)+t+'</button>').join('')+'</dialog><dialog id="contact"><div class="dialog-head"><h2>Contact our office</h2><button data-action="close" aria-label="Close contact">×</button></div><p>Contact the practice for appointments and insurance questions.</p><a href="tel:+16465801030">Call (646) 580-1030</a><a href="mailto:info@transcendingpsychiatry.sprucecare.com">Email our office</a><p>Fax: (732) 605-5890. Use the patient portal for sensitive information.</p></dialog><div id="status" role="status"></div>';
const closeDialogs = () => document.querySelectorAll('dialog[open]').forEach(d=>d.close());
let opening = false;
async function openSheet(url) {
 if (opening) return;
 closeDialogs();
 if (!Capacitor.isNativePlatform()) {window.open(url,'_blank','noopener,noreferrer');return;}
 opening=true;
 try {await Browser.open({url,toolbarColor:'#fff7f0',presentationStyle:'fullscreen'});}
 catch {document.querySelector('#status').textContent='Unable to open this page. Please try again.';}
 finally {opening=false;}
}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-action]');if(!button)return;
 const action=button.dataset.action;
 document.querySelector('#status').textContent='';
 if(action==='menu'){closeDialogs();document.querySelector('#menu').showModal();return;}
 if(action==='contact'){closeDialogs();document.querySelector('#contact').showModal();return;}
 if(action==='close'){closeDialogs();return;}
 if(action==='home'){closeDialogs();window.scrollTo({top:0,behavior:'smooth'});return;}
 if(action==='insurance'){closeDialogs();document.querySelector('#insurance').scrollIntoView({behavior:'smooth'});return;}
 const paths={book:'/app/native-booking',services:'/#services',blog:'/blog',web:'/',privacy:'/privacy',notice:'/notice-of-privacy-practices'};
 if(action==='login')void openSheet(portal);
 else if(paths[action])void openSheet(new URL(paths[action],site).href);
});