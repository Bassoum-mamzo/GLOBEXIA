"use client";
import { useState } from "react";
import { User, Bell, Shield, Globe, Palette, CreditCard, Save, CheckCircle } from "lucide-react";

const C = { bg: "#080D18", card: "#111C2E", border: "#23324A", primary: "#3B82F6", cyan: "#06B6D4", success: "#10B981", warning: "#F59E0B", danger: "#EF4444", text: "#F8FAFC", muted: "#94A3B8" };

const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "preferences", label: "Preferences", icon: Palette },
  { id: "billing", label: "Billing", icon: CreditCard },
];

export default function SettingsPage() {
  const [tab, setTab] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [name, setName] = useState("Amadou Diallo");
  const [email, setEmail] = useState("amadou@company.com");
  const [company, setCompany] = useState("West Africa Trading Co.");
  const [country, setCountry] = useState("Senegal");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [language, setLanguage] = useState("English");
  const [currency, setCurrency] = useState("USD");

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  return (
    <div className="min-h-screen p-6" style={{ background: C.bg, color: C.text }}>
      <div className="flex items-center gap-3 mb-6">
        <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>DEMO</span>
        <h1 className="text-2xl font-bold">Settings</h1>
      </div>

      <div className="flex gap-6">
        {/* Tab Sidebar */}
        <div className="w-56 flex flex-col gap-1">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)} className="flex items-center gap-3 px-4 py-3 rounded-xl text-left" style={{ background: tab === id ? C.primary + "22" : "transparent", color: tab === id ? C.primary : C.muted, border: `1px solid ${tab === id ? C.primary + "44" : "transparent"}` }}>
              <Icon size={16} /><span className="font-medium text-sm">{label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-6 rounded-2xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          {tab === "profile" && (
            <div>
              <h2 className="text-lg font-bold mb-6">Profile Settings</h2>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold" style={{ background: C.primary + "33", color: C.primary }}>AD</div>
                <div><div className="font-semibold">{name}</div><div className="text-sm mt-1" style={{ color: C.muted }}>{email}</div></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[["Full Name", name, setName], ["Email Address", email, setEmail], ["Company", company, setCompany], ["Country", country, setCountry]].map(([label, val, setter]) => (
                  <div key={label as string}>
                    <label className="text-xs mb-1.5 block font-medium" style={{ color: C.muted }}>{label as string}</label>
                    <input value={val as string} onChange={e => (setter as (v: string) => void)(e.target.value)} className="w-full px-4 py-2.5 rounded-xl text-sm outline-none" style={{ background: C.bg, border: `1px solid ${C.border}`, color: C.text }} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "notifications" && (
            <div>
              <h2 className="text-lg font-bold mb-6">Notification Settings</h2>
              <div className="flex flex-col gap-5">
                {[
                  ["Email Alerts", "Receive alerts and updates via email", emailAlerts, setEmailAlerts],
                  ["Push Notifications", "In-app push notifications", pushAlerts, setPushAlerts],
                  ["Weekly Digest", "Weekly summary of market intelligence", weeklyDigest, setWeeklyDigest],
                ].map(([label, desc, val, setter]) => (
                  <div key={label as string} className="flex items-center justify-between py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
                    <div>
                      <div className="font-medium text-sm">{label as string}</div>
                      <div className="text-xs mt-1" style={{ color: C.muted }}>{desc as string}</div>
                    </div>
                    <button onClick={() => (setter as (v: boolean) => void)(!(val as boolean))} className="w-11 h-6 rounded-full relative transition-colors" style={{ background: (val as boolean) ? C.primary : C.border }}>
                      <div className="absolute top-0.5 w-5 h-5 rounded-full transition-all" style={{ background: "#fff", left: (val as boolean) ? "calc(100% - 22px)" : "2px" }} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "preferences" && (
            <div>
              <h2 className="text-lg font-bold mb-6">Display Preferences</h2>
              <div className="flex flex-col gap-5">
                {[
                  ["Theme", ["Dark", "Light", "System"], theme, setTheme],
                  ["Language", ["English", "French", "Arabic", "Portuguese"], language, setLanguage],
                  ["Currency", ["USD", "EUR", "GBP", "XOF", "ZAR"], currency, setCurrency],
                ].map(([label, options, val, setter]) => (
                  <div key={label as string}>
                    <label className="text-xs mb-2 block font-medium" style={{ color: C.muted }}>{label as string}</label>
                    <div className="flex gap-2 flex-wrap">
                      {(options as string[]).map(opt => (
                        <button key={opt} onClick={() => (setter as (v: string) => void)(opt)} className="px-4 py-2 rounded-lg text-sm font-medium" style={{ background: (val as string) === opt ? C.primary : C.bg, color: (val as string) === opt ? "#fff" : C.muted, border: `1px solid ${(val as string) === opt ? C.primary : C.border}` }}>{opt}</button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "security" && (
            <div>
              <h2 className="text-lg font-bold mb-6">Security Settings</h2>
              <div className="flex flex-col gap-4">
                <div className="p-4 rounded-xl" style={{ background: C.bg, border: `1px solid ${C.border}` }}>
                  <div className="font-medium mb-1">Change Password</div>
                  <div className="text-xs mb-3" style={{ color: C.muted }}>Last changed 30 days ago</div>
                  <button className="px-4 py-2 rounded-lg text-sm font-medium" style={{ background: C.primary + "22", color: C.primary }}>Update Password</button>
                </div>
                <div className="p-4 rounded-xl" style={{ background: C.bg, border: `1px solid ${C.border}` }}>
                  <div className="font-medium mb-1">Two-Factor Authentication</div>
                  <div className="text-xs mb-3" style={{ color: C.muted }}>Add an extra layer of security to your account</div>
                  <button className="px-4 py-2 rounded-lg text-sm font-medium" style={{ background: C.success + "22", color: C.success }}>Enable 2FA</button>
                </div>
                <div className="p-4 rounded-xl" style={{ background: C.bg, border: `1px solid ${C.border}` }}>
                  <div className="font-medium mb-1">Active Sessions</div>
                  <div className="text-xs" style={{ color: C.muted }}>1 active session — Chrome on macOS · Last active: now</div>
                </div>
              </div>
            </div>
          )}

          {tab === "billing" && (
            <div>
              <h2 className="text-lg font-bold mb-6">Billing & Plan</h2>
              <div className="p-5 rounded-xl mb-5" style={{ background: C.primary + "11", border: `1px solid ${C.primary}44` }}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-lg" style={{ color: C.primary }}>Enterprise Plan</div>
                    <div className="text-sm mt-1" style={{ color: C.muted }}>Unlimited access to all features & AI agents</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">$499<span className="text-sm font-normal">/mo</span></div>
                    <div className="text-xs mt-1" style={{ color: C.success }}>Active until Dec 2027</div>
                  </div>
                </div>
              </div>
              <div className="text-sm" style={{ color: C.muted }}>Next billing date: January 4, 2027 · Payment method: Visa ending in 4242</div>
            </div>
          )}

          {/* Save Button */}
          <div className="mt-8 flex justify-end">
            <button onClick={save} className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm" style={{ background: saved ? C.success : C.primary, color: "#fff" }}>
              {saved ? <><CheckCircle size={15} />Saved!</> : <><Save size={15} />Save Changes</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
