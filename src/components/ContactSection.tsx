"use client";

import React from "react";
import { profileData } from "@/data/profile";
import { Mail, Phone, MapPin, Send, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

export function ContactSection() {
  const { email, github, linkedin } = profileData.socials;

  return (
    <section id="contact" className="relative pt-16 pb-28 overflow-hidden">
      {/* Decorative Wavy Vector graphic in bottom-left */}
      <div className="absolute bottom-0 left-0 w-full sm:w-[60%] pointer-events-none opacity-40 dark:opacity-20 -z-10">
        <svg
          viewBox="0 0 700 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path
            d="M 0 160 C 150 140 250 240 450 170 C 580 125 650 190 750 210 L 750 240 L 0 240 Z"
            fill="url(#waveGrad1)"
          />
          <path
            d="M 0 180 C 120 170 280 230 420 190 C 560 150 630 210 750 230 L 750 240 L 0 240 Z"
            fill="url(#waveGrad2)"
          />
          <defs>
            <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#bae6fd" />
              <stop offset="60%" stopColor="#99f6e4" />
              <stop offset="100%" stopColor="#e0f2fe" />
            </linearGradient>
            <linearGradient id="waveGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#2dd4bf" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Heading and direct contact CTAs */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-100 dark:border-sky-800/80">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
              <span className="text-[11px] font-bold tracking-widest text-sky-700 dark:text-sky-300 uppercase">
                LET&apos;S CONNECT
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Get In Touch
            </h2>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
              I&apos;m open to new opportunities, collaborations, and interesting data projects.
              Reach out directly — I&apos;d love to hear what you&apos;re working on.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={email.url}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-slate-900 hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500 shadow-sm transition-all duration-200 active:scale-95"
              >
                <Mail className="w-4 h-4" />
                <span>Email Me</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={profileData.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600 shadow-xs transition-all duration-200 active:scale-95"
              >
                <Send className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>Message on Telegram</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Direct contact details */}
          <div className="lg:col-span-5 space-y-3.5 border-t lg:border-t-0 lg:border-l border-slate-200/80 dark:border-slate-800/80 pt-8 lg:pt-0 lg:pl-10">
            {/* Email */}
            <a
              href={email.url}
              className="group flex items-center gap-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
            >
              <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                <Mail className="w-4 h-4" />
              </div>
              <span className="font-medium truncate">{email.address}</span>
            </a>

            {/* Phone */}
            <a
              href={`tel:${profileData.phone}`}
              className="group flex items-center gap-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
            >
              <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                <Phone className="w-4 h-4" />
              </div>
              <span className="font-medium">{profileData.phoneDisplay}</span>
            </a>

            {/* Telegram */}
            <a
              href={profileData.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
            >
              <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                <Send className="w-4 h-4" />
              </div>
              <span className="font-medium truncate">{profileData.telegram}</span>
            </a>

            {/* Location */}
            <div className="flex items-center gap-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                <MapPin className="w-4 h-4" />
              </div>
              <span className="font-medium">{profileData.location}</span>
            </div>

            {/* LinkedIn */}
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
            >
              <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                <LinkedinIcon className="w-4 h-4" />
              </div>
              <span className="font-medium truncate">{linkedin.url.replace("https://", "")}</span>
            </a>

            {/* GitHub */}
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
            >
              <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                <GithubIcon className="w-4 h-4" />
              </div>
              <span className="font-medium truncate">{github.url.replace("https://", "")}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
