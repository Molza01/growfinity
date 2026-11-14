import { whatsappUrl } from '@/config/site';
import { Button } from '../Button';
import { Reveal } from '../Reveal';

interface Props {
  title?: string;
  text?: string;
}

export function FinalCTA({
  title = "Have a project in mind? Let's talk about it.",
  text = 'Tell us what you are working on and where you want to get to. We will come back with practical next steps.',
}: Props) {
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="on-dark relative overflow-hidden rounded-[2rem] bg-navy-950 px-6 py-20 text-center text-white sm:rounded-[2.5rem] sm:py-28">
        <div aria-hidden="true" className="absolute inset-0 bg-dots [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div aria-hidden="true" className="absolute left-1/2 top-0 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lilac/30 blur-[120px]" />
        <div aria-hidden="true" className="absolute -bottom-40 right-0 size-[24rem] rounded-full bg-sky/20 blur-[110px]" />
        <svg aria-hidden="true" viewBox="0 0 800 300" className="absolute inset-x-0 bottom-0 w-full opacity-30">
          <defs>
            <linearGradient id="cta" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#C48CF7" />
              <stop offset="0.5" stopColor="#6BBDE0" />
              <stop offset="1" stopColor="#8DE3CC" />
            </linearGradient>
          </defs>
          <ellipse cx="400" cy="300" rx="420" ry="120" fill="none" stroke="url(#cta)" strokeWidth="2" />
          <ellipse cx="400" cy="300" rx="320" ry="80" fill="none" stroke="url(#cta)" strokeWidth="1" />
        </svg>

        <Reveal className="relative mx-auto max-w-3xl">
          <h2 className="text-[2.2rem] font-extrabold leading-[1.08] sm:text-5xl">{title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-mist">{text}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3.5">
            <Button to="/contact" arrow>
              Let&apos;s Talk
            </Button>
            {whatsappUrl && (
              <Button href={whatsappUrl} external variant="outline-light">
                Message us on WhatsApp
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
