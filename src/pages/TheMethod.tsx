import { SectionHeader, Button, FadeIn, Oscilloscope } from "../components/UI";
import { ArrowRight } from "lucide-react";

const Step = ({ num, labelLeft, labelRight, anchor, children, blocks }: any) => (
  <section id={`step-${num}`} className="py-24 md:py-40 border-b border-border-hairline last:border-0 relative blueprint-grid">
    <div className="max-w-[1280px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-12 gap-12">
      <div className="lg:col-span-4 lg:sticky lg:top-40 h-fit">
        <FadeIn>
          <div className="font-mono text-[120px] md:text-[200px] leading-none text-text-primary/5 font-bold absolute -top-16 -left-8 z-0 select-none">
            {num}
          </div>
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-4">
               <div className="w-1 h-12 bg-accent shadow-[0_0_10px_rgba(123,66,246,0.3)]" />
               <h3 className="font-display text-[40px] md:text-[56px] text-text-primary leading-[0.9] uppercase">
                 {labelLeft} <br />
                 <span className="text-text-muted opacity-40">/</span> {labelRight}
               </h3>
            </div>
            <p className="font-mono text-[13px] tracking-[0.2em] uppercase text-accent">{anchor}</p>
          </div>
        </FadeIn>
      </div>

      <div className="lg:col-span-8 space-y-12 relative z-10 pt-10 lg:pt-0">
        <FadeIn delay={0.1}>
          <div className="prose prose-invert prose-barlow max-w-none text-text-muted text-[18px] md:text-[24px] leading-relaxed space-y-8">
            {children}
          </div>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
            {blocks}
          </div>
        </FadeIn>
      </div>
    </div>
  </section>
);

export default function TheMethod() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[85vh] flex items-center px-5 overflow-hidden border-b border-border-hairline blueprint-grid">
        <div className="absolute inset-0 z-0 bg-bg-elevated">
          {/* Subtle Dynamic Scanlines */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(37,99,235,0.08)_0%,transparent_60%)] pointer-events-none mix-blend-multiply" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(5,150,105,0.05)_0%,transparent_60%)] pointer-events-none mix-blend-multiply" />
          <div className="absolute bottom-1/4 left-0 right-0 h-48 opacity-20 z-10 pointer-events-none scale-150 transform">
            <Oscilloscope />
          </div>
        </div>

        {/* Structural Elements */}
        <div className="absolute top-0 right-1/4 w-[1px] h-32 bg-border-hairline" />
        <div className="absolute bottom-0 left-1/4 w-[1px] h-32 bg-border-hairline" />
        
        <div className="relative z-10 max-w-[1280px] mx-auto w-full">
           <FadeIn>
             <div className="relative inline-flex flex-col">
               <span className="font-mono text-[13px] tracking-[0.3em] uppercase text-accent mb-6 border-l border-accent pl-4">DRIVERMADE · THE METHOD</span>
               <h1 className="font-display text-[60px] md:text-[100px] leading-[0.85] text-text-primary tracking-tight mb-8">
                 THE <span className="text-transparent text-stroke-primary mix-blend-multiply">ZERO COMPROMISE</span> METHOD.
               </h1>
               <p className="font-body text-[20px] md:text-[24px] text-text-muted max-w-3xl leading-relaxed">
                 Four principles. Two voicings. One framework. Every job we take on — repair or performance — goes through these four steps. In order. Without exceptions.
               </p>
             </div>
           </FadeIn>
           
           <FadeIn delay={0.2}>
             <div className="flex flex-wrap gap-x-8 gap-y-6 mt-16 font-mono text-[13px] text-text-muted border-t border-border-hairline pt-10 uppercase tracking-[0.2em]">
                <a href="#step-01" className="hover:text-accent hover:tracking-[0.25em] transition-all flex items-center gap-2 group"><ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" /> 01 DIAGNOSE / BASELINE</a>
                <span className="opacity-20 hidden md:inline">/</span>
                <a href="#step-02" className="hover:text-accent hover:tracking-[0.25em] transition-all flex items-center gap-2 group"><ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" /> 02 DOCUMENT / SPECIFY</a>
                <span className="opacity-20 hidden md:inline">/</span>
                <a href="#step-03" className="hover:text-accent hover:tracking-[0.25em] transition-all flex items-center gap-2 group"><ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" /> 03 INTERVENE / BUILD</a>
                <span className="opacity-20 hidden md:inline">/</span>
                <a href="#step-04" className="hover:text-verify hover:text-text-primary hover:tracking-[0.25em] transition-all flex items-center gap-2 group text-verify font-bold"><ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" /> 04 VERIFY</a>
             </div>
           </FadeIn>
        </div>
      </section>

      {/* Explainer */}
      <section className="py-40 px-5 border-b border-border-hairline blueprint-grid">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
           <FadeIn>
             <SectionHeader 
               eyebrow="ONE FRAMEWORK · TWO VOICINGS"
               title="FOUR PRINCIPLES. TWO WAYS TO TALK ABOUT THEM."
               subline="The Method has four underlying principles. They don't change between repair and performance work — but the language we use to describe them does."
             />
           </FadeIn>
           
           <FadeIn delay={0.2} className="relative">
             <div className="absolute inset-0 bg-accent/5 blur-3xl" />
             <div className="bg-bg-primary border border-border-hairline p-12 relative z-10 shadow-2xl">
                <div className="grid grid-cols-2 gap-4 text-center">
                   <div className="space-y-6 border-r border-border-hairline pr-8 flex flex-col items-center">
                     <h4 className="font-display text-accent text-[24px] uppercase tracking-widest">REPAIR</h4>
                     <div className="w-8 h-px bg-accent/30" />
                     <div className="font-mono text-[13px] text-text-muted space-y-4 tracking-[0.2em] uppercase">
                       <p className="hover:text-text-primary transition-colors cursor-default">01 DIAGNOSE</p>
                       <p className="hover:text-text-primary transition-colors cursor-default">02 DOCUMENT</p>
                       <p className="hover:text-text-primary transition-colors cursor-default">03 INTERVENE</p>
                       <p className="hover:text-text-primary transition-colors cursor-default">04 VERIFY</p>
                     </div>
                   </div>
                   <div className="space-y-6 pl-8 flex flex-col items-center">
                     <h4 className="font-display text-verify text-[24px] uppercase tracking-widest">PERFORMANCE</h4>
                     <div className="w-8 h-px bg-verify/30" />
                     <div className="font-mono text-[13px] text-text-muted space-y-4 tracking-[0.2em] uppercase">
                       <p className="hover:text-text-primary transition-colors cursor-default">01 BASELINE</p>
                       <p className="hover:text-text-primary transition-colors cursor-default">02 SPECIFY</p>
                       <p className="hover:text-text-primary transition-colors cursor-default">03 BUILD</p>
                       <p className="hover:text-text-primary transition-colors cursor-default">04 VERIFY</p>
                     </div>
                   </div>
                </div>
             </div>
           </FadeIn>
        </div>
      </section>

      {/* Steps Content */}
      <Step 
        num="01" labelLeft="DIAGNOSE" labelRight="BASELINE" anchor="Measure before you change."
        blocks={
          <>
            <div className="bg-bg-elevated border border-border-hairline p-8 group hover:border-accent transition-colors relative overflow-hidden">
               <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform" />
               <h5 className="font-mono text-[13px] text-accent mb-6 tracking-[0.2em]">REPAIR DATA</h5>
               <div className="bg-signal/10 border border-signal/30 p-6 font-mono text-[14px] text-signal tracking-widest">P0131 · LOW VOLTAGE</div>
            </div>
            <div className="bg-bg-elevated border border-border-hairline p-8 group hover:border-verify transition-colors relative overflow-hidden">
               <div className="absolute left-0 top-0 bottom-0 w-1 bg-verify transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform" />
               <h5 className="font-mono text-[13px] text-verify mb-6 tracking-[0.2em]">PERFORMANCE DATA</h5>
               <div className="h-14 bg-verify/10 border border-verify/30 w-full flex items-center px-6">
                 <div className="w-1/2 h-[2px] bg-verify" />
               </div>
               <div className="mt-4 font-mono text-[11px] text-text-muted uppercase tracking-[0.2em]">Stock Baseline Trace</div>
            </div>
          </>
        }
      >
        <p>Most workshops in this region work backwards. The car comes in, the customer reports a symptom or names a build, and the shop starts swapping parts until something happens.</p>
        <p>We don't work that way. We measure first.</p>
      </Step>

      <Step 
        num="02" labelLeft="DOCUMENT" labelRight="SPECIFY" anchor="If it's not in the file, it didn't happen."
        blocks={<div className="col-span-2 bg-text-primary text-bg-primary p-8 font-mono text-[14px] uppercase tracking-widest flex items-center justify-between"><span className="opacity-50">File Ref:</span> <span className="font-bold">DM-0431 / VERSION 1.0</span></div>}
      >
        <p>Measurement without documentation is a verbal estimate. We don't run a verbal-estimate business. The DriverMade File is the deliverable.</p>
        <p>We take everything we learned in the Diagnostic/Baseline step and put it in a versioned, static document. This isn't a bill. This is a technical spec. You receive it, you read it, and you own it.</p>
      </Step>

      <Step 
        num="03" labelLeft="INTERVENE" labelRight="BUILD" anchor="Execute the specification."
        blocks={
          <div className="col-span-2 border border-border-hairline p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <Oscilloscope />
            </div>
            <div className="relative z-10">
               <p className="font-mono text-[13px] text-accent tracking-[0.2em] mb-4">EXECUTION PHASE</p>
               <h4 className="font-display text-[40px] text-text-primary">THE BENCH</h4>
            </div>
          </div>
        }
      >
        <p>Only once the file is signed do we touch the car again. This is where the physical work happens—replacing the failed component, or installing the specified hardware and flashing the ECU.</p>
      </Step>

      <Step 
        num="04" labelLeft="VERIFY" labelRight="VERIFY" anchor="Prove you did it."
        blocks={
          <div className="col-span-2 bg-verify text-bg-primary p-8 flex items-center gap-6">
            <div className="w-12 h-12 border-2 border-bg-primary flex items-center justify-center shrink-0">
               <div className="w-4 h-4 bg-bg-primary" />
            </div>
            <div>
              <p className="font-mono text-[13px] font-bold tracking-[0.2em] mb-1">QA PASSED</p>
              <p className="font-display text-[24px] uppercase">READY FOR DISPATCH</p>
            </div>
          </div>
        }
      >
        <p>The job isn't done when the parts are in. The job is done when we run the identical tests from Step 01 and the data proves the issue is resolved—or the performance target is met. We document the verification, close the file, and hand you the keys.</p>
      </Step>

      <section className="py-40 px-5 text-center bg-bg-elevated relative overflow-hidden blueprint-grid">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(123,66,246,0.1)_0%,transparent_50%)] pointer-events-none mix-blend-multiply" />
         <div className="relative z-10 max-w-[800px] mx-auto">
            <FadeIn>
              <SectionHeader align="center" eyebrow="EVERY JOB. EVERY TIME." title="THE PROCESS IS THE PRODUCT." />
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="flex justify-center gap-6 mt-12">
                <Button onClick={() => window.location.href='/repair/diagnostic-intake'}>BOOK A DIAGNOSTIC</Button>
              </div>
            </FadeIn>
         </div>
      </section>
    </div>
  );
}
