import { Container } from '@/components/common/container'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { brandValues } from '@/constants/home'

export function BrandValues() {
  return (
    <section className="border-y bg-background py-14">
      <Container>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {brandValues.map((value, index) => {
            const Icon = value.icon
            return (
              <ScrollReveal
                key={value.title}
                variant="slide-up"
                delay={index * 100}
                duration={600}
              >
                <div className="rounded-md border bg-card p-5 h-full">
                  <Icon className="size-5 text-accent-strong" />
                  <h3 className="mt-5 font-semibold">{value.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{value.copy}</p>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
