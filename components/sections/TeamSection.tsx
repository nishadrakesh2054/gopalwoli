import Image from 'next/image'
import {Container} from '@/components/ui/Container'
import type {TeamMember} from '@/lib/team'

export function TeamSection({members}: {members: TeamMember[]}) {
  if (!members.length) return null

  return (
    <section className="reveal bg-white py-12 md:py-16">
      <Container>
        <div className="mb-8 md:mb-10">
          <p className="mb-3 flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.16em] text-brand uppercase">
            <span className="h-[2px] w-6 bg-cta" aria-hidden="true" />
            The people behind the service
          </p>
          <h2 className="text-[28px] font-bold tracking-tight text-ink md:text-[36px]">
            Meet Our Team
          </h2>
        </div>

        <ul className="reveal-stagger grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {members.map((member) => (
            <li key={member.id}>
              <article className="group h-full overflow-hidden rounded-2xl bg-sky shadow-[0_8px_24px_rgba(23,32,43,0.06)] transition-shadow hover:shadow-[0_14px_32px_rgba(23,32,43,0.12)]">
                <div className="relative aspect-square overflow-hidden bg-[linear-gradient(145deg,#eaf5fc_0%,#f8fbfd_55%,#fff0e8_100%)]">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={member.photoAlt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                      quality={85}
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white bg-brand text-[25px] font-bold tracking-wide text-white shadow-[0_8px_24px_rgba(15,117,188,0.2)]">
                        {initials(member.name)}
                      </span>
                    </div>
                  )}
                  <span className="absolute inset-x-0 bottom-0 h-1 bg-cta" aria-hidden="true" />
                </div>

                <div className="p-4 sm:p-5">
                  <h3 className="text-[15px] font-semibold leading-snug text-ink sm:text-[17px]">
                    {member.name}
                  </h3>
                  {member.position ? (
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted sm:text-[13.5px]">
                      {member.position}
                    </p>
                  ) : null}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase()
}
