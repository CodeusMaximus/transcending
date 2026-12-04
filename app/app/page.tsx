"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { LogIn, CalendarDays, Phone, HeartPulse, BookOpen, Globe, Home, ShieldCheck, Mail } from "lucide-react";
import { AnimatedLogo } from "../components/Navbar";
import { useBooking } from "../components/BookingProvider";
const portal = "https://transcendingpsych.intakeq.com/portal";
type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
export default function PatientApp() {
 const {openBooking} = useBooking();
 const [install, setInstall] = useState<InstallEvent | null>(null);
 const [installed, setInstalled] = useState(false);
 const [help, setHelp] = useState<"ios" | "android" | null>(null);
 useEffect(() => {
  const media = window.matchMedia("(display-mode: standalone)");
  const sync = () => setInstalled(media.matches || Boolean((navigator as Navigator & {standalone?: boolean}).standalone));
  const capture = (event: Event) => { event.preventDefault(); setInstall(event as InstallEvent); };
  const done = () => { setInstalled(true); setInstall(null); setHelp(null); };
  sync();
  const platform = new URLSearchParams(window.location.search).get("install");
  if (platform === "ios" || platform === "android") setHelp(platform);
  media.addEventListener("change", sync);
  window.addEventListener("beforeinstallprompt", capture);
  window.addEventListener("appinstalled", done);
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/app/sw.js", {scope:"/app"}).catch(console.error);
  return () => { media.removeEventListener("change", sync); window.removeEventListener("beforeinstallprompt", capture); window.removeEventListener("appinstalled", done); };
 }, []);
 async function installApp() {
  if (!install) { setHelp(v=>v==="android"?null:"android"); return; }
  try { await install.prompt(); const choice = await install.userChoice; if(choice.outcome === "accepted") setInstalled(true); } catch { setHelp("android"); } finally { setInstall(null); }
 }
 const tiles = [
  {label:"Contact us", sub:"Call our office", href:"tel:+16465801030", Icon:Phone},
  {label:"Our services", sub:"Explore your care", href:"/#services", Icon:HeartPulse},
  {label:"Patient resources", sub:"Articles & insights", href:"/blog", Icon:BookOpen},
  {label:"Visit website", sub:"Learn about us", href:"/", Icon:Globe},
 ];
 const nav = [{label:"Home",href:"/app",Icon:Home},{label:"Care",href:"/#services",Icon:HeartPulse},{label:"Contact",href:"tel:+16465801030",Icon:Phone},{label:"Login",href:portal,Icon:LogIn}];
 return <div className="min-h-dvh bg-[#fff7f0] text-[#252525]" style={{paddingTop:"env(safe-area-inset-top)",paddingBottom:"calc(96px + env(safe-area-inset-bottom))"}}>
  <div className="mx-auto max-w-xl px-5 pt-8 sm:px-8 sm:pt-12">
   <header className="flex flex-col items-center gap-3"><AnimatedLogo/><p className="text-sm text-[#68594f]">Your mental wellness journey</p></header>
   <section className="mt-8 rounded-[30px] border border-[#f1dfd2] bg-white p-6 shadow-[0_18px_55px_rgba(87,50,31,0.09)] sm:p-9">
    <p className="text-xs font-bold uppercase tracking-[.2em] text-[#9d4719]">Your patient app</p>
    <h1 className="mt-3 text-4xl font-semibold tracking-tight">Welcome back.</h1>
    <p className="mt-3 text-base leading-relaxed text-[#68594f]">Access your care, wherever you are.</p>
    <a href={portal} className="mt-7 flex min-h-16 items-center justify-center gap-3 rounded-2xl bg-[#a64516] px-5 text-lg font-bold text-white shadow-lg shadow-orange-900/15 hover:bg-[#87350f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a64516]"><LogIn size={22}/> Patient Login</a>
    <button type="button" onClick={openBooking} className="mt-3 flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#a64516] px-4 font-semibold text-[#943b14] hover:bg-orange-50"><CalendarDays size={20}/> Request Appointment</button>
    <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-[#68594f]"><ShieldCheck size={16}/> Patient login is handled by IntakeQ.</p>
   </section>
   <section aria-label="Quick access" className="mt-5 grid grid-cols-2 gap-3">{tiles.map(({label,sub,href,Icon})=><a key={label} href={href} className="flex min-h-28 flex-col gap-2 rounded-2xl border border-[#efdfd4] bg-white p-4 hover:border-[#f36f2a]"><Icon size={23} className="text-[#a64516]"/><span className="text-sm font-bold">{label}</span><span className="text-xs text-[#68594f]">{sub}</span></a>)}</section>
   {!installed && <section className="mt-5 rounded-2xl border border-[#efdfd4] bg-white p-5" aria-label="Install patient app">
    <h2 className="text-center text-lg font-bold">Download Our Patient App</h2>
    <p className="mt-1 text-center text-xs text-[#68594f]">Access your care from your home screen.</p>
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
     <button type="button" onClick={()=>setHelp(v=>v==="ios"?null:"ios")} aria-expanded={help==="ios"} className="flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#252525] px-4 py-3 text-white"><svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor" aria-hidden="true"><path d="M17.1 12.1c0-2 1.6-3 1.7-3.1-1-1.5-2.7-1.7-3.3-1.8-1.4-.1-2.7.8-3.4.8-.7 0-1.8-.8-3-.8-1.5 0-2.9.9-3.7 2.2-1.6 2.8-.4 6.9 1.2 9.2.8 1.1 1.6 2.3 2.8 2.2 1.1 0 1.5-.7 3-.7s1.8.7 3 .7 2-1.1 2.7-2.2c.9-1.3 1.3-2.5 1.3-2.6-.1 0-2.3-.9-2.3-3.9zM14.6 5.8c.6-.8 1-1.8.9-2.8-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.7 1 .1 2.1-.5 2.8-1.3z"/></svg><span className="text-left"><span className="block text-xs">Install on</span><span className="block font-bold">iPhone / iOS</span></span></button>
     <button type="button" onClick={installApp} aria-expanded={help==="android"} className="flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#176b46] px-4 py-3 text-white"><svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor" aria-hidden="true"><path d="M7.1 8.5 5.5 5.8l.9-.5 1.7 2.8a9 9 0 0 1 7.8 0l1.7-2.8.9.5-1.6 2.7A8.8 8.8 0 0 1 21 16H3a8.8 8.8 0 0 1 4.1-7.5z"/><circle cx="8" cy="12" r="1" fill="#176b46"/><circle cx="16" cy="12" r="1" fill="#176b46"/></svg><span className="text-left"><span className="block text-xs">Install on</span><span className="block font-bold">Android</span></span></button>
    </div>
    {help && <div role="status" className="mt-4 rounded-xl bg-[#fff7f0] p-4 text-sm leading-relaxed text-[#68594f]"><p className="font-bold text-[#252525]">{help==="ios"?"Install on iPhone or iPad":"Install on Android"}</p><ol className="mt-2 list-decimal space-y-1 pl-5">{(help==="ios"?["Open this page in Safari.","Tap Share (or the browser menu, then Share).","Choose Add to Home Screen.","Enable Open as Web App if shown, then tap Add."]:["Open this page in Chrome.","Tap the three-dot menu.","Choose Install app or Add to Home screen, then confirm."]).map(step=><li key={step}>{step}</li>)}</ol></div>}
    <p className="mt-3 text-center text-xs text-[#68594f]">Free to install. No app store required.</p>
   </section>}
   <footer className="mt-6 space-y-3 text-center text-xs text-[#68594f]"><a href="mailto:info@transcendingpsychiatry.sprucecare.com" className="inline-flex items-center gap-1 underline"><Mail size={14}/> Email our office</a><p>For emergencies, call 911. This app is not monitored for urgent messages.</p><p><Link href="/privacy" className="underline">Privacy</Link> · <Link href="/notice-of-privacy-practices" className="underline">Notice of Privacy Practices</Link></p></footer>
  </div>
  <nav aria-label="Patient app navigation" className="fixed inset-x-0 bottom-0 z-40 border-t border-[#efdfd4] bg-white shadow-lg" style={{paddingBottom:"env(safe-area-inset-bottom)"}}><div className="mx-auto grid max-w-xl grid-cols-4">{nav.map(({label,href,Icon})=><a key={label} href={href} aria-current={label==="Home"?"page":undefined} className="flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-semibold text-[#87350f] hover:bg-orange-50"><Icon size={22}/>{label}</a>)}</div></nav>
 </div>;
}
