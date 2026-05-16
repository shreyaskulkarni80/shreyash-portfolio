"use client";

import { Github, Mail, Phone } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-6xl w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start gap-12 lg:gap-16">
          {/* Text Content */}
          <div className="flex-1">
            <p className="text-primary font-mono text-sm mb-4 tracking-wider">
              Hi, my name is
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 text-balance">
              Shreyas Kulkarni.
            </h1>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-muted-foreground mb-6 text-balance">
              I build things for the web.
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-8 leading-relaxed">
              Results-driven Full Stack Developer with solid hands-on experience
              building scalable, responsive web applications using the{" "}
              <span className="text-primary">MERN stack</span>. Skilled in RESTful
              API design, MongoDB query optimisation, and delivering clean,
              performant, user-centric solutions.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <a
                href="mailto:kulkarnishreyash87@gmail.com"
                className="flex items-center gap-2 px-6 py-3 border border-primary text-primary rounded-md hover:bg-primary/10 transition-colors font-mono text-sm"
              >
                <Mail className="w-4 h-4" />
                Get In Touch
              </a>
              <a
                href="https://github.com/shreyas"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 border border-border text-muted-foreground rounded-md hover:border-primary hover:text-primary transition-colors font-mono text-sm"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </div>

            <div className="flex flex-wrap gap-6 text-muted-foreground text-sm font-mono">
              <a
                href="tel:+918799817520"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                +91 8799817520
              </a>
              <a
                href="mailto:kulkarnishreyash87@gmail.com"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
                kulkarnishreyash87@gmail.com
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex-shrink-0">
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 border-2 border-primary rounded-lg translate-x-4 translate-y-4" />
              <div className="relative w-full h-full rounded-lg overflow-hidden bg-card border-2 border-border hover:border-primary transition-colors">
                <Image
                  src="/images/profile.jpeg"
                  alt="Shreyas Kulkarni - Full Stack Developer"
                  fill
                  className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-300"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
