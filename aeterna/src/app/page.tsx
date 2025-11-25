import HeroSection from '@/components/HeroSection/HeroSection';
import Philosophy from '@/components/Philosophy/Philosophy';
import DetailsGallery from '@/components/DetailsGallery/DetailsGallery';
import OlfactoryPyramid from '@/components/OlfactoryPyramid/OlfactoryPyramid';
import PurchaseBlock from '@/components/PurchaseBlock/PurchaseBlock';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <Philosophy />
      <DetailsGallery />
      <OlfactoryPyramid />
      <PurchaseBlock />
    </main>
  );
}
