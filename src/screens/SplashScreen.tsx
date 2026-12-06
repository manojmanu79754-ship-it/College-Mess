import { ArrowRight, Leaf, Utensils } from 'lucide-react';
import { FoodImage } from '../components/FoodImage';
import { useMess } from '../context/MessContext';
import { IMAGES } from '../data/initialData';

export function SplashScreen() {
  const { navigate } = useMess();

  return (
    <div className="min-h-screen w-full bg-surface text-on-surface flex items-center justify-center px-6 py-10">
      <main className="w-full max-w-[393px] lg:max-w-4xl mx-auto flex flex-col lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center justify-between min-h-[calc(100vh-5rem)] lg:min-h-0">
        {/* Top Brand Mark + Copy + CTA Column */}
        <div className="flex flex-col justify-between gap-8 lg:gap-10 order-1 lg:order-1">
          <header className="flex items-center justify-center lg:justify-start gap-2.5 pt-2">
            <div className="w-11 h-11 rounded-2xl bg-primary flex items-center justify-center shadow-sm">
              <Utensils className="w-6 h-6 text-on-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="font-title text-[18px] leading-none font-semibold text-on-surface">
                Campus Mess
              </span>
              <span className="text-[11px] leading-[14px] font-semibold text-primary-text mt-0.5">
                Hostel Dining
              </span>
            </div>
          </header>

          {/* Mobile Center Illustration */}
          <div className="lg:hidden flex justify-center my-2">
            <div className="w-64 h-64 rounded-3xl bg-surface-card p-4 border border-outline shadow-sm flex items-center justify-center overflow-hidden">
              <FoodImage
                src={IMAGES.splashBowl}
                alt="Freshly prepared Campus Mess meal bowl"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>

          <section className="flex flex-col items-center lg:items-start text-center lg:text-left gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-container text-on-accent-container text-[11px] leading-[14px] font-semibold">
              <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Fresh · Hygienic · Daily</span>
            </span>
            <h1 className="font-display text-[28px] lg:text-[40px] leading-[34px] lg:leading-[48px] tracking-tight font-bold text-on-surface mt-1">
              Campus Mess
            </h1>
            <p className="text-[15px] lg:text-[16px] leading-[22px] lg:leading-[25px] text-on-surface-muted max-w-[300px] lg:max-w-md">
              Explore daily menus, book your meals in seconds, and track your campus dining effortlessly.
            </p>
          </section>

          {/* Bottom CTA */}
          <footer className="flex flex-col gap-3 pb-2 lg:max-w-sm">
            <button
              type="button"
              onClick={() => navigate('login')}
              className="w-full inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 rounded-full bg-primary text-on-primary text-[14px] font-semibold shadow-sm transition-transform active:scale-[0.98] hover:brightness-[0.98] cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
            <p className="text-center lg:text-left text-[12px] text-on-surface-muted">
              New student?{' '}
              <button
                type="button"
                onClick={() => navigate('register')}
                className="text-[12px] font-semibold text-primary-text hover:underline cursor-pointer"
              >
                Create account
              </button>
            </p>
          </footer>
        </div>

        {/* Desktop Hero Bowl Showcase */}
        <div className="hidden lg:flex items-center justify-center order-2">
          <div className="w-full max-w-[420px] aspect-square rounded-3xl bg-surface-card p-5 border border-outline shadow-sm flex items-center justify-center overflow-hidden">
            <FoodImage
              src={IMAGES.splashBowl}
              alt="Freshly prepared Campus Mess meal bowl"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
