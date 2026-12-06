import { Bell } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { FoodImage } from '../components/FoodImage';
import { useMess } from '../context/MessContext';
import { MENU_ITEMS } from '../data/initialData';
import type { MenuFilter } from '../types';

const FILTER_TABS: Array<{ id: MenuFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'lunch', label: 'Lunch' },
  { id: 'snacks', label: 'Snacks' },
  { id: 'dinner', label: 'Dinner' },
];

export function MenuScreen() {
  const { menuFilter, setMenuFilter, navigate, unreadCount } = useMess();

  const popularItems = MENU_ITEMS.filter((m) => m.popularOnMenu);
  const allMenuItems = MENU_ITEMS.filter((m) => m.id !== 'special-thali');
  const filteredMeals = allMenuItems.filter((item) => {
    if (menuFilter === 'all') return true;
    return item.category.toLowerCase() === menuFilter;
  });

  return (
    <AppShell activeTab="menu">
      {/* Top Header */}
      <header className="px-4 lg:px-0 pt-5 lg:pt-0 pb-3 flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-[12px] leading-[16px] text-on-surface-muted">
            Saturday, 6 Dec 2026
          </span>
          <h1 className="font-headline text-[20px] leading-[26px] font-semibold text-on-surface">
            Daily Mess Menu
          </h1>
        </div>
        <button
          type="button"
          onClick={() => navigate('notifications')}
          aria-label="Notifications"
          className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-card text-on-surface border border-outline shadow-sm shrink-0 hover:bg-surface-container cursor-pointer"
        >
          <Bell className="w-[22px] h-[22px]" aria-hidden="true" />
          {unreadCount > 0 && (
            <span className="w-2.5 h-2.5 rounded-full bg-primary absolute top-2.5 right-2.5 border-2 border-surface-card" />
          )}
        </button>
      </header>

      <main className="px-4 lg:px-0 flex flex-col gap-5">
        {/* Meal Category Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {FILTER_TABS.map((tab) => {
            const isActive = menuFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setMenuFilter(tab.id)}
                className={`inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-full text-[12px] font-semibold shrink-0 whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-card border border-outline text-on-surface hover:bg-surface-container'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Featured Horizontal Meal Cards */}
        <section className="flex flex-col gap-2.5">
          <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
            Popular Today
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-2 gap-3 items-stretch">
            {popularItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate('booking', { bookingCategory: item.category })}
                className="bg-surface-card rounded-2xl overflow-hidden border border-outline shadow-sm flex flex-col h-full text-left hover:border-primary transition-colors cursor-pointer"
              >
                <FoodImage
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-28 lg:h-40 object-cover"
                />
                <div className="p-3 flex flex-col justify-between gap-1.5 flex-1">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[11px] font-semibold text-accent-text">
                      {item.statusLabel}
                    </span>
                    <h3 className="font-title text-[16px] leading-[22px] font-semibold text-on-surface">
                      {item.shortName}
                    </h3>
                  </div>
                  <span className="text-[12px] text-on-surface-muted tabular-nums">
                    {item.timeRange}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* All Meals Vertical / Grid Cards */}
        <section className="flex flex-col gap-3">
          <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
            All Meals
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {filteredMeals.map((meal) => {
              const isCompactCard = meal.id === 'kanda-poha' || meal.id === 'samosa-chai';
              if (isCompactCard) {
                return (
                  <button
                    key={meal.id}
                    type="button"
                    onClick={() => navigate('booking', { bookingCategory: meal.category })}
                    className="bg-surface-card rounded-2xl p-3 border border-outline shadow-sm flex items-center gap-3.5 text-left hover:border-primary transition-colors cursor-pointer"
                  >
                    <FoodImage
                      src={meal.imageUrl}
                      alt={meal.name}
                      variant={meal.id === 'kanda-poha' ? 'poha' : 'default'}
                      className="w-20 h-20 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 flex flex-col gap-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-title text-[16px] leading-[22px] font-semibold text-on-surface truncate">
                          {meal.name}
                        </h3>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${
                            meal.statusTone === 'warning'
                              ? 'bg-warning-container text-on-warning-container'
                              : 'bg-accent-container text-on-accent-container'
                          }`}
                        >
                          {meal.statusLabel}
                        </span>
                      </div>
                      <p className="text-[12px] leading-[16px] text-on-surface-muted">
                        {meal.shortDesc}
                      </p>
                      <span className="text-[11px] font-semibold text-primary-text tabular-nums">
                        {meal.category} · {meal.timeRange}
                      </span>
                    </div>
                  </button>
                );
              }

              return (
                <button
                  key={meal.id}
                  type="button"
                  onClick={() => navigate('booking', { bookingCategory: meal.category })}
                  className="bg-surface-card rounded-2xl overflow-hidden border border-outline shadow-sm flex flex-col text-left hover:border-primary transition-colors cursor-pointer"
                >
                  <div className="relative w-full">
                    <FoodImage
                      src={meal.imageUrl}
                      alt={meal.name}
                      className="w-full h-36 lg:h-44 object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface-card text-on-surface text-[11px] font-semibold shadow-sm">
                      {meal.category}
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-accent-container text-on-accent-container text-[11px] font-semibold shadow-sm">
                      {meal.statusLabel}
                    </span>
                  </div>
                  <div className="p-4 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-title text-[16px] leading-[22px] font-semibold text-on-surface">
                        {meal.name}
                      </h3>
                      <span className="text-[11px] font-semibold text-primary-text tabular-nums shrink-0">
                        {meal.timeRange}
                      </span>
                    </div>
                    <p className="text-[12px] leading-[16px] text-on-surface-muted">
                      {meal.fullDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </AppShell>
  );
}
