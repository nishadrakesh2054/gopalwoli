import Image from "next/image";
import { Container } from "@/components/ui/Container";

export function DirectorMessage() {
  return (
    <section className="reveal bg-sky py-14 md:py-16">
      <Container>
        <div className="mb-10">
          <p className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.16em] uppercase text-brand mb-3">
            <span className="h-[2px] w-6 bg-cta" aria-hidden="true" />
            Director message
          </p>
          <h2 className="text-[24px] leading-snug font-bold tracking-tight text-ink text-balance sm:text-[32px] sm:leading-[1.15] md:text-[42px] md:max-w-[22ch]">
            Dedicated Mortgage Professionals for Your Financial Success
          </h2>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative min-h-[420px] overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_18%_82%,rgba(253,116,30,0.16),transparent_30%),linear-gradient(135deg,#eaf5fc_0%,#f8fbfd_55%,#fff0e8_100%)] lg:min-h-[520px]">
            <span
              className="absolute top-8 right-8 h-24 w-24 rounded-full border-[10px] border-brand/10"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-7 left-7 h-20 w-20 rounded-full bg-cta/15 blur-xl"
              aria-hidden="true"
            />
            <div className="absolute top-1/2 left-1/2 z-10 aspect-[1000/1204] w-[min(82%,330px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.5rem] border-[6px] border-white bg-white shadow-[0_18px_45px_rgba(23,32,43,0.18)] ring-1 ring-brand/10 lg:w-[min(82%,430px)]">
              <Image
                src="/director.webp"
                alt="Rewanta Basnet, Director and mortgage broker"
                fill
                className="object-contain"
                sizes="(min-width: 1024px) 430px, 330px"
                quality={75}
              />
            </div>
          </div>

          <div className="relative flex flex-col justify-start rounded-2xl bg-white p-6 md:p-8">
            <span
              className="mb-2 block font-serif text-[72px] leading-[0.7] text-cta"
              aria-hidden="true"
            >
              “
            </span>
            <p className="text-[16px] leading-relaxed text-body">
              I help people buying a first home, refinancing, or exploring an investment loan
              understand their options and the steps involved.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-body">
              We start with your goals and circumstances, compare suitable lending options, and
              explain the trade-offs. I stay in touch through the application and settlement process,
              so you know what to expect and what to prepare next.
            </p>
            <div className="mt-auto border-t border-line pt-5">
              <p className="text-[17px] font-semibold text-ink">Rewanta Basnet</p>
              <p className="mt-1 text-[13.5px] text-muted">Director, Mortgage Broker · Tasmania and Brisbane</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
