import ParallaxChapters from '../components/parallax/ParallaxChapters';
import ParallaxScene from '../components/parallax/ParallaxScene';
import MiniHeader from '../components/shared/MiniHeader';
import Seo from '../components/shared/Seo';
import useT from '../i18n/useT';

export default function ParallaxPage() {
  const t = useT();

  return (
    <div className="glass-theme dark font-body relative min-h-screen overflow-x-clip bg-(--g-bg)">
      <Seo title={t.meta.parallaxTitle} path="/parallax" noindex />
      <MiniHeader />
      <main>
        <ParallaxScene />
        <div className="relative">
          <div className="cyber-backdrop absolute!" aria-hidden="true" />
          <ParallaxChapters />
        </div>
      </main>
    </div>
  );
}
