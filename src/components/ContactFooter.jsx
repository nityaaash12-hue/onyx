import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Check } from 'lucide-react';
import OnyxLogo from './OnyxLogo';

export default function ContactFooter() {
  const [domain, setDomain] = useState('Dust Suppression');
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer
      id="contact"
      className="relative pt-24 pb-12 border-t border-white/10 bg-[#050507]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 pb-20 border-b border-white/10">
          {/* Left Credibility Brief */}
          <div className="lg:col-span-5 space-y-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-signal-orange">
              Technical Inquiries
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Direct engineering dialogue.
            </h2>
            <p className="text-sm sm:text-base text-onyx-300 leading-relaxed">
              This platform exists to communicate technical intent and engineering discipline—not commercial sales. Industrial site operators and defence evaluation teams may request a direct functional briefing below.
            </p>

            <div className="p-5 rounded-sm border border-white/10 bg-[#0A0B0E] space-y-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-onyx-400">
                Briefing Scope
              </div>
              <div className="text-xs sm:text-sm text-onyx-200 leading-relaxed">
                Functional architecture walkthroughs for autonomous dust suppression and conceptual briefings on the Onyx Forward Post Network (OFPN).
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-sm border border-white/10 bg-[#0B0C10]">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-11 h-11 rounded-full bg-signal-orange/15 border border-signal-orange/50 flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5 text-signal-orange" />
                  </div>
                  <h3 className="font-display text-xl font-medium text-white">
                    Briefing Request Recorded
                  </h3>
                  <p className="text-sm text-onyx-300 max-w-md mx-auto">
                    Thank you, {name}. Your inquiry regarding <span className="text-white">{domain}</span> has been prepared for review by Onyx Special Projects.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setOrganization('');
                      setMessage('');
                    }}
                    className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal-orange hover:underline pt-2"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-onyx-400 mb-2">
                      System Focus
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {['Dust Suppression', 'OFPN Concept'].map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setDomain(item)}
                          className={`py-2.5 px-3 rounded-sm border font-mono text-[11px] uppercase tracking-wider transition-colors ${
                            domain === item
                              ? 'border-signal-orange bg-signal-orange/15 text-white'
                              : 'border-white/10 bg-[#070709] text-onyx-400 hover:text-white'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[10px] uppercase tracking-[0.2em] text-onyx-400 mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-sm bg-[#070709] border border-white/10 text-sm text-white placeholder:text-onyx-600 focus:outline-none focus:border-signal-orange"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block font-mono text-[10px] uppercase tracking-[0.2em] text-onyx-400 mb-2"
                      >
                        Organization
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Site operator or unit"
                        className="w-full px-3.5 py-2.5 rounded-sm bg-[#070709] border border-white/10 text-sm text-white placeholder:text-onyx-600 focus:outline-none focus:border-signal-orange"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="block font-mono text-[10px] uppercase tracking-[0.2em] text-onyx-400 mb-2"
                    >
                      Operational Context
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the environment or briefing requirement..."
                      className="w-full px-3.5 py-2.5 rounded-sm bg-[#070709] border border-white/10 text-sm text-white placeholder:text-onyx-600 focus:outline-none focus:border-signal-orange resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-signal-orange hover:bg-[#ff6d38] text-black font-mono text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                  >
                    Request Briefing
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Bottom Footer Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <OnyxLogo className="w-8 h-8" showWordmark />
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-onyx-400">
            Sense. Think. Act. · Autonomous Systems for Hostile Environments
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-onyx-600">
            © {new Date().getFullYear()} Onyx Special Projects
          </div>
        </div>
      </div>
    </footer>
  );
}
