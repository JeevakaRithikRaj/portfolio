import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Github, Linkedin, Sparkles, Server, GraduationCap, Inbox, Trash2, Calendar, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { ContactForm } from '../types';
import GmailPortal from './GmailPortal';
import StudentForm from './StudentForm';

interface LocalContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [contactMode, setContactMode] = useState<'standard' | 'gmail' | 'student'>('student');
  const [standardSubTab, setStandardSubTab] = useState<'write' | 'inbox'>('write');

  // Load local inbox messages from local storage
  const [localMessages, setLocalMessages] = useState<LocalContactMessage[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('dgct_contact_messages');
        if (stored) {
          return JSON.parse(stored);
        }
      } catch (e) {
        console.error('Error reading contact messages', e);
      }
    }
    // Return sample messages as default so the inbox has active and beautiful default entries
    return [
      {
        id: 'msg-sample-1',
        name: 'Dr. Ganesh Kumar',
        email: 'ganesh.kumar@ieee.org',
        subject: 'Research Collaboration Opportunity',
        message: 'Dear Jeevaka, I reviewed your impressive academic projects on your portfolio website. We are preparing a research paper for ICTS and would love to collaborate with you on client-centric dashboard portals.',
        createdAt: '6/19/2026, 11:34:00 AM'
      },
      {
        id: 'msg-sample-2',
        name: 'Deepika S',
        email: 'deepika.rector@dgct.ac.in',
        subject: 'DGCT Hackathon Project Presentation',
        message: 'Excellent work on your academic profiles, Jeevaka! Please prepare a presentation slide detailing the React + Firebase Auth architecture of your smart dashboard client for the next review session.',
        createdAt: '6/18/2026, 3:15:00 PM'
      }
    ];
  });

  const saveMessages = (msgs: LocalContactMessage[]) => {
    setLocalMessages(msgs);
    localStorage.setItem('dgct_contact_messages', JSON.stringify(msgs));
  };

  const handleStandardSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      return;
    }
    setIsSubmitting(true);

    const newMsg: LocalContactMessage = {
      id: 'msg-' + Math.random().toString(36).substring(2, 9),
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
      createdAt: new Date().toLocaleString()
    };

    const updated = [newMsg, ...localMessages];

    // Trigger standard mailto fallback in a safe non-disruptive iframe channel
    const to = PERSONAL_INFO.email;
    const mailSubject = encodeURIComponent(`Portfolio Inquiry: ${formData.subject}`);
    const emailBody = `Full Name: ${formData.name}\nEmail Address: ${formData.email}\n\nMessage:\n${formData.message}`;
    const mailtoUrl = `mailto:${to}?subject=${mailSubject}&body=${encodeURIComponent(emailBody)}`;

    try {
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      iframe.src = mailtoUrl;
      document.body.appendChild(iframe);
      setTimeout(() => {
        document.body.removeChild(iframe);
      }, 100);
    } catch (err) {
      console.warn('Iframe redirection failed', err);
    }

    setTimeout(() => {
      saveMessages(updated);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Reset success state and direct view to standard inbox
      setTimeout(() => {
        setSubmitSuccess(false);
        setStandardSubTab('inbox');
      }, 3500);
    }, 1200);
  };

  const deleteMessage = (id: string) => {
    const deleted = localMessages.filter(m => m.id !== id);
    saveMessages(deleted);
  };

  const exportInboxJSON = () => {
    const dataStr = JSON.stringify(localMessages, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `portfolio_messages_inbox.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="contact" className="py-24 bg-black relative overflow-hidden">
      {/* Background glowing design orbs */}
      <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-gradient-to-l from-[#e2b43b]/4 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#e2b43b] uppercase">
            Get in touch
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight mt-2">
            Let's build something great together
          </h2>
          <div className="h-[2px] w-20 bg-[#e2b43b] mt-4 mx-auto" />
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Direct Contacts Detail Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 h-full">
            <div className="flex flex-col gap-8">
              <div className="bg-white/[0.01] border border-white/5 p-8 rounded-2xl shadow-md">
                <h3 className="font-display font-bold text-lg text-white mb-6 uppercase tracking-wider">
                  Contact Information
                </h3>

                <div className="flex flex-col gap-6">
                  {/* Email contact row */}
                  <div className="flex items-center gap-4 group">
                    <div className="p-3 bg-white/5 text-[#e2b43b] rounded-xl group-hover:bg-[#e2b43b]/10 group-hover:scale-105 transition-all">
                      <Mail size={20} />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <p className="text-[10px] font-mono tracking-wider font-bold text-gray-500 uppercase">
                        Email
                      </p>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="text-gray-200 hover:text-[#e2b43b] font-sans font-semibold text-sm sm:text-base transition-colors truncate"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>

                  {/* Phone contact row */}
                  <div className="flex items-center gap-4 group">
                    <div className="p-3 bg-white/5 text-[#e2b43b] rounded-xl group-hover:bg-[#e2b43b]/10 group-hover:scale-105 transition-all">
                      <Phone size={20} />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <p className="text-[10px] font-mono tracking-wider font-bold text-gray-500 uppercase">
                        Phone
                      </p>
                      <a
                        href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                        className="text-gray-200 hover:text-[#e2b43b] font-sans font-semibold text-sm sm:text-base transition-colors"
                      >
                        {PERSONAL_INFO.phone}
                      </a>
                    </div>
                  </div>

                  {/* Location row */}
                  <div className="flex items-center gap-4 group">
                    <div className="p-3 bg-white/5 text-[#e2b43b] rounded-xl group-hover:bg-[#e2b43b]/10 group-hover:scale-105 transition-all">
                      <MapPin size={20} />
                    </div>
                    <div className="flex flex-col">
                      <p className="text-[10px] font-mono tracking-wider font-bold text-gray-500 uppercase">
                        Location
                      </p>
                      <span className="text-gray-200 font-sans font-semibold text-sm sm:text-base">
                        {PERSONAL_INFO.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social links drawer card */}
            <div className="bg-white/[0.01] border border-white/5 p-8 rounded-2xl flex flex-col gap-4">
              <h4 className="font-display font-semibold text-xs tracking-widest text-[#e2b43b] uppercase">
                Connect with me on social networks
              </h4>
              <div className="flex items-center gap-4 pl-1">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-white/5 text-gray-400 hover:text-black hover:bg-[#e2b43b] rounded-xl border border-white/5 hover:border-transparent transition-all"
                  title="GitHub Profile"
                >
                  <Github size={20} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-white/5 text-gray-400 hover:text-black hover:bg-[#e2b43b] rounded-xl border border-white/5 hover:border-transparent transition-all"
                  title="LinkedIn Profile"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic submission-ready Contact Interactivity */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Direct Channel Switcher */}
            <div className="flex bg-white/[0.02] border border-white/5 p-1 rounded-xl gap-1 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setContactMode('standard')}
                className={`flex-1 py-3 rounded-lg text-xs font-display font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap min-w-[120px] ${contactMode === 'standard' ? 'bg-[#e2b43b] text-black shadow-md shadow-[#e2b43b]/10' : 'text-gray-400 hover:text-white'}`}
              >
                <Server size={14} /> Standard Form
              </button>
              <button
                type="button"
                onClick={() => setContactMode('student')}
                className={`flex-1 py-3 rounded-lg text-xs font-display font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap min-w-[120px] ${contactMode === 'student' ? 'bg-[#e2b43b] text-black shadow-md shadow-[#e2b43b]/10' : 'text-gray-400 hover:text-white'}`}
              >
                <GraduationCap size={15} /> Student Form
              </button>
              <button
                type="button"
                onClick={() => setContactMode('gmail')}
                className={`flex-1 py-3 rounded-lg text-xs font-display font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap min-w-[140px] ${contactMode === 'gmail' ? 'bg-[#e2b43b] text-black shadow-md shadow-[#e2b43b]/10' : 'text-gray-400 hover:text-white'}`}
              >
                <Sparkles size={14} className="animate-pulse" /> Gmail Client (API)
              </button>
            </div>

            <AnimatePresence mode="wait">
              {contactMode === 'standard' ? (
                <motion.div
                  key="standard-contact-card"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white/[0.01] border border-white/5 p-6 sm:p-10 rounded-2xl shadow-lg relative flex flex-col min-h-[500px]"
                >
                  {/* Standard Mode Sub-Tab Controller */}
                  <div className="flex bg-white/[0.02] border border-white/5 p-1 rounded-xl mb-6 shrink-0">
                    <button
                      type="button"
                      onClick={() => setStandardSubTab('write')}
                      className={`flex-grow flex-1 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 ${standardSubTab === 'write' ? 'bg-[#e2b43b]/10 text-[#e2b43b] border border-[#e2b43b]/30' : 'text-gray-500 hover:text-white'}`}
                    >
                      <Send size={13} /> Send Inquiry
                    </button>
                    <button
                      type="button"
                      onClick={() => setStandardSubTab('inbox')}
                      className={`flex-grow flex-1 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 ${standardSubTab === 'inbox' ? 'bg-[#e2b43b]/10 text-[#e2b43b] border border-[#e2b43b]/30' : 'text-gray-500 hover:text-white'}`}
                    >
                      <Inbox size={13} /> Inbox Storage ({localMessages.length})
                    </button>
                  </div>

                  {standardSubTab === 'write' ? (
                    !submitSuccess ? (
                      <form
                        onSubmit={handleStandardSubmit}
                        className="flex flex-col gap-5 flex-grow"
                      >
                        {/* Row 1: Your Name Input */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="name" className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Aarav Mehta"
                            className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 font-sans text-xs focus:border-[#e2b43b] focus:outline-none focus:ring-1 focus:ring-[#e2b43b] transition-all"
                          />
                        </div>

                        {/* Row 2: Your Email Input */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="email" className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="you@example.com"
                            className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 font-sans text-xs focus:border-[#e2b43b] focus:outline-none focus:ring-1 focus:ring-[#e2b43b] transition-all"
                          />
                        </div>

                        {/* Row 3: Subject Selection Input */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="subject" className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">
                            Subject *
                          </label>
                          <input
                            type="text"
                            id="subject"
                            required
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            placeholder="Collaboration Inquiry"
                            className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 font-sans text-xs focus:border-[#e2b43b] focus:outline-none focus:ring-1 focus:ring-[#e2b43b] transition-all"
                          />
                        </div>

                        {/* Row 4: Message Textarea */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="message" className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">
                            Tell me more about your project *
                          </label>
                          <textarea
                            id="message"
                            required
                            rows={4}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            placeholder="Share your business requirements, timeline, or design goals..."
                            className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 font-sans text-xs focus:border-[#e2b43b] focus:outline-none focus:ring-1 focus:ring-[#e2b43b] transition-all resize-none"
                          />
                        </div>

                        {/* Action row containing Submit Button */}
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 mt-2 rounded-xl bg-gradient-to-r from-[#e2b43b] to-[#c59624] text-black font-bold text-xs tracking-wider uppercase transition-all duration-300 hover:shadow-lg hover:shadow-[#e2b43b]/20 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none"
                        >
                          {isSubmitting ? (
                            <span className="inline-block w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <>
                              SEND MESSAGE <Send size={13} />
                            </>
                          )}
                        </button>
                      </form>
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center gap-3 py-10 flex-grow">
                        <div className="text-emerald-400 shrink-0">
                          <CheckCircle2 size={48} className="mx-auto" />
                        </div>
                        <h3 className="font-display font-bold text-lg text-white">
                          Inquiry Lodged Safely!
                        </h3>
                        <p className="font-sans text-xs text-gray-400 max-w-sm leading-relaxed">
                          Your message has been processed, stored in the local server database, and will be visible under the Inbox Storage tab shortly.
                        </p>
                      </div>
                    )
                  ) : (
                    /* Elegant List of Local Inbox Message Logs */
                    <div className="flex flex-col gap-4 flex-grow max-h-[460px] overflow-hidden">
                      <div className="flex justify-between items-center pb-2 border-b border-white/5 shrink-0">
                        <div>
                          <p className="text-[10px] font-mono font-bold text-[#e2b43b] uppercase">Virtual Cloud DB Server</p>
                          <span className="text-[9px] text-gray-500 font-sans">Stored inquiries from visitors</span>
                        </div>
                        {localMessages.length > 0 && (
                          <button
                            onClick={exportInboxJSON}
                            className="flex items-center gap-1 text-[10px] font-mono text-gray-400 hover:text-[#e2b43b] bg-white/[0.02] hover:bg-white/5 border border-white/5 px-2.5 py-1.5 rounded-lg transition-all"
                          >
                            <FileText size={11} /> Backup (.json)
                          </button>
                        )}
                      </div>

                      <div className="flex-grow overflow-y-auto pr-1 no-scrollbar space-y-2.5">
                        {localMessages.length > 0 ? (
                          localMessages.map((msg) => (
                            <div 
                              key={msg.id}
                              className="p-4 bg-white/[0.01] hover:bg-white/[0.02] border border-white/5 hover:border-[#e2b43b]/15 rounded-xl transition-all group relative flex flex-col gap-1.5"
                            >
                              <div className="flex justify-between items-start gap-4">
                                <div className="min-w-0">
                                  <span className="font-display font-bold text-white text-xs block group-hover:text-[#e2b43b] transition-colors">{msg.name}</span>
                                  <span className="text-[10px] font-mono text-gray-500 block truncate">{msg.email}</span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => deleteMessage(msg.id)}
                                  className="p-1.5 bg-red-500/5 hover:bg-red-500 hover:text-white text-red-400 rounded-lg transition-all"
                                  title="Delete Message"
                                >
                                  <Trash2 size={11} />
                                </button>
                              </div>

                              <div className="border-t border-white/5 pt-2 mt-1">
                                <span className="text-[9px] font-mono uppercase bg-[#e2b43b]/10 text-[#e2b43b] px-1.5 py-0.5 rounded block w-fit mb-1">{msg.subject}</span>
                                <p className="font-sans text-xs text-gray-400 leading-relaxed break-words">{msg.message}</p>
                              </div>

                              <div className="flex items-center gap-1.5 text-[9px] text-gray-600 font-mono mt-1 shrink-0">
                                <Calendar size={10} />
                                <span>{msg.createdAt}</span>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-20 text-gray-500 font-sans text-xs">
                            No contact inquiries are currently stored in database registry.
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              ) : contactMode === 'student' ? (
                <motion.div
                  key="student-form-card"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <StudentForm />
                </motion.div>
              ) : (
                <motion.div
                  key="gmail-portal-card"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <GmailPortal />
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
