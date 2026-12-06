"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRef } from "react";
import { LogIn, CalendarDays, Phone, HeartPulse, BookOpen, Globe, Home, ShieldCheck, Mail, ArrowRight, ChevronRight, Download, X, Menu, CreditCard, Share, SquarePlus, CheckCircle, Smartphone } from "lucide-react";
import { AnimatedLogo } from "../components/Navbar";
import { useBooking } from "../components/BookingProvider";
import PatientSplash from "./PatientSplash";

const portal = "https://transcendingpsych.intakeq.com/portal";
type Platform = "ios" | "android";
type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{outcome:string}> };

export default function PatientApp() {
  const { openBooking } = useBooking();
  const [panel, setPanel] = useState<"menu" | "contact" | "login" | "web" | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { const el = dialog.current; if (!el) return; if (panel && !el.open) el.showModal(); else if (!panel && el.open) el.close(); }, [panel]);
  const [webPath,setWebPath] = useState("/#services");
  const [webTitle,setWebTitle] = useState("Our services");
  function openWeb(path:string,title:string) {setWebPath(path);setWebTitle(title);setPanel("web");}
  function openServices() {openWeb("/#services","Our services");}
  const insurers = [{name:"Aetna",logo:"/images/Aetna.png"},{name:"Cigna",logo:"/images/Cigna.png"},{name:"UnitedHealthcare",logo:"/images/UH.png"},{name:"Horizon Blue Cross Blue Shield of New Jersey",logo:"/images/Horizon.png"},{name:"Optum",logo:"/images/Optum.png"},{name:"AmeriHealth",logo:"/images/AmeriHealth_2.png"}];
  function showInsurance() { setPanel(null); requestAnimationFrame(()=>document.getElementById("app-insurance")?.scrollIntoView({behavior:"smooth"})); }
  function bookFromMenu() {
    if (dialog.current?.open) dialog.current.close();
    setPanel(null);
    openBooking();
  }
  const [install, setInstall] = useState<InstallEvent | null>(null);
  const [platform, setPlatform] = useState<Platform | null>(null);
  const installDialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { const el=installDialog.current; if(!el)return; if(platform && !el.open)el.showModal(); else if(!platform && el.open)el.close(); }, [platform]);
  useEffect(() => {
    const media = window.matchMedia("(display-mode: standalone)");
    const standalone = () => media.matches || Boolean((navigator as Navigator & {standalone?:boolean}).standalone);
    const requested = new URLSearchParams(window.location.search).get("install");
    if (!standalone() && (requested === "ios" || requested === "android")) setPlatform(requested);
    const capture = (event:Event) => {event.preventDefault(); setInstall(event as InstallEvent);};
    const done = () => {setPlatform(null); setInstall(null);};
    const sync = () => {if (standalone()) done();};
    media.addEventListener("change", sync);
    window.addEventListener("beforeinstallprompt", capture);
    window.addEventListener("appinstalled", done);
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/patient-app-sw.js", {scope:"/app"}).catch(console.error);
    return () => {media.removeEventListener("change", sync); window.removeEventListener("beforeinstallprompt", capture); window.removeEventListener("appinstalled", done);};
  }, []);
  function dismissInstall() {
    setPlatform(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("install");
    window.history.replaceState(window.history.state, "", url);
  }
  async function installAndroid() {
    if (!install) return;
    try {await install.prompt(); const choice = await install.userChoice; if (choice.outcome === "accepted") dismissInstall();}
    catch { /* Keep the manual instructions visible. */ }
    finally {setInstall(null);}
  }
  const tiles = [
    {label:"Contact our office", sub:"We're here to help", href:"#contact", Icon:Phone},
    {label:"Our services", sub:"Explore your care", href:"#services", Icon:HeartPulse},
    {label:"Patient resources", sub:"Articles & insights", href:"/blog", Icon:BookOpen},
    {label:"Visit website", sub:"About our practice", href:"/", Icon:Globe},
  ];
  return (
    <div className="min-h-dvh bg-[#faf6f2] text-[#29231f]" style={{paddingTop:"env(safe-area-inset-top)",paddingBottom:"calc(100px + env(safe-area-inset-bottom))"}}>
      <PatientSplash />
      <div className="mx-auto max-w-xl px-4 pt-5 sm:px-8 sm:pt-10">
        <header className="flex items-center justify-center rounded-3xl border border-white bg-white/90 px-3 py-5 shadow-[0_8px_30px_rgba(92,58,38,.05)]">
          <button type="button" onClick={()=>setPanel("menu")} aria-label="Open navigation menu" className="mr-2 grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#fff0e4] text-[#87350f]"><Menu size={24}/></button><AnimatedLogo compact/>
        </header>
        <dialog ref={installDialog} onCancel={dismissInstall} onClose={dismissInstall} aria-labelledby="install-title" className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-24px)] max-w-md overflow-y-auto rounded-[30px] border border-[#ead6c8] bg-white p-6 text-[#29231f] shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm sm:p-8">
          <button type="button" onClick={dismissInstall} aria-label="Close installation popup" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-[#faf0e8] text-[#87350f]"><X size={20}/></button>
          <div className="flex flex-col items-center text-center">
            <div className="grid h-20 w-20 place-items-center rounded-3xl bg-[#fff0e4]"><Image src="/app/app-icon/192" width={72} height={72} alt="" className="rounded-2xl"/></div>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[.17em] text-[#a64516]">Patient app</p>
            <h2 id="install-title" className="mt-1 text-2xl font-bold tracking-tight">Transcending Psychiatry</h2>
            <p className="mt-2 text-sm text-[#68594f]">Your care. Always within reach.</p>
            <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#68594f]"><CheckCircle size={15} className="text-[#176b46]"/> Free · No app store required</p>
          </div>
          <div className="my-5 border-t border-[#efe2d9]"/>
          {platform==="ios" ? <div className="space-y-3">
            <p className="text-center text-sm font-bold">Install on iPhone or iPad</p>
            <div className="flex items-center gap-3 rounded-2xl bg-[#faf6f2] p-3"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-[#007aff]"><Share size={26}/></span><div><p className="text-sm font-bold">1. Tap Share</p><p className="text-xs text-[#68594f]">In Safari or your supported browser menu.</p></div></div>
            <div className="flex items-center gap-3 rounded-2xl bg-[#faf6f2] p-3"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white"><SquarePlus size={26}/></span><div><p className="text-sm font-bold">2. Add to Home Screen</p><p className="text-xs text-[#68594f]">Enable Open as Web App if shown, then tap Add.</p></div></div>
          </div> : <div className="space-y-3">
            <p className="text-center text-sm font-bold">Install on Android</p>
            {install ? <button type="button" onClick={installAndroid} className="flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#176b46] font-bold text-white"><Download size={20}/> Install App</button> : <div className="flex items-center gap-3 rounded-2xl bg-[#faf6f2] p-4"><Smartphone size={26} className="shrink-0 text-[#176b46]"/><p className="text-sm text-[#68594f]">Open Chrome’s three-dot menu, choose Install app or Add to Home screen, and confirm.</p></div>}
          </div>}
          <button type="button" onClick={dismissInstall} className="mt-5 min-h-12 w-full rounded-xl border border-[#ead6c8] text-sm font-semibold text-[#87350f]">Continue to patient app</button>
        </dialog>
        <section className="relative mt-5 isolate overflow-hidden rounded-[32px] bg-[#482e25] px-6 pb-8 pt-7 text-white shadow-[0_20px_45px_rgba(70,35,20,.18)] sm:px-9 sm:pt-10">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[#e87b40]/25 blur-3xl"/>
          <svg aria-hidden="true" viewBox="0 0 200 150" className="pointer-events-none absolute -right-12 -top-4 -z-10 w-52 opacity-20" fill="none"><circle cx="70" cy="75" r="62" stroke="#ff9b58" strokeWidth="1.5"/><circle cx="105" cy="75" r="62" stroke="#ff9b58" strokeWidth="1.5"/><circle cx="140" cy="75" r="62" stroke="#ff9b58" strokeWidth="1.5"/></svg>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#ffe0c7]"><span className="h-1.5 w-1.5 rounded-full bg-[#ffae76]"/> YOUR PATIENT APP</span>
          <h1 className="mt-5 text-[38px] font-semibold leading-[1.08] tracking-tight sm:text-5xl">Welcome back.</h1>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#f4ded0] sm:text-base">Your care, your appointments, your mental wellness journey. All within reach.</p>
          <button type="button" onClick={()=>setPanel("login")} className="w-full text-left mt-7 flex min-h-[66px] items-center gap-3 rounded-2xl bg-[#ffd5b5] px-4 text-[#482e25] shadow-lg transition hover:bg-[#ffe3cf] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/55"><LogIn size={22}/></span><span className="flex-1"><span className="block text-lg font-bold">Patient Login</span><span className="block text-xs font-medium">Access your patient portal</span></span><ArrowRight size={21}/>
          </button>
          <p className="mt-4 flex items-center gap-2 text-xs text-[#f4ded0]"><ShieldCheck size={16}/> Patient portal provided by IntakeQ</p>
        </section>
        <section aria-label="Appointments" className="mt-5">
          <button type="button" onClick={openBooking} className="flex min-h-24 w-full items-center gap-4 rounded-[24px] border border-[#ecd9cb] bg-white p-4 text-left shadow-[0_8px_28px_rgba(92,58,38,.06)] transition hover:border-[#e58e59] focus-visible:outline-2 focus-visible:outline-[#a64516]">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#fff0e4] text-[#a64516]"><CalendarDays size={26}/></span>
            <span className="flex-1"><span className="block text-base font-bold">Request an appointment</span><span className="mt-1 block text-xs leading-relaxed text-[#68594f]">Book directly within the app</span></span><ChevronRight className="shrink-0 text-[#a64516]" size={22}/>
          </button>
        </section>
        <section aria-label="Quick access" className="mt-7">
          <div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-bold tracking-tight">How can we help?</h2><span className="text-xs text-[#68594f]">Quick access</span></div>
          <div className="grid grid-cols-2 gap-3">{tiles.map(({label,sub,href,Icon})=><a key={label} href={href} onClick={e=>{e.preventDefault();if(href==="#contact")setPanel("contact");else if(href==="#services")openServices();else openWeb(href,label);}} className="flex min-h-32 flex-col rounded-[22px] border border-[#efe2d9] bg-white p-4 shadow-[0_5px_18px_rgba(92,58,38,.04)] transition hover:border-[#e58e59] focus-visible:outline-2 focus-visible:outline-[#a64516]"><span className="flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#fff0e4] text-[#a64516]"><Icon size={21}/></span><ChevronRight size={16} className="text-[#a64516]"/></span><span className="mt-3 text-sm font-bold">{label}</span><span className="mt-1 text-xs leading-relaxed text-[#68594f]">{sub}</span></a>)}</div>
        </section>
        <section id="app-insurance" className="mt-7 scroll-mt-5 rounded-[24px] border border-[#ecd9cb] bg-white p-5">
          <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#fff0e4] text-[#a64516]"><CreditCard size={23}/></span><div><h2 className="text-lg font-bold">Insurance & coverage</h2><p className="text-xs text-[#68594f]">Major insurance providers</p></div></div>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">{insurers.map(i=><div key={i.name} className="flex min-h-24 flex-col items-center justify-center gap-2 rounded-xl border border-[#efe2d9] p-2"><Image src={i.logo} alt="" width={120} height={42} className="h-10 w-full object-contain"/><span className="text-center text-[11px] font-medium">{i.name}</span></div>)}</div>
          <p className="mt-4 text-xs leading-relaxed text-[#68594f]">Participation and benefits vary by plan. Confirm network status, eligibility and coverage before receiving services.</p>
          <button type="button" onClick={()=>setPanel("contact")} className="mt-3 w-full rounded-xl bg-[#fff0e4] p-3 text-sm font-bold text-[#87350f]">Contact us about coverage</button>
        </section>
        <footer className="mt-6 rounded-2xl border border-[#efe2d9] bg-white/65 p-4 text-center text-xs leading-relaxed text-[#68594f]">
          <a href="mailto:info@transcendingpsychiatry.sprucecare.com" className="inline-flex items-center gap-1.5 font-semibold text-[#87350f]"><Mail size={15}/> Email our office</a>
          <p className="mt-3">For emergencies, call 911. This app is not monitored for urgent messages.</p>
          <p className="mt-3"><button type="button" onClick={()=>openWeb("/privacy","Privacy")} className="underline">Privacy</button> · <button type="button" onClick={()=>openWeb("/notice-of-privacy-practices","Notice of Privacy Practices")} className="underline">Notice of Privacy Practices</button></p>
        </footer>
      </div>
      <nav aria-label="Patient app navigation" className="fixed inset-x-0 bottom-0 z-40 border-t border-[#eddfd5] bg-white shadow-[0_-8px_30px_rgba(70,35,20,.05)]" style={{paddingBottom:"env(safe-area-inset-bottom)"}}>
        <div className="mx-auto grid max-w-xl grid-cols-4 px-2 py-2">
          <a href="/app" aria-current="page" className="flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-bold text-[#87350f]"><span className="rounded-full bg-[#fff0e4] px-4 py-1"><Home size={21}/></span>Home</a>
          <button type="button" onClick={openBooking} aria-label="Book an appointment" className="flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[#68594f]"><CalendarDays size={22}/> Book</button>
          <button type="button" onClick={()=>setPanel("contact")} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[#68594f]"><Phone size={22}/> Contact</button>
          <button type="button" onClick={()=>setPanel("login")} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[#68594f]"><LogIn size={22}/> Login</button>
        </div>
      </nav>
      <dialog ref={dialog} onCancel={()=>setPanel(null)} onClose={()=>setPanel(null)} aria-label={panel==="menu"?"Navigation":panel==="login"?"Patient login":panel==="contact"?"Contact our office":webTitle} className={panel==="web"?"fixed inset-0 m-auto h-[94dvh] max-h-[94dvh] w-[calc(100%-16px)] max-w-5xl overflow-hidden rounded-2xl bg-white p-0 text-[#29231f] shadow-2xl backdrop:bg-black/60":panel==="menu"?"fixed inset-y-0 left-0 right-auto m-0 h-dvh max-h-dvh w-[min(88vw,360px)] max-w-none overflow-y-auto bg-[#faf6f2] p-5 text-[#29231f] backdrop:bg-black/50":"fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-24px)] max-w-lg overflow-y-auto rounded-3xl bg-white p-5 text-[#29231f] shadow-2xl backdrop:bg-black/50"}>
        <div className={panel==="login"||panel==="web"?"flex h-16 items-center justify-between gap-2 border-b border-orange-100 px-4":"mb-5 flex items-center justify-between gap-2"}><h2 className="text-xl font-bold">{panel==="menu"?"Explore":panel==="login"?"Patient Login":panel==="contact"?"Contact our office":webTitle}</h2><button type="button" onClick={()=>setPanel(null)} aria-label="Close panel" className="grid h-10 w-10 place-items-center rounded-full bg-[#fff0e4] text-[#87350f]"><X size={22}/></button></div>
        {panel==="menu" && <div className="space-y-2"><AnimatedLogo compact/><nav aria-label="App menu" className="mt-5 grid gap-2">{[{label:"Home",Icon:Home,action:()=>setPanel(null)},{label:"Patient Login",Icon:LogIn,action:()=>setPanel("login")},{label:"Book appointment",Icon:CalendarDays,action:bookFromMenu},{label:"Our services",Icon:HeartPulse,action:openServices},{label:"Insurance & coverage",Icon:CreditCard,action:showInsurance},{label:"Contact",Icon:Phone,action:()=>setPanel("contact")}].map(({label,Icon,action})=><button key={label} type="button" onClick={action} className="flex min-h-12 items-center gap-3 rounded-xl bg-white p-3 text-left font-semibold"><Icon size={20} className="text-[#a64516]"/>{label}<ChevronRight size={16} className="ml-auto"/></button>)}<button type="button" onClick={()=>openWeb("/blog","Patient resources")} className="rounded-xl bg-white p-3 text-left font-semibold">Patient resources / Blog</button><button type="button" onClick={()=>openWeb("/","Visit website")} className="rounded-xl bg-white p-3 text-left font-semibold">Visit website</button></nav></div>}
        {panel==="contact" && <div className="space-y-3"><p className="text-sm text-[#68594f]">Contact the practice for appointments, general questions and insurance information.</p><a href="tel:+16465801030" className="flex items-center gap-3 rounded-xl bg-[#fff0e4] p-4 font-semibold text-[#87350f]"><Phone size={20}/><span>Call (646) 580-1030</span></a><a href="mailto:info@transcendingpsychiatry.sprucecare.com" className="flex items-start gap-3 rounded-xl border border-[#ecd9cb] p-4"><Mail className="shrink-0" size={20}/><span className="min-w-0 break-all text-sm"><strong>Email our office</strong><br/>info@transcendingpsychiatry.sprucecare.com</span></a><p className="text-xs text-[#68594f]">Fax: (732) 605-5890. Please use the patient portal for sensitive information. For emergencies call 911.</p></div>}
        {panel==="login" && <div className="space-y-4 p-5">
          <p className="text-sm leading-relaxed text-[#68594f]">Sign in directly with IntakeQ using your device’s secure browser view.</p>
          <a href={portal} target="_self" className="flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#a64516] p-4 font-bold text-white"><LogIn size={22}/> Open patient portal</a>
          <p className="text-xs leading-relaxed text-[#68594f]">When finished, use Done or the browser back button to return to Transcending Psychiatry.</p>
          <button type="button" onClick={()=>setPanel(null)} className="w-full rounded-xl border border-[#ecd9cb] p-3 font-semibold text-[#87350f]">Return to app</button>
        </div>}
        {panel==="web" && <iframe key={webPath} src={webPath} title={webTitle} className="block h-[calc(100%-64px)] w-full border-0 bg-white"/>}

      </dialog>
    </div>
  );
}
