import { SectionHeader, Button } from "../components/UI";
import { Link } from "react-router-dom";

const categories = [
  {
    title: "DIAGNOSTIC SOFTWARE",
    items: [
      { name: "ISTA", desc: "BMW factory diagnostic platform" },
      { name: "XENTRY", desc: "Mercedes-Benz factory diagnostic platform" },
      { name: "ODIS", desc: "VW Group factory diagnostic platform" },
      { name: "PIWIS", desc: "Porsche factory diagnostic platform" }
    ]
  },
  {
    title: "OSCILLOSCOPES",
    items: [
      { name: "Pico Scope", desc: "4-channel automotive oscilloscope" }
    ]
  },
  {
    title: "DYNO / ALIGNMENT",
    items: [
      { name: "Maha MSR500", desc: "Climate cell dyno cell" },
      { name: "Hunter Hawkeye Elite", desc: "Strategic alignment rig" }
    ]
  }
];

export default function DiagnosticStack() {
  return (
    <div className="pt-20">
      <section className="relative py-32 px-5 border-b border-border-hairline theme-inverse">
        <div className="max-w-[1280px] mx-auto">
          <SectionHeader 
            eyebrow="DRIVERMADE · DIAGNOSTIC STACK"
            title="THE INSTRUMENTS BEHIND EVERY FILE."
            subline="ISTA. XENTRY. ODIS. PIWIS. Pico Scope. Bosch FSA. Maha. Hunter. The instruments behind every file. Named, by model."
          />
        </div>
      </section>

      <section className="py-24 px-5">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {categories.map(cat => (
            <div key={cat.title} className="space-y-8">
              <h3 className="font-display text-2xl text-accent border-b border-border-hairline pb-4 tracking-widest">{cat.title}</h3>
              <div className="space-y-6">
                {cat.items.map(item => (
                  <div key={item.name} className="flex justify-between items-start gap-4">
                    <span className="font-mono text-text-primary uppercase text-base">{item.name}</span>
                    <span className="font-mono text-text-muted text-xs text-right opacity-60">· {item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 px-5 border-t border-border-hairline text-center bg-bg-elevated">
         <p className="font-mono text-xs text-text-muted mb-12 italic">If a tool isn't on this list and your job needs it, we'll tell you before we quote. We don't pretend to have what we don't.</p>
         <Button onClick={() => window.location.href='/repair/diagnostic-intake'}>BOOK A DIAGNOSTIC</Button>
      </section>
    </div>
  );
}
