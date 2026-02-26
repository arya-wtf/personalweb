'use client';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import GlassInput from '@/components/ui/GlassInput';
import GlassButton from '@/components/ui/GlassButton';
import { Mail, Linkedin, Twitter } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="py-24 max-w-6xl mx-auto px-6">
            <SectionHeading title="Get In Touch" subtitle="Let's build something great together." />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12">
                <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-6">Contact Information</h3>
                    <p className="text-slate-600 mb-8 max-w-md leading-relaxed">
                        I&apos;m currently available for freelance projects and full-time opportunities.
                        Feel free to reach out if you have a project in mind, or just want to say hi!
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-center gap-4 text-slate-600 hover:text-slate-900 transition-colors">
                            <div className="w-12 h-12 rounded-xl bg-white/60 border border-slate-200 flex items-center justify-center shadow-sm">
                                <Mail className="w-5 h-5" />
                            </div>
                            <a href="mailto:hello@example.com" className="text-lg">hello@example.com</a>
                        </div>
                        <div className="flex items-center gap-4 text-slate-600 hover:text-slate-900 transition-colors">
                            <div className="w-12 h-12 rounded-xl bg-white/60 border border-slate-200 flex items-center justify-center shadow-sm">
                                <Linkedin className="w-5 h-5" />
                            </div>
                            <a href="#" className="text-lg">linkedin.com/in/yourprofile</a>
                        </div>
                        <div className="flex items-center gap-4 text-slate-600 hover:text-slate-900 transition-colors">
                            <div className="w-12 h-12 rounded-xl bg-white/60 border border-slate-200 flex items-center justify-center shadow-sm">
                                <Twitter className="w-5 h-5" />
                            </div>
                            <a href="#" className="text-lg">@yourhandle</a>
                        </div>
                    </div>
                </div>

                <GlassCard>
                    <form className="flex flex-col gap-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="name" className="text-sm font-medium text-slate-700">Name</label>
                                <GlassInput id="name" type="text" placeholder="John Doe" required />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="email" className="text-sm font-medium text-slate-700">Email</label>
                                <GlassInput id="email" type="email" placeholder="john@example.com" required />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="subject" className="text-sm font-medium text-slate-700">Subject</label>
                            <GlassInput id="subject" type="text" placeholder="What is this regarding?" required />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="message" className="text-sm font-medium text-slate-700">Message</label>
                            <GlassInput isTextarea id="message" rows={6} placeholder="Tell me about your project..." required />
                        </div>

                        {/* Honeypot field */}
                        <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

                        <GlassButton type="submit" variant="primary" className="mt-4 w-full sm:w-auto self-end">
                            Send Message
                        </GlassButton>
                    </form>
                </GlassCard>
            </div>
        </div>
    )
}
