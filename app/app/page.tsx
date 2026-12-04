"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { LogIn, CalendarDays, Phone, HeartPulse, BookOpen, Globe, Home, ShieldCheck, Mail, ArrowRight, ChevronRight, Download, X, Menu, ExternalLink, CreditCard } from "lucide-react";
import { AnimatedLogo } from "../components/Navbar";
import { useBooking } from "../components/BookingProvider";

const portal = "https://transcendingpsych.intakeq.com/portal";
type Platform = "ios" | "android";
type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{outcome:string}> };

export default function PatientApp() {
  const { openBooking } = useBooking();
  const [panel, setPanel] = useState<"menu" | "contact" | "login" | "services" | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { const el = dialog.current; if (!el) return; if (panel && !el.open) el.showModal(); else if (!panel && el.open) el.close(); }, [panel]);
  const services = [
    {label:"Medication management",description:"Individualized medication care, including assessment, discussion of treatment options and ongoing monitoring.",href:"/medication-management"},
    {label:"Psychiatric evaluations",description:"Comprehensive assessment of mental, emotional and physical health to guide an individualized treatment plan.",href:"/psychiatric-evaluation"},
    {label:"Conditions treated",description:"Care for anxiety, depression, bipolar disorder, schizophrenia, schizoaffective disorder, OCD, PTSD and personality disorders. The practice serves adolescents and adults ages 12 and older.",href:"/conditions-treated"},
    {label:"Telehealth",description:"Connect with the practice remotely for eligible psychiatric services. Ask the office about availability and eligibility.",href:"/services/telehealth"},
  ];
  const [selectedService, setSelectedService] = useState<number | null>(null);
  function openServices() {setSelectedService(null);setPanel("services");}
  const insurers = [{name:"Aetna",logo:"/images/Aetna.png"},{name:"Cigna",logo:"/images/Cigna.png"},{name:"UnitedHealthcare",logo:"/images/UH.png"},{name:"Horizon Blue Cross Blue Shield of New Jersey",logo:"/images/Horizon.png"},{name:"Optum",logo:"/images/Optum.png"},{name:"AmeriHealth",logo:"/images/AmeriHealth_2.png"}];
  function showInsurance() { setPanel(null); requestAnimationFrame(()=>document.getElementById("app-insurance")?.scrollIntoView({behavior:"smooth"})); }
  function bookFromMenu() {setPanel(null); dialog.current?.close(); openBooking();}
  const [install, setInstall] = useState<InstallEvent | null>(null);
  const [platform, setPlatform] = useState<Platform | null>(null);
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
      <div className="mx-auto max-w-xl px-4 pt-5 sm:px-8 sm:pt-10">
        <header className="flex items-center justify-center rounded-3xl border border-white bg-white/90 px-3 py-5 shadow-[0_8px_30px_rgba(92,58,38,.05)]">
          <button type="button" onClick={()=>setPanel("menu")} aria-label="Open navigation menu" className="mr-2 grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#fff0e4] text-[#87350f]"><Menu size={24}/></button><AnimatedLogo compact/>
        </header>
        {platform && <section aria-label="App installation instructions" className="mt-4 rounded-2xl border border-[#ead6c8] bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div><p className="text-xs font-bold uppercase tracking-wider text-[#a64516]">Get the patient app</p><h2 className="mt-1 text-lg font-bold">{platform==="ios"?"Install on iPhone or iPad":"Install on Android"}</h2></div>
            <button type="button" onClick={dismissInstall} aria-label="Dismiss installation instructions" className="rounded-full bg-[#faf0e8] p-2"><X size={20}/></button>
          </div>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#68594f]">
            {(platform==="ios"?["Open this page in Safari.","Tap Share.","Choose Add to Home Screen.","Enable Open as Web App if shown, then tap Add."]:["Open this page in Chrome.","Tap the three-dot menu.","Choose Install app or Add to Home screen, then confirm."]).map(step=><li key={step}>{step}</li>)}
          </ol>
          {platform==="android" && install && <button type="button" onClick={installAndroid} className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#176b46] font-bold text-white"><Download size={19}/> Install now</button>}
          <p className="mt-3 text-xs text-[#68594f]">No app store required.</p>
        </section>}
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
          <div className="grid grid-cols-2 gap-3">{tiles.map(({label,sub,href,Icon})=><a key={label} href={href} onClick={e=>{if(href==="#contact" || href==="#services"){e.preventDefault();if(href==="#contact")setPanel("contact");else openServices();}}} className="flex min-h-32 flex-col rounded-[22px] border border-[#efe2d9] bg-white p-4 shadow-[0_5px_18px_rgba(92,58,38,.04)] transition hover:border-[#e58e59] focus-visible:outline-2 focus-visible:outline-[#a64516]"><span className="flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#fff0e4] text-[#a64516]"><Icon size={21}/></span><ChevronRight size={16} className="text-[#a64516]"/></span><span className="mt-3 text-sm font-bold">{label}</span><span className="mt-1 text-xs leading-relaxed text-[#68594f]">{sub}</span></a>)}</div>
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
          <p className="mt-3"><Link href="/privacy" className="underline">Privacy</Link> · <Link href="/notice-of-privacy-practices" className="underline">Notice of Privacy Practices</Link></p>
        </footer>
      </div>
      <nav aria-label="Patient app navigation" className="fixed inset-x-0 bottom-0 z-40 border-t border-[#eddfd5] bg-white shadow-[0_-8px_30px_rgba(70,35,20,.05)]" style={{paddingBottom:"env(safe-area-inset-bottom)"}}>
        <div className="mx-auto grid max-w-xl grid-cols-4 px-2 py-2">
          <a href="/app" aria-current="page" className="flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-bold text-[#87350f]"><span className="rounded-full bg-[#fff0e4] px-4 py-1"><Home size={21}/></span>Home</a>
          <button type="button" onClick={openBooking} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[#68594f]"><CalendarDays size={22}/> Book</button>
          <button type="button" onClick={()=>setPanel("contact")} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[#68594f]"><Phone size={22}/> Contact</button>
          <button type="button" onClick={()=>setPanel("login")} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[#68594f]"><LogIn size={22}/> Login</button>
        </div>
      </nav>
      <dialog ref={dialog} onCancel={()=>setPanel(null)} onClose={()=>setPanel(null)} aria-label={panel==="menu"?"Navigation":panel==="login"?"Patient login":panel==="contact"?"Contact our office":"Our services"} className={panel==="login"?"fixed inset-0 m-auto max-h-[94dvh] w-[calc(100%-16px)] max-w-3xl overflow-y-auto rounded-2xl bg-white p-4 text-[#29231f] shadow-2xl backdrop:bg-black/50":panel==="menu"?"fixed inset-y-0 left-0 right-auto m-0 h-dvh max-h-dvh w-[min(88vw,360px)] max-w-none overflow-y-auto bg-[#faf6f2] p-5 text-[#29231f] backdrop:bg-black/50":"fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-24px)] max-w-lg overflow-y-auto rounded-3xl bg-white p-5 text-[#29231f] shadow-2xl backdrop:bg-black/50"}>
        <div className="mb-5 flex items-center justify-between gap-2"><h2 className="text-xl font-bold">{panel==="menu"?"Explore":panel==="login"?"Patient Login":panel==="contact"?"Contact our office":"Our services"}</h2><button type="button" onClick={()=>setPanel(null)} aria-label="Close panel" className="grid h-10 w-10 place-items-center rounded-full bg-[#fff0e4] text-[#87350f]"><X size={22}/></button></div>
        {panel==="menu" && <div className="space-y-2"><AnimatedLogo compact/><nav aria-label="App menu" className="mt-5 grid gap-2">{[{label:"Home",Icon:Home,action:()=>setPanel(null)},{label:"Patient Login",Icon:LogIn,action:()=>setPanel("login")},{label:"Book appointment",Icon:CalendarDays,action:bookFromMenu},{label:"Our services",Icon:HeartPulse,action:openServices},{label:"Insurance & coverage",Icon:CreditCard,action:showInsurance},{label:"Contact",Icon:Phone,action:()=>setPanel("contact")}].map(({label,Icon,action})=><button key={label} type="button" onClick={action} className="flex min-h-12 items-center gap-3 rounded-xl bg-white p-3 text-left font-semibold"><Icon size={20} className="text-[#a64516]"/>{label}<ChevronRight size={16} className="ml-auto"/></button>)}<a href="/blog" className="rounded-xl bg-white p-3 font-semibold">Patient resources</a><a href="/" className="rounded-xl bg-white p-3 font-semibold">Visit website</a></nav></div>}
        {panel==="contact" && <div className="space-y-3"><p className="text-sm text-[#68594f]">Contact the practice for appointments, general questions and insurance information.</p><a href="tel:+16465801030" className="flex items-center gap-3 rounded-xl bg-[#fff0e4] p-4 font-semibold text-[#87350f]"><Phone size={20}/><span>Call (646) 580-1030</span></a><a href="mailto:info@transcendingpsychiatry.sprucecare.com" className="flex items-start gap-3 rounded-xl border border-[#ecd9cb] p-4"><Mail className="shrink-0" size={20}/><span className="min-w-0 break-all text-sm"><strong>Email our office</strong><br/>info@transcendingpsychiatry.sprucecare.com</span></a><p className="text-xs text-[#68594f]">Fax: (732) 605-5890. Please use the patient portal for sensitive information. For emergencies call 911.</p></div>}
        {panel==="login" && <div className="space-y-3">
          <p className="text-xs text-[#68594f]">Patient portal provided by IntakeQ. Your login information is entered directly on their site.</p>
          <iframe src={portal} title="IntakeQ secure patient portal" referrerPolicy="no-referrer" className="h-[58dvh] min-h-[240px] w-full rounded-xl border border-[#ecd9cb] bg-white"/>
          <div className="rounded-xl bg-[#fff0e4] p-3 text-xs text-[#68594f]"><p>If the portal does not load or sign-in is blocked, open the official portal in a separate browser window.</p><a href={portal} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 font-bold text-[#87350f]">Open patient portal separately <ExternalLink size={15}/></a></div>
          <button type="button" onClick={()=>setPanel(null)} className="w-full rounded-xl border border-[#ecd9cb] p-3 text-sm font-bold text-[#87350f]">Return to app</button>
        </div>}
        {panel==="services" && <div className="space-y-3">
          {selectedService===null ? <><p className="text-sm text-[#68594f]">Explore our psychiatric care options without leaving the app.</p>{services.map((service,index)=><button type="button" key={service.href} onClick={()=>setSelectedService(index)} className="flex min-h-16 w-full items-center justify-between gap-3 rounded-xl border border-[#ecd9cb] p-4 text-left font-semibold">{service.label}<ChevronRight size={18} className="shrink-0 text-[#a64516]"/></button>)}</> : <><button type="button" onClick={()=>setSelectedService(null)} className="rounded-lg bg-[#fff0e4] px-3 py-2 text-sm font-semibold text-[#87350f]">← All services</button><div className="rounded-2xl border border-[#ecd9cb] bg-[#faf6f2] p-5"><h3 className="text-xl font-bold">{services[selectedService].label}</h3><p className="mt-3 text-sm leading-relaxed text-[#68594f]">{services[selectedService].description}</p></div><button type="button" onClick={()=>setPanel("contact")} className="w-full rounded-xl border border-[#ecd9cb] p-3 font-semibold text-[#87350f]">Contact our office</button></>}
          <button type="button" onClick={bookFromMenu} className="w-full rounded-xl bg-[#a64516] p-3 font-bold text-white">Request appointment</button><button type="button" onClick={()=>setPanel(null)} className="w-full rounded-xl border border-[#ecd9cb] p-3 font-semibold text-[#87350f]">Return to app</button>
        </div>}
      </dialog>
    </div>
  );
}
