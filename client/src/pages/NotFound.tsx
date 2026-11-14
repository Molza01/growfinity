import { useEffect } from 'react';
import { Button } from '@/components/Button';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | Growfinity';
  }, []);
  return (
    <section className="container-x py-32 text-center">
      <p className="font-display text-8xl font-extrabold text-gradient">404</p>
      <h1 className="mt-6 text-4xl font-extrabold">This page does not exist</h1>
      <p className="mx-auto mt-4 max-w-md text-slate">The link may be broken or the page may have moved.</p>
      <div className="mt-9 flex justify-center gap-3">
        <Button to="/" arrow>Back to home</Button>
        <Button to="/contact" variant="secondary">Contact us</Button>
      </div>
    </section>
  );
}
