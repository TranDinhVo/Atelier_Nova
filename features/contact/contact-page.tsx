import dynamic from 'next/dynamic'

import { Container } from '@/components/common/container'
import { SectionHeading } from '@/components/common/section-heading'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { contactFaqs, contactMethods } from '@/constants/contact'

const ContactForm = dynamic(() =>
  import('@/components/sections/contact-form').then((mod) => mod.ContactForm),
)

export function ContactPage() {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="A polished inquiry experience without backend submission"
              description="This page demonstrates form layout, responsive contact content, FAQ structure, and frontend-only confirmation state."
            />
            <div className="mt-10 grid gap-4">
              {contactMethods.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="flex gap-4 rounded-md border p-4">
                    <Icon className="mt-1 size-5 text-accent-strong" />
                    <div>
                      <h2 className="font-semibold">{item.title}</h2>
                      <p className="mt-1 text-sm text-muted-foreground">{item.copy}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="rounded-md border bg-card p-5 sm:p-8">
            <ContactForm />
          </div>
        </div>

        <section className="mt-20 grid gap-8 lg:grid-cols-[0.7fr_1fr]">
          <SectionHeading
            eyebrow="FAQ"
            title="Project boundaries"
            description="Clear scope keeps the showcase focused on frontend craft."
          />
          <Accordion type="single" collapsible className="w-full">
            {contactFaqs.map((faq) => (
              <AccordionItem key={faq.value} value={faq.value}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </Container>
    </section>
  )
}
