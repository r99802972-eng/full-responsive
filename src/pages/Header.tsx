import { useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import logo from '../assets/logo.png';
import backgroundImage from '../assets/background.jpg';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Refs for animation targets
  const logoContainerRef = useRef(null);
  const logoRef = useRef(null);
  const backgroundRef = useRef(null);
  const backgroundOverlayRef = useRef(null);
  const headerRef = useRef(null);
  const leftNavRef = useRef(null);
  const rightNavRef = useRef(null);
  const heroSectionRef = useRef(null);
  const fixedLogoRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set(headerRef.current, { 
        backgroundColor: 'rgba(255, 255, 255, 0)',
        boxShadow: 'none',
      });
      
      gsap.set(fixedLogoRef.current, {
        opacity: 0,
      });
      
      // Navigation starts FROM LOGO CENTER (hidden inside logo)
      gsap.set([leftNavRef.current, rightNavRef.current], {
        opacity: 0,
      });

      // Create smooth scroll-linked timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroSectionRef.current,
          start: 'top top',
          end: '+=180%', // Tighter scroll distance to match animation
          scrub: 1.5, // Faster scrub for quicker animation completion
          pin: true,
          pinSpacing: false, // No extra space - next section appears immediately
        },
      });

      // Phase 1: Background scrolls up AND fades
      tl.to(backgroundRef.current, {
        y: -window.innerHeight,
        opacity: 0,
        ease: 'power1.inOut',
        duration: 2,
      }, 0);

      tl.to(backgroundOverlayRef.current, {
        opacity: 0,
        ease: 'power1.inOut',
        duration: 2,
      }, 0);

      // Phase 2: Center logo shrinks and moves up SIMULTANEOUSLY
      tl.to(logoContainerRef.current, {
        scale: 0.35,
        y: () => -window.innerHeight * 0.42,
        ease: 'power1.inOut',
        duration: 2,
      }, 0);

      // Phase 3: Logo settles
      tl.to(logoContainerRef.current, {
        scale: 0.20,
        y: () => -window.innerHeight * 0.42,
        ease: 'power1.out',
        duration: 0.2,
      }, 2);

      // Phase 3.5: Header background becomes white
      tl.to(headerRef.current, {
        backgroundColor: 'rgba(255, 255, 255, 1)',
        duration: 0.3,
      }, 2);

      // Phase 4: Center logo fades out
      tl.to(logoContainerRef.current, {
        opacity: 0,
        duration: 0.3,
      }, 2.2);

      // Phase 5: Fixed logo appears at top
      tl.to(fixedLogoRef.current, {
        opacity: 1,
        duration: 0.3,
      }, 2.4);

      // Phase 6: Navigation emerges FROM LOGO
      // Left nav appears and moves left FROM logo center
      tl.fromTo(leftNavRef.current,
        {
          x: 0, // Start at logo center
          opacity: 0,
        },
        {
          x: -250, // Move to left
          opacity: 1,
          ease: 'power2.out',
          duration: 0.8,
        }, 2.6);

      // Right nav appears and moves right FROM logo center
      tl.fromTo(rightNavRef.current,
        {
          x: 0, // Start at logo center
          opacity: 0,
        },
        {
          x: 250, // Move to right
          opacity: 1,
          ease: 'power2.out',
          duration: 0.8,
        }, 2.6);

    }, heroSectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Fixed Header */}
      <div
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-50 py-3 md:py-4 transition-all duration-300"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-center relative">
            {/* Left Navigation - Emerges from logo, moves left */}
            <div 
              ref={leftNavRef} 
              className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-4 lg:gap-6"
              style={{ position: 'absolute' }}
            >
              <a
                href="#home"
                className="text-gray-800 hover:text-[#BCBF4F] font-[500] transition-colors text-sm lg:text-base whitespace-nowrap"
              >
                Home
              </a>
              <a
                href="#analytics"
                className="text-gray-800 hover:text-[#BCBF4F] font-[500] transition-colors text-sm lg:text-base whitespace-nowrap"
              >
                Analytics
              </a>
            </div>

            {/* Center Logo - FIXED, doesn't move */}
            <div 
              ref={fixedLogoRef}
              className="w-32 md:w-40 lg:w-48 flex items-center justify-center"
            >
              <img
                src={logo}
                alt="NuHelixRE"
                className="h-10 md:h-12 lg:h-14 w-auto object-contain"
              />
            </div>

            {/* Right Navigation - Emerges from logo, moves right */}
            <div 
              ref={rightNavRef} 
              className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-4 lg:gap-6"
              style={{ position: 'absolute' }}
            >
              <a
                href="#services"
                className="text-gray-800 hover:text-[#BCBF4F] font-[500] transition-colors text-sm lg:text-base whitespace-nowrap"
              >
                Services
              </a>
              <a
                href="#contact"
                className="px-6 py-2.5 rounded-full text-gray-800 font-[500] transition-colors text-sm lg:text-base border border-transparent hover:border-gray-200 whitespace-nowrap"
              >
                Contact Us
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden absolute right-4"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-6 h-6 text-gray-800" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white md:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            <button
              className="absolute top-6 right-6"
              onClick={() => setMobileMenuOpen(false)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <a
              href="#home"
              className="text-2xl text-gray-800 hover:text-[#BCBF4F] font-[500] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </a>
            <a
              href="#analytics"
              className="text-2xl text-gray-800 hover:text-[#BCBF4F] font-[500] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Analytics
            </a>
            <a
              href="#services"
              className="text-2xl text-gray-800 hover:text-[#BCBF4F] font-[500] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </a>
            <a
              href="#contact"
              className="px-8 py-3 rounded-full text-gray-800 font-[500] transition-colors text-xl border border-transparent hover:border-gray-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact Us
            </a>
          </div>
        </div>
      )}

      {/* Hero Section with Animated Logo */}
      <div ref={heroSectionRef} className="relative h-screen w-full overflow-hidden">
        {/* Background Image */}
        <div
          ref={backgroundRef}
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{
            backgroundImage: `url(${backgroundImage})`,
          }}
        >
          <div 
            ref={backgroundOverlayRef}
            className="absolute inset-0" 
          />
        </div>

        {/* Centered Logo Container - This animates up then disappears */}
        <div className="relative h-full flex items-center justify-center">
          <div ref={logoContainerRef} className="text-center w-full px-4 will-change-transform">
            <img
              ref={logoRef}
              src={logo}
              alt="NuHelixRE"
              className="w-full max-w-xl sm:max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
