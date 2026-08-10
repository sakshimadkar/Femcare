import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react'
import Badge from '../ui/Badge'

const FAQS = [
  {
    q: 'What is FemCare?',
    a: 'FemCare is a women\'s health platform that brings cycle tracking, symptom logging, medication reminders, wellness tracking, health insights, and doctor-ready reports into one place.',
  },
  {
    q: 'Is FemCare specifically for PCOS and PCOD?',
    a: 'FemCare is designed with PCOS and PCOD management in mind, while also supporting general menstrual and wellness tracking.',
  },
  {
    q: 'Does FemCare provide medical diagnoses?',
    a: 'No. FemCare is a health tracking and educational support platform. AI-generated insights are not medical diagnoses and should not replace advice from a qualified healthcare professional.',
  },
  {
    q: 'How does the AI companion work?',
    a: 'The AI companion can use information that the user chooses to provide, such as symptoms, cycle history, sleep, hydration, and wellness patterns, to generate personalized educational insights.',
  },
  {
    q: 'Can I share my health information with my doctor?',
    a: 'Yes. FemCare can organize selected health information into structured reports that users can review and share with their healthcare professionals.',
  },
  {
    q: 'Is my health information private?',
    a: 'FemCare is designed with privacy and security as core principles. Users should have control over what information is stored and what information they choose to share.',
  },
  {
    q: 'Can I track medications and reminders?',
    a: 'Yes. Users can create medication schedules, receive reminders, and review medication history.',
  },
  {
    q: 'Can I export my health information?',
    a: 'Yes. FemCare will provide structured reports that users can export and use during healthcare consultations.',
  },
]

function AccordionItem({ item, isOpen, onToggle, index }) {
  return (
    <div className="border-b border-primary-50 last:border-b-0 dark:border-border-dark">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${index}`}
          id={`faq-trigger-${index}`}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-primary-50/40 dark:hover:bg-primary-900/20"
        >
          <span className="text-[15px] font-semibold text-text dark:text-text-dark">
            {item.q}
          </span>
          <motion.span
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary dark:bg-primary-900/40 dark:text-primary-300"
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-panel-${index}`}
            role="region"
            aria-labelledby={`faq-trigger-${index}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-sm leading-relaxed text-muted dark:text-muted-dark">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ({ id }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id={id} className="bg-gradient-to-b from-white to-primary-50/30 py-20 sm:py-28 dark:bg-gradient-to-b dark:from-background-dark dark:to-background-dark">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <Badge tone="primary" className="mb-5">
            <HelpCircle className="mr-1.5 h-3 w-3" /> FREQUENTLY ASKED QUESTIONS
          </Badge>
          <h2 className="text-3xl font-bold leading-tight text-text sm:text-4xl dark:text-text-dark">
            Everything you need to know
            <br />
            before you begin.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted dark:text-muted-dark">
            A few answers before you start your FemCare journey.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-primary-50 bg-surface shadow-sm dark:border-border-dark dark:bg-surface-dark"
        >
          {FAQS.map((item, i) => (
            <AccordionItem
              key={item.q}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
          className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-primary-50 bg-primary-50/20 px-6 py-5 dark:border-border-dark dark:bg-primary-900/10"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary dark:bg-primary-900/40 dark:text-primary-300">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <p className="text-xs leading-relaxed text-muted dark:text-muted-dark">
            FemCare provides health tracking and educational information only.
            It is not a substitute for professional medical diagnosis,
            treatment, or emergency care. Always consult a qualified
            healthcare professional for medical concerns.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
