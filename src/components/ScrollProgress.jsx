import { useScrollProgress } from '../hooks/useScrollProgress';

export default function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-px">
      <div
        className="h-full origin-left bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
