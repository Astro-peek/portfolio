import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { personalInfo } from '../data/portfolioData';

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '' // Anti-spam honeypot
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    else if (formData.name.trim().length < 2) tempErrors.name = "Name is too short";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) tempErrors.email = "Email is required";
    else if (!emailRegex.test(formData.email)) tempErrors.email = "Please enter a valid email";

    if (!formData.message.trim()) tempErrors.message = "Message is required";
    else if (formData.message.trim().length < 10) tempErrors.message = "Message must be at least 10 characters";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear validation error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Anti-spam trigger
    if (formData.honeypot) {
      console.log("Spam detected!");
      return;
    }

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError(false);

    // EmailJS integration – send the form data to your inbox
emailjs
  .send(
    import.meta.env.VITE_EMAILJS_SERVICE,
    import.meta.env.VITE_EMAILJS_TEMPLATE,
    {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
    },
    import.meta.env.VITE_EMAILJS_PUBLIC
  )
  .then(() => {
    setIsSubmitting(false);
    setShowSuccess(true);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
      honeypot: '',
    });
  })
  .catch((err) => {
    console.error('EmailJS error:', err);
    setIsSubmitting(false);
    setSubmitError(true);
  });
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-dark-900/50">
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_120%,rgba(46,134,171,0.06),rgba(255,255,255,0))]" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="mb-16">
          <span className="text-accent text-xs uppercase tracking-widest font-semibold">04 / Connectivity</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 font-sans">
            Get In Touch
          </h2>
          <div className="h-[2px] w-20 bg-accent mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Direct Connect Pathways */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white font-sans">
                Let's discuss your next project.
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                If you have an internship opportunity, a freelance inquiry, or just want to talk about React architectures, EV slot automation, or civic welfare platforms — my inbox is open!
              </p>
            </div>

            {/* Connection Info Cards */}
            <div className="space-y-4 my-6">
              <div className="glass-panel p-4 sm:p-5 rounded-xl border-white/5 flex items-center space-x-4">
                <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg text-accent shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Email Address</h4>
                  <a href={`mailto:${personalInfo.email}`} className="text-xs sm:text-sm font-semibold text-white hover:text-accent transition-colors break-all">
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="glass-panel p-4 sm:p-5 rounded-xl border-white/5 flex items-center space-x-4">
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Phone Number</h4>
                  <a href={`tel:${personalInfo.phone}`} className="text-xs sm:text-sm font-semibold text-white hover:text-emerald-400 transition-colors break-all">
                    {personalInfo.phone}
                  </a>
                </div>
              </div>

              <div className="glass-panel p-4 sm:p-5 rounded-xl border-white/5 flex items-center space-x-4">
                <div className="p-3 bg-brand-500/10 border border-brand-500/20 rounded-lg text-brand-200 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Location</h4>
                  <p className="text-xs sm:text-sm font-semibold text-white break-words">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social channels */}
            <div className="flex space-x-4 pt-6 border-t border-white/5">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-white/5 border border-white/10 rounded-lg text-slate-400 hover:text-white hover:border-white/20 transition-all"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-white/5 border border-white/10 rounded-lg text-slate-400 hover:text-white hover:border-white/20 transition-all"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right Column: Form Panel */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-5 sm:p-8 rounded-2xl border-white/5 relative">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* HoneyPot input - must remain invisible to normal users */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleInputChange}
                  className="hidden"
                  tabIndex="-1"
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-300">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className={`w-full px-4 py-3 bg-dark-950/70 border rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accent transition-colors ${
                        errors.name ? 'border-red-500/50' : 'border-white/10'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-[10px] text-red-400 font-semibold flex items-center">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-300">Your Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="johndoe@example.com"
                      className={`w-full px-4 py-3 bg-dark-950/70 border rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accent transition-colors ${
                        errors.email ? 'border-red-500/50' : 'border-white/10'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[10px] text-red-400 font-semibold flex items-center">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Collaboration Opportunity"
                    className="w-full px-4 py-3 bg-dark-950/70 border border-white/10 rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300">Message *</label>
                  <textarea
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Hi Paras, I would love to talk about scheduling an interview..."
                    className={`w-full px-4 py-3 bg-dark-950/70 border rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accent transition-colors resize-none ${
                      errors.message ? 'border-red-500/50' : 'border-white/10'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[10px] text-red-400 font-semibold flex items-center">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center justify-center space-x-2 w-full px-6 py-3.5 bg-accent text-white font-semibold rounded-xl hover:bg-accent-600 focus:outline-none transition-all duration-300 shadow-md shadow-accent/25 disabled:bg-accent/50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Secure Inquiry</span>
                    </>
                  )}
                </button>
              </form>

              {/* Dynamic Success Modal Popup */}
              {showSuccess && (
                <div className="absolute inset-0 bg-dark-950/95 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center p-6 text-center animate-fadeIn z-20">
                  <CheckCircle className="h-14 w-14 text-emerald-400 mb-4 animate-bounce" />
                  <h4 className="text-xl font-bold text-white font-sans">Message Dispatched!</h4>
                  <p className="text-slate-400 text-xs mt-2 max-w-xs leading-relaxed">
                    Thank you for reaching out, Paras will get back to you shortly at the email address provided.
                  </p>
                  <button
                    onClick={() => setShowSuccess(false)}
                    className="mt-6 px-4.5 py-2 text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white rounded-lg transition-all"
                  >
                    Send Another
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
