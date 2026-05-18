"use client";

import Pricing from "@/components/ui/pricing-component";
import { ImageAutoSlider } from "@/components/ui/image-auto-slider";
import { ProductRevealCard } from "@/components/ui/product-reveal-card";
import TeamShowcase from "@/components/ui/team-showcase";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import { Footer } from "@/components/ui/footer-section";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function DemoOne() {
  return <Pricing />;
}

export function DemoTwo() {
  return <ImageAutoSlider />;
}

const ChevronLeft = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 18l-6-6 6-6" />
  </svg>
);

const ChevronRight = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 18l6-6-6-6" />
  </svg>
);

const ALL_SUPPLEMENTS = [
  {
    name: "Whey Chocolate Caramel",
    price: "₹3,499",
    originalPrice: "₹4,599",
    image: "/supplements/Whey chocolat caramel.jpg",
    description: "Rich chocolate caramel whey protein for rapid muscle recovery. 25g protein per scoop with zero added sugar.",
    rating: 4.9,
    reviewCount: 342,
    features: [{ title: "25g Protein", subtitle: "Per scoop" }, { title: "Zero Sugar", subtitle: "Clean gains" }],
  },
  {
    name: "Creatine Monohydrate",
    price: "₹1,299",
    originalPrice: "₹1,999",
    image: "/supplements/Creatinas - Suplementos Deportivos Colombia.jpg",
    description: "Pure micronized creatine monohydrate for strength, power, and muscle volume gains.",
    rating: 4.8,
    reviewCount: 215,
    features: [{ title: "5g Creatine", subtitle: "Clinical dose" }, { title: "Unflavored", subtitle: "Easy mix" }],
  },
  {
    name: "Bone Broth Protein",
    price: "₹2,499",
    originalPrice: "₹3,199",
    image: "/supplements/Bone Broth Protein _ Powder Pure (20 Servings).jpg",
    description: "20 servings of pure bone broth protein powder — gut-friendly, collagen-rich, and highly bioavailable.",
    rating: 4.7,
    reviewCount: 189,
    features: [{ title: "20 Servings", subtitle: "Long-lasting" }, { title: "Collagen Rich", subtitle: "Gut health" }],
  },
  {
    name: "Vanilla Whey Isolate",
    price: "₹2,999",
    originalPrice: "₹3,799",
    image: "/supplements/Vanilla.jpg",
    description: "Smooth vanilla-flavored whey isolate. Mixes instantly and tastes incredible post-workout.",
    rating: 4.8,
    reviewCount: 278,
    features: [{ title: "27g Protein", subtitle: "Per scoop" }, { title: "Instant Mix", subtitle: "No clumps" }],
  },
  {
    name: "Elements Performance",
    price: "₹3,199",
    originalPrice: "₹3,999",
    image: "/supplements/elements-performance.jpg",
    description: "Scientifically engineered performance formula with a clean, minimal ingredient profile.",
    rating: 4.9,
    reviewCount: 154,
    features: [{ title: "Science-Led", subtitle: "Clean formula" }, { title: "No Fillers", subtitle: "Transparent" }],
  },
  {
    name: "Cinnamon Roll Shake",
    price: "₹2,799",
    originalPrice: "₹3,499",
    image: "/supplements/cinnamon-roll-shake.jpg",
    description: "Limited edition cinnamon roll flavour shake — warm cinnamon, sweet icing, comfort in every sip.",
    rating: 4.9,
    reviewCount: 412,
    features: [{ title: "Limited Ed.", subtitle: "Fall special" }, { title: "24g Protein", subtitle: "Per serving" }],
  },
  {
    name: "Protein Jar Classic",
    price: "₹1,899",
    originalPrice: "₹2,499",
    image: "/supplements/Protein Jar Mockup.jpg",
    description: "Classic multi-blend protein jar — casein and whey blend for sustained muscle nourishment.",
    rating: 4.6,
    reviewCount: 198,
    features: [{ title: "Sustained", subtitle: "Slow release" }, { title: "Multi Blend", subtitle: "Casein+Whey" }],
  },
  {
    name: "Mass Gainer Pro",
    price: "₹4,199",
    originalPrice: "₹5,299",
    image: "/supplements/715IsjWa0FL._SX679_.jpg",
    description: "High-calorie mass gainer with complex carbs and premium protein for serious bulk goals.",
    rating: 4.7,
    reviewCount: 231,
    features: [{ title: "1250 kcal", subtitle: "Per serving" }, { title: "50g Protein", subtitle: "Mass builder" }],
  },
  {
    name: "Nitro Whey Boost",
    price: "₹3,799",
    originalPrice: "₹4,899",
    image: "/supplements/71fPZvKtxiL._SX679_.jpg",
    description: "Advanced nitro-charged whey formula for explosive pumps, recovery, and lean muscle growth.",
    rating: 4.8,
    reviewCount: 305,
    features: [{ title: "Nitro Blend", subtitle: "Enhanced pump" }, { title: "Fast Absorb", subtitle: "Post-workout" }],
  },
  {
    name: "Hydro Isolate X",
    price: "₹5,499",
    originalPrice: "₹6,999",
    image: "/supplements/download (2).jpg",
    description: "Hydrolyzed whey isolate for ultra-fast absorption. Ideal for elite athletes and serious trainers.",
    rating: 4.9,
    reviewCount: 167,
    features: [{ title: "Hydrolyzed", subtitle: "Ultra-fast" }, { title: "30g Protein", subtitle: "Per scoop" }],
  },
  {
    name: "Plant Protein Blend",
    price: "₹2,299",
    originalPrice: "₹2,999",
    image: "/supplements/download (4).jpg",
    description: "100% plant-based protein blend from pea, rice, and hemp. Clean, vegan, and delicious.",
    rating: 4.6,
    reviewCount: 143,
    features: [{ title: "100% Vegan", subtitle: "Plant-based" }, { title: "22g Protein", subtitle: "Per scoop" }],
  },
];

const CARDS_PER_PAGE = 3;

export function DemoThree() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);

  const totalPages = Math.ceil(ALL_SUPPLEMENTS.length / CARDS_PER_PAGE);
  const currentCards = ALL_SUPPLEMENTS.slice(page * CARDS_PER_PAGE, page * CARDS_PER_PAGE + CARDS_PER_PAGE);

  const goNext = () => {
    if (page < totalPages - 1) {
      setDirection(1);
      setPage((p) => p + 1);
    }
  };

  const goPrev = () => {
    if (page > 0) {
      setDirection(-1);
      setPage((p) => p - 1);
    }
  };

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 120 : -120, opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 280, damping: 28 } },
    exit: (dir: number) => ({ x: dir > 0 ? -120 : 120, opacity: 0, transition: { duration: 0.22 } }),
  };

  return (
    <div className="py-20 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Pro Supplements
          </h2>
          <p className="text-lg text-white/70">
            Fuel your performance with our premium line of gym supplements.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative flex items-center gap-4">
          {/* Left Arrow */}
          <button
            onClick={goPrev}
            disabled={page === 0}
            className={`hidden md:flex flex-shrink-0 w-12 h-12 rounded-full items-center justify-center border transition-all duration-300 group
              ${page === 0
                ? "border-white/10 text-white/20 cursor-not-allowed"
                : "border-orange-500/50 text-orange-400 hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:scale-110 shadow-lg shadow-orange-500/20"
              }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Cards Area */}
          <div className="flex-1 overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="flex flex-col md:flex-row items-center justify-center gap-8"
              >
                {currentCards.map((product, idx) => (
                  <ProductRevealCard key={`${page}-${idx}`} {...product} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Arrow */}
          <button
            onClick={goNext}
            disabled={page === totalPages - 1}
            className={`hidden md:flex flex-shrink-0 w-12 h-12 rounded-full items-center justify-center border transition-all duration-300 group
              ${page === totalPages - 1
                ? "border-white/10 text-white/20 cursor-not-allowed"
                : "border-orange-500/50 text-orange-400 hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:scale-110 shadow-lg shadow-orange-500/20"
              }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-3 mt-12">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > page ? 1 : -1);
                setPage(i);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${i === page ? "w-8 bg-orange-500" : "w-3 bg-white/20 hover:bg-white/40"}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function DemoFour() {
  return (
    <section
      id="trainers"
      className="w-full py-20 px-4"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-white mb-3">
            Meet Your Trainers
          </h2>
          <p className="text-white/50 text-base md:text-lg max-w-md mx-auto">
            World-class coaches dedicated to your transformation.
          </p>
        </div>

        {/* Trainer showcase */}
        <TeamShowcase />
      </div>
    </section>
  );
}

const testimonials = [
  {
    text: "IronForge revolutionized my training. The world-class equipment and motivating environment keep me pushing my limits.",
    image: "https://randomuser.me/api/portraits/women/1.jpg",
    name: "Briana Patton",
    role: "Powerlifter",
  },
  {
    text: "Joining this gym was the best decision. The customized training plans and friendly staff made my fitness journey effortless.",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    name: "Bilal Ahmed",
    role: "Fitness Enthusiast",
  },
  {
    text: "The personal trainers are exceptional, guiding me through proper form and providing ongoing assistance.",
    image: "https://randomuser.me/api/portraits/women/3.jpg",
    name: "Saman Malik",
    role: "Marathon Runner",
  },
  {
    text: "The seamless integration of group classes and open gym hours enhanced my routine. Highly recommend!",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
    name: "Omar Raza",
    role: "CrossFit Athlete",
  },
  {
    text: "The recovery zone and top-tier supplements have transformed my workflow, making my gains significantly better.",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
    name: "Zainab Hussain",
    role: "Bodybuilder",
  },
  {
    text: "The smooth sign-up process exceeded expectations. The trainers are always there to spot you when you need it.",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
    name: "Aliza Khan",
    role: "Yoga Practitioner",
  },
  {
    text: "My strength has improved drastically thanks to the well-maintained free weight section and great community.",
    image: "https://randomuser.me/api/portraits/men/7.jpg",
    name: "Farhan Siddiqui",
    role: "Gym Regular",
  },
  {
    text: "They delivered a gym experience that exceeded expectations, understanding what athletes really need to thrive.",
    image: "https://randomuser.me/api/portraits/women/8.jpg",
    name: "Sana Sheikh",
    role: "HIIT Enthusiast",
  },
  {
    text: "The 24/7 access has significantly improved my consistency. I can work out whenever it fits my schedule.",
    image: "https://randomuser.me/api/portraits/men/9.jpg",
    name: "Hassan Ali",
    role: "Night Owl Trainer",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export function DemoFive() {
  return (
    <section id="reviews" className="bg-[#0a0a0a] py-20 relative overflow-hidden">
      <div className="container z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-white mt-2 text-center">
            What our members say
          </h2>
          <p className="text-center mt-4 text-white/50 text-base md:text-lg">
            See how IronForge has transformed the lives of our athletes.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] h-[600px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={25} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={29} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={27} />
        </div>
      </div>
    </section>
  );
}

export function DemoSix() {
  return <Footer />;
}
