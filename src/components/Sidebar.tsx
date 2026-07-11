/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { CheckCircle2, ChevronRight, Sparkles } from "lucide-react";

interface Step {
  id: number;
  title: string;
  subtitle: string;
}

interface SidebarProps {
  currentStep: number;
  onStepClick: (stepId: number) => void;
  completedSteps: number[];
}

export default function Sidebar({ currentStep, onStepClick, completedSteps }: SidebarProps) {
  const steps: Step[] = [
    { id: 1, title: "OBSZARY PRACY", subtitle: "Wskaż strefy masażu i dodaj uwagi." },
    { id: 2, title: "PREFERENCJE", subtitle: "Nacisk, zapach i komfort seansu." },
    { id: 3, title: "PODSUMOWANIE", subtitle: "Zablokuj i przekaż tablet." },
  ];

  return (
    <aside id="app-sidebar" className="w-full lg:w-80 shrink-0 bg-brand-cream border-r border-brand-sand/60 p-6 flex flex-col justify-between h-auto lg:h-screen lg:sticky lg:top-0">
      <div>
        {/* Steps List */}
        <div className="flex flex-row lg:flex-col gap-4 lg:gap-8 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-none snap-x">
          {steps.map((step) => {
            const isActive = currentStep === step.id;
            const isCompleted = completedSteps.includes(step.id);

            return (
              <button
                key={step.id}
                id={`sidebar-step-${step.id}`}
                onClick={() => onStepClick(step.id)}
                className="flex items-start gap-4 text-left shrink-0 snap-center focus:outline-none group min-w-[200px] lg:min-w-0"
              >
                {/* Step Indicator */}
                <div className="relative flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 border-2 z-10 ${
                      isActive
                        ? "bg-brand-charcoal text-white border-brand-charcoal scale-115 shadow-md shadow-brand-charcoal/20"
                        : isCompleted
                        ? "bg-brand-clay text-white border-brand-clay"
                        : "bg-white text-brand-charcoal/40 border-brand-sand/60 group-hover:border-brand-charcoal/30"
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : step.id}
                  </div>
                  {/* Connector line for desktop */}
                  {step.id < steps.length && (
                    <div
                      className={`hidden lg:block absolute top-8 bottom-[-32px] w-[2px] transition-colors duration-300 ${
                        isCompleted ? "bg-brand-clay" : "bg-brand-sand/40"
                      }`}
                    />
                  )}
                </div>

                {/* Step Text */}
                <div className="flex flex-col justify-center">
                  <span
                    className={`text-[11px] font-medium tracking-widest font-sans transition-colors duration-300 uppercase ${
                      isActive
                        ? "text-brand-charcoal font-semibold"
                        : isCompleted
                        ? "text-brand-clay font-medium"
                        : "text-brand-charcoal/50 group-hover:text-brand-charcoal/80"
                    }`}
                  >
                    {step.title}
                  </span>
                  <span
                    className={`hidden lg:block text-[10px] leading-snug mt-1 max-w-[190px] transition-colors duration-300 ${
                      isActive ? "text-brand-charcoal/70" : "text-brand-charcoal/40"
                    }`}
                  >
                    {step.subtitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Branding */}
      <div className="hidden lg:flex items-center gap-3 border-t border-brand-sand/40 pt-6 mt-6">
        <div className="w-6 h-6 rounded-full bg-brand-clay/5 flex items-center justify-center text-brand-clay/60">
          <Sparkles className="w-3.5 h-3.5" />
        </div>
        <span className="text-[9px] uppercase tracking-widest font-semibold text-brand-charcoal/40">
          Każdy dotyk dopasowujemy do Państwa potrzeb.
        </span>
      </div>
    </aside>
  );
}
