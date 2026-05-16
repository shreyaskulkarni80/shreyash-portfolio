"use client";

import { Mail, Phone, Github } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-primary font-mono text-sm mb-4">04. What&apos;s Next?</p>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Get In Touch
        </h2>
        <p className="text-muted-foreground text-lg mb-12 leading-relaxed">
          I&apos;m currently looking for full-time opportunities as a Full Stack
          Developer. Whether you have a question or just want to say hi, my
          inbox is always open!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="mailto:kulkarnishreyash87@gmail.com"
            className="flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors font-mono"
          >
            <Mail className="w-5 h-5" />
            Say Hello
          </a>
          <a
            href="tel:+918799817520"
            className="flex items-center justify-center gap-2 px-8 py-4 border border-primary text-primary rounded-md hover:bg-primary/10 transition-colors font-mono"
          >
            <Phone className="w-5 h-5" />
            +91 8799817520
          </a>
        </div>

        <div className="flex justify-center gap-8">
          <a
            href="https://github.com/shreyas"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="GitHub Profile"
          >
            <Github className="w-6 h-6" />
          </a>
          <a
            href="mailto:kulkarnishreyash87@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Email"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
}
