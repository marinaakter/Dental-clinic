import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { DESIGN_TOKENS } from "@/constants/design";
import type { DoctorItem } from "@/types/content";

interface DoctorsSectionProps {
  doctors: DoctorItem[];
}

export function DoctorsSection({ doctors }: DoctorsSectionProps) {
  return (
    <section className="py-section" id="team">
      <Container>
        <SectionHeading
          align="center"
          description="A multidisciplinary team that combines specialist knowledge, aesthetic sensibility, and deeply attentive patient care."
          eyebrow="Meet The Team"
          title="Experienced clinicians, aligned around one elevated standard."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {doctors.map((doctor, index) => (
            <article className={DESIGN_TOKENS.card} key={doctor.name}>
              <div className="p-7">
                <div className="rounded-[1.5rem] bg-gradient-to-br from-secondary via-secondary to-primary p-7 text-secondary-foreground">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary-foreground/75">
                    Specialist 0{index + 1}
                  </p>
                  <h3 className="mt-6 font-serif text-4xl leading-none">{doctor.name}</h3>
                  <p className="mt-3 text-base font-semibold text-secondary-foreground/82">
                    {doctor.role}
                  </p>
                </div>
                <p className="mt-6 leading-7 text-muted">{doctor.bio}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {doctor.specialties.map((specialty) => (
                    <span
                      className="rounded-pill border border-primary/15 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary"
                      key={specialty}
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
