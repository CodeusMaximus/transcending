"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { LogIn, CalendarDays, Phone, HeartPulse, BookOpen, Globe, Home, Download, ShieldCheck, Mail } from "lucide-react";
import { AnimatedLogo } from "../components/Navbar";
import { useBooking } from "../components/BookingProvider";
const portal = "https://transcendingpsych.intakeq.com/portal";
type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
export default function PatientApp() {
 const {openBooking} = useBooking();
 const [install, setInstall] = useState<InstallEvent | null>(null);
 const [installed, setInstalled] = useState(false);
 const [help, setHelp] = useState(false);
 useEffect(() => {
  const media = window.matchMedia("(display-mode: standalone)");
  const sync = () => setInstalled(media.matches || Boolean((navigator as Navigator & {standalone?: boolean}).standalone));
  const capture = (event: Event) => { event.preventDefault(); setInstall(event as InstallEvent); };
  const done = () => { setInstalled(true); setInstall(null); setHelp(false); };
  sync();
  media.addEventListener("change", sync);
  window.addEventListener("beforeinstallprompt", capture);
  window.addEventListener("appinstalled", done);
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/patient-app/sw.js", {scope:"/patient-app/"}).catch(console.error);
  return () => { media.removeEventListener("change", sync); window.removeEventListener("beforeinstallprompt", capture); window.removeEventListener("appinstalled", done); };
 }, []);
 async function installApp() {
  if (!install) { setHelp(v=>!v); return; }
  try { await install.prompt(); const choice = await install.userChoice; if(choice.outcome === "accepted") setInstalled(true); } catch { setHelp(true); } finally { setInstall(null); }
 }
 const tiles = [
  {label:"Contact us", sub:"Call our office", href:"tel:+16465801030", Icon:Phone},
  {label:"Our services", sub:"Explore your care", href:"/#services", Icon:HeartPulse},
  {label:"Patient resources", sub:"Articles & insights", href:"/blog", Icon:BookOpen},
  {label:"Visit website", sub:"Learn about us", href:"/", Icon:Globe},
 ];
 const nav = [{label:"Home",href:"/patient-app",Icon:Home},{label:"Care",href:"/#services",Icon:HeartPulse},{label:"Contact",href:"tel:+16465801030",Icon:Phone},{label:"Login",href:portal,Icon:LogIn}];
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
   {!installed && <section className="mt-5 rounded-2xl border border-[#efdfd4] bg-white p-4"><button type="button" onClick={installApp} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#fff0e4] p-3 font-semibold text-[#87350f]"><Download size={20}/> Install Patient App</button>{help && <p className="mt-3 text-sm leading-relaxed text-[#68594f]">On iPhone, open this page in Safari, tap Share, then Add to Home Screen. On Android, open the Chrome menu and choose Install app or Add to Home screen if available.</p>}</section>}
   <footer className="mt-6 space-y-3 text-center text-xs text-[#68594f]"><a href="mailto:info@transcendingpsychiatry.sprucecare.com" className="inline-flex items-center gap-1 underline"><Mail size={14}/> Email our office</a><p>For emergencies, call 911. This app is not monitored for urgent messages.</p><p><Link href="/privacy" className="underline">Privacy</Link> · <Link href="/notice-of-privacy-practices" className="underline">Notice of Privacy Practices</Link></p></footer>
  </div>
  <nav aria-label="Patient app navigation" className="fixed inset-x-0 bottom-0 z-40 border-t border-[#efdfd4] bg-white shadow-lg" style={{paddingBottom:"env(safe-area-inset-bottom)"}}><div className="mx-auto grid max-w-xl grid-cols-4">{nav.map(({label,href,Icon})=><a key={label} href={href} aria-current={label==="Home"?"page":undefined} className="flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-semibold text-[#87350f] hover:bg-orange-50"><Icon size={22}/>{label}</a>)}</div></nav>
 </div>;
}
