import AdBanner, { AD_UNITS } from './AdBanner.jsx';

export default function AdSideRail({ side = 'left' }) {
  const isLeft = side === 'left';

  return (
    <aside
      aria-label={`${isLeft ? 'Left' : 'Right'} sidebar advertisement`}
      className="hidden w-[160px] shrink-0 xl:block"
    >
      <div className="sticky top-24 flex flex-col items-center gap-4">
        {isLeft ? (
          <AdBanner unit={AD_UNITS.sky160x600} />
        ) : (
          <AdBanner unit={AD_UNITS.sky160x300} />
        )}
      </div>
    </aside>
  );
}
