import { FiZap, FiShield, FiLayers, FiCode, FiTrendingUp, FiCpu } from 'react-icons/fi';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import FeatureCard from '../components/FeatureCard';
import PricingCard from '../components/PricingCard';
import TestimonialCard from '../components/TestimonialCard';
import FaqItem from '../components/FaqItem';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: FiZap,
    title: 'Lightning-fast AI replies',
    description: 'Streaming responses, instant regeneration, and responsive chat state for fluid conversations.',
  },
  {
    icon: FiShield,
    title: 'Enterprise-grade security',
    description: 'JWT auth, input validation, rate limiting, protected routes, and safe SQL Server access patterns.',
  },
  {
    icon: FiLayers,
    title: 'Multiple chat workspaces',
    description: 'Create, save, search, rename, export, and revisit conversations with rich history management.',
  },
  {
    icon: FiCode,
    title: 'Developer-friendly output',
    description: 'Markdown rendering, syntax-highlighted code blocks, and copy-ready AI answers for technical teams.',
  },
  {
    icon: FiTrendingUp,
    title: 'Subscription intelligence',
    description: 'Free, Premium, and Pro plans with payment-ready flows and usage controls for each tier.',
  },
  {
    icon: FiCpu,
    title: 'Gemini now, OpenAI later',
    description: 'Built around a pluggable AI service layer so new model providers can be added without redesign.',
  },
];

const pricing = [
  {
    title: 'Free Plan',
    price: '$0',
    description: 'Best for exploring TechStack AI and testing the core experience.',
    features: ['20 AI messages/day', 'Basic AI model', 'Chat history', 'Email support'],
  },
  {
    title: 'Premium Plan',
    price: '$19',
    description: 'Ideal for professionals who need faster and more capable AI assistance.',
    features: ['Unlimited chats', 'Fast responses', 'Advanced AI model', 'Priority access'],
    highlighted: true,
  },
  {
    title: 'Pro Plan',
    price: '$49',
    description: 'Designed for power users who need document and media understanding.',
    features: ['Everything in Premium', 'Image understanding', 'Document analysis', 'API access'],
  },
];

const testimonials = [
  {
    name: 'Aarav Mehta',
    role: 'Product Lead',
    quote: 'The UI feels premium and the chat experience is fast enough to keep up with real work.',
  },
  {
    name: 'Sofia Chen',
    role: 'Engineering Manager',
    quote: 'The architecture is clean, maintainable, and already structured for future AI providers.',
  },
  {
    name: 'Noah Williams',
    role: 'Founder',
    quote: 'It looks like a polished SaaS product, not a demo. That matters when users first land on it.',
  },
];

const faqs = [
  {
    question: 'Can I connect my own Gemini API key?',
    answer: 'Yes. The backend service is built to read API credentials from environment variables and route requests through a provider layer.',
  },
  {
    question: 'Does TechStack AI support Google login?',
    answer: 'The auth stack includes Google OAuth routes and a Passport strategy so social login can be enabled with environment configuration.',
  },
  {
    question: 'Can the chat history be exported?',
    answer: 'Yes. The chat endpoints include export-ready data structures that can be returned as JSON or transformed into PDF/Markdown later.',
  },
];

export default function LandingPage() {
  return (
    <div>
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10"
          >
            <p className="mb-5 inline-flex rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              The Future of Intelligent Conversations
            </p>
            <h1 className="max-w-3xl font-display text-5xl font-bold leading-tight text-white md:text-7xl">
              Premium AI conversations for modern teams.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              TechStack AI combines a polished ChatGPT-style interface, authenticated multi-session chat history,
              subscription controls, Google OAuth, Razorpay billing, and a pluggable AI backend built for Gemini today and OpenAI tomorrow.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/register" className="btn-primary">
                Get Started Free
              </Link>
              <a href="#pricing" className="btn-secondary">
                View Pricing
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -left-8 top-6 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-6 shadow-glow">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4 text-sm text-slate-400">
                <span>TechStack AI Live Session</span>
                <span>Gemini Streaming</span>
              </div>
              <div className="space-y-4">
                <div className="max-w-[85%] rounded-3xl rounded-bl-md bg-white/6 p-4 text-sm text-slate-200">
                  Build me a customer support assistant with analytics and multi-channel workflows.
                </div>
                <div className="ml-auto max-w-[85%] rounded-3xl rounded-br-md bg-accent/15 p-4 text-sm text-white ring-1 ring-accent/20">
                  Absolutely. I can design the workflow, model prompts, API layer, and dashboard metrics.
                </div>
                <div className="rounded-3xl border border-white/10 bg-black/20 p-4 font-mono text-xs leading-6 text-slate-300">
                  {`const response = await ai.chat({\n  model: 'gemini-2.0-flash',\n  stream: true,\n  messages: conversation\n});`}
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute -right-6 bottom-6 h-32 w-32 animate-float rounded-full bg-white/5 blur-xl" />
          </motion.div>
        </div>
      </section>

      <section id="features" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Features"
            title="Everything needed for an elite AI product."
            description="Designed to feel as polished as the best modern AI experiences while keeping the system maintainable and backend-ready."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Pricing"
            title="Plans built for every stage of growth."
            description="A simple three-tier model with free access, premium acceleration, and pro-grade AI workflows."
            align="center"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {pricing.map((plan) => (
              <PricingCard key={plan.title} {...plan} />
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Testimonials"
            title="Built for teams who care about polish."
            description="A product experience that feels premium from the first frame to the last response."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="Answers to common questions about the platform, integration stack, and AI roadmap."
            align="center"
          />
          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <FaqItem key={faq.question} {...faq} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
