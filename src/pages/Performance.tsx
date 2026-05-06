import { SectionHeader, Button, DataBlock, FadeIn } from "../components/UI";
import { AutopsyCard } from "../components/Cards";

const performanceTiers = [
  {
    title: "THE FILE",
    eyebrow: "01 · BASELINE + AUDIT",
    desc: "A full baseline and calibration audit. We tell you what your car is, what it's been through, and what we'd do if we were building it.",
    timeline: "One hour. Same day.",
    output: "A signed, versioned PDF File you own outright."
  },
  {
    title: "CALIBRATION",
    eyebrow: "02 · SOFTWARE-ONLY BUILD",
    desc: "An ECU calibration on stock or modified hardware. Pre and post dyno. Verified before the car leaves.",
    timeline: "One to three days.",
    output: "A tuned car, a verified file."
  },
  {
    title: "FULL BUILD",
    eyebrow: "03 · HARDWARE + CALIBRATION",
    desc: "A specified build. Hardware install, calibration, and full verification. Multi-week timeline.",
    timeline: "2–8 weeks.",
    output: "A built car, a published Autopsy."
  }
];

export default function Performance() {
  return (
    <div className="pt-20">
      <section className="relative py-40 px-5 border-b border-border-hairline blueprint-grid">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn>
            <SectionHeader 
              eyebrow="DRIVERMADE · PERFORMANCE"
              title="PERFORMANCE."
              subline="Calibration, builds, and the file that proves it. No horsepower-as-trophy. Measured outcomes."
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="flex flex-col sm:flex-row gap-4">
               <Button onClick={() => window.location.href='/repair/diagnostic-intake'}>SPECIFY A BUILD</Button>
               <Button variant="secondary" onClick={() => window.location.href='/autopsies'}>BROWSE AUTOPSIES</Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-40 px-5 blueprint-grid">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn>
            <SectionHeader 
              eyebrow="SERVICE TIERS"
              title="THREE WAYS IN. ONE METHOD."
            />
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {performanceTiers.map((tier, i) => (
              <FadeIn key={tier.title} delay={0.1 * i} className="h-full">
                <div className="border border-border-hairline p-8 flex flex-col h-full bg-bg-elevated hover:bg-bg-primary hover:border-accent transition-all duration-300 relative group overflow-hidden shadow-lg">
                  <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-300 pointer-events-none" />
                  <span className="font-mono text-[13px] text-accent mb-4 uppercase tracking-[0.2em] relative z-10">{tier.eyebrow}</span>
                  <h3 className="font-display text-[40px] text-text-primary mb-6 uppercase relative z-10 leading-none">{tier.title}</h3>
                  <p className="text-text-muted mb-12 flex-grow relative z-10 text-[16px] xl:text-[18px]">{tier.desc}</p>
                  <div className="space-y-4 pt-6 border-t border-border-hairline relative z-10">
                     <div className="flex flex-col gap-1 text-[13px] font-mono uppercase tracking-widest">
                        <span className="text-text-muted/60">Timeline</span>
                        <span className="text-accent">{tier.timeline}</span>
                     </div>
                     <div className="flex flex-col gap-1 text-[13px] font-mono uppercase tracking-widest">
                        <span className="text-text-muted/60">Output</span>
                        <span className="text-text-primary">{tier.output}</span>
                     </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.4}>
            <p className="mt-8 text-text-muted/60 text-[13px] font-mono tracking-widest uppercase">All performance work is priced through consultation.</p>
          </FadeIn>
        </div>
      </section>

      <section className="py-40 px-5 bg-bg-elevated border-t border-border-hairline text-center relative overflow-hidden blueprint-grid">
         {/* Atmospheric lighting */}
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(123,66,246,0.1)_0%,transparent_50%)] opactity-50 pointer-events-none mix-blend-multiply" />
         
         <div className="relative z-10 max-w-[800px] mx-auto space-y-12">
           <FadeIn>
             <SectionHeader align="center" eyebrow="READY TO START?" title="SPECIFY YOUR BUILD." />
           </FadeIn>
           <FadeIn delay={0.1}>
             <Button className="mx-auto" onClick={() => window.location.href='/repair/diagnostic-intake'}>GET A COSTED PROPOSAL</Button>
           </FadeIn>
         </div>
      </section>
    </div>
  );
}
