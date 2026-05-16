"use client";

import { GraduationCap, Award } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="flex items-center gap-4 text-2xl md:text-3xl font-bold text-foreground mb-12">
          <span className="text-primary font-mono text-xl">03.</span>
          Education
          <span className="h-px bg-border flex-1 max-w-xs" />
        </h2>

        <div className="space-y-8">
          <div className="flex gap-6 p-6 bg-card rounded-lg">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-1">
                Bachelor of Computer Applications (BCA)
              </h3>
              <p className="text-muted-foreground mb-2">
                Dr. Babasaheb Ambedkar College, Peth Vadgaon — Shivaji
                University, Kolhapur
              </p>
              <p className="text-primary font-mono text-sm">May 2025</p>
            </div>
          </div>

          <div className="flex gap-6 p-6 bg-card rounded-lg">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-1">
                Full Stack JavaScript — MERN Stack
              </h3>
              <p className="text-muted-foreground mb-2">
                Disha Academy, Rajarampuri, Kolhapur
              </p>
              <p className="text-primary font-mono text-sm">Certification</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
