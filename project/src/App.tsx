import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CartProvider } from './lib/cart';
import { SplashScreen } from './components/SplashScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/sections/Hero';
import { TrustedBrands } from './components/sections/TrustedBrands';
import { BatteryCategories } from './components/sections/BatteryCategories';
import { UPSSolutions, InverterSolutions } from './components/sections/Solutions';
import { FeaturedProducts } from './components/sections/FeaturedProducts';
import { EmergencyService } from './components/sections/EmergencyService';
import { AutoElectricalServices } from './components/sections/AutoElectricalServices';
import { AutoElectricalParts } from './components/sections/AutoElectricalParts';
import { ShopBatteries } from './components/sections/ShopBatteries';
import { BatteryFinder } from './components/sections/BatteryFinder';
import { UPSFinder } from './components/sections/UPSFinder';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { Advisor } from './components/sections/Advisor';
import { Reviews } from './components/sections/Reviews';
import { Gallery } from './components/sections/Gallery';
import { FAQ } from './components/sections/FAQ';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { CartDrawer } from './components/CartDrawer';

export default function App() {
  const [splashDone, setSplashDone] = useState(false);

  useEffect(() => {
    if (splashDone) {
      document.body.style.overflow = 'auto';
    } else {
      document.body.style.overflow = 'hidden';
    }
  }, [splashDone]);

  return (
    <CartProvider>
      <SplashScreen onDone={() => setSplashDone(true)} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: splashDone ? 1 : 0 }}
        transition={{ duration: 0.8 }}
      >
        <Navbar />
        <main>
          <Hero />
          <TrustedBrands />
          <BatteryCategories />
          <UPSSolutions />
          <InverterSolutions />
          <FeaturedProducts />
          <EmergencyService />
          <AutoElectricalServices />
          <AutoElectricalParts />
          <ShopBatteries />
          <BatteryFinder />
          <UPSFinder />
          <WhyChooseUs />
          <Advisor />
          <Reviews />
          <Gallery />
          <FAQ />
          <Contact />
        </main>
        <Footer />
        <FloatingActions />
        <CartDrawer />
      </motion.div>
    </CartProvider>
  );
}
