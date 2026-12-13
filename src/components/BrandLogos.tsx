import { motion } from "motion/react";
import { Sparkles, ArrowRight, Award } from "lucide-react";

interface Brand {
  id: string;
  name: string;
  logoUrl: string;
}

export default function BrandLogos() {
  const brands: Brand[] = [
    {
      id: "1",
      name: "Brand One",
      logoUrl: "https://lh3.googleusercontent.com/d/1juqtd-dI5YhTDK5-ZuMoReq2apzjBkaw"
    },
    {
      id: "2",
      name: "Brand Two",
      logoUrl: "https://lh3.googleusercontent.com/d/1ubt-H2HJFPb3RWP5RtPW2suQtnbFIYI9"
    },
    {
      id: "3",
      name: "Brand Three",
      logoUrl: "https://lh3.googleusercontent.com/d/1LgJDsabSDmw-LQeROEGSDFwuaSRLH5cM"
    },
    {
      id: "4",
      name: "Brand Four",
      logoUrl: "https://lh3.googleusercontent.com/d/1NZ0cro6GWoIONOjMuX92HlZCxlrzt2rC"
    },
    {
      id: "5",
      name: "Brand Five",
      logoUrl: "https://lh3.googleusercontent.com/d/154e4-6pTpNU_5qYb2D3gQPq6ev0uE1wp"
    },
    {
      id: "6",
      name: "Brand Six",
      logoUrl: "https://lh3.googleusercontent.com/d/11LxuVWO0b_m-l0_gNkwuG8uM-OU9Ka-R"
    },
    {
      id: "7",
      name: "Brand Seven",
      logoUrl: "https://lh3.googleusercontent.com/d/1es0GFBiR3wea_wiOMTy02mTFEmyTNTc_"
    },
    {
      id: "8",
      name: "Brand Eight",
      logoUrl: "https://lh3.googleusercontent.com/d/1d4yM4j1IhcUqoXDOqyPHaTMclrsWQTVK"
    },
    {
      id: "9",
      name: "Brand Nine",
      logoUrl: "https://lh3.googleusercontent.com/d/1kE_pNxgs2KJthEY3mKTfxxhj05QhaFpL"
    },
    {
      id: "10",
      name: "Brand Ten",
      logoUrl: "https://lh3.googleusercontent.com/d/1WTfopQObx1xNKJhjEYLLiAhDRHE86Chp"
    },
    {
      id: "11",
      name: "Brand Eleven",
      logoUrl: "https://lh3.googleusercontent.com/d/1yq8hS8wD1VaWqsEtAEtK99hKwLpd_5rj"
    },
    {
      id: "12",
      name: "Brand Twelve",
      logoUrl: "https://lh3.googleusercontent.com/d/1l4ft9siyqcW1koo-rSJXqm32A8dmdCAY"
    },
    {
      id: "13",
      name: "Brand Thirteen",
      logoUrl: "https://lh3.googleusercontent.com/d/1LJCuA1lVJAKcAwSqEybqZ744DubFVgy9"
    }
  ];

  // Double the list to create a seamless infinite marquee effect
  const marqueeBrands = [...brands, ...brands, ...brands];

  return (
    <section id="brands" className="relative py-20 bg-black text-white overflow-hidden border-b border-white/5">
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gold/5 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono tracking-[0.25em] text-gold uppercase mb-3 block flex items-center justify-center gap-2">
            <Award className="w-3.5 h-3.5" /> Established Collaborations
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-white mb-3">
            Brands We've <span className="gold-text-gradient bg-clip-text text-transparent">Breathed Life Into</span>
          </h2>
          <p className="text-sm text-gray-400 font-sans">
            Delivering high-retention visual assets, commercials, and digital stories for elite brands and content creators.
          </p>
        </div>
      </div>

      {/* Interactive Infinite Marquee */}
      <div className="relative w-full py-8 bg-dark-charcoal/50 border-y border-white/5 backdrop-blur-sm overflow-hidden select-none">
        {/* Left & Right gradient masks for high-end look */}
        <div className="absolute top-0 left-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        <div className="flex w-max">
          <div className="flex gap-16 px-8 animate-marquee">
            {marqueeBrands.map((brand, idx) => (
              <div 
                key={`${brand.id}-${idx}`} 
                className="flex items-center justify-center w-36 h-20 bg-dark-charcoal/80 border border-white/10 rounded-xl p-4 transition-all duration-300 hover:border-gold/30 hover:bg-black group cursor-pointer"
              >
                <img
                  src={brand.logoUrl}
                  alt={brand.name}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain filter grayscale opacity-60 contrast-125 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out"
                  onError={(e) => {
                    // Fallback to stylized elegant text avatar if image fails to load
                    const target = e.currentTarget;
                    target.style.display = "none";
                    const parent = target.parentElement;
                    if (parent) {
                      const fallback = document.createElement("div");
                      fallback.className = "text-xs font-mono tracking-wider text-gold/60 group-hover:text-gold uppercase";
                      fallback.innerText = `BRAND ${brand.id}`;
                      parent.appendChild(fallback);
                    }
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grid statistics overlay section for design depth */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="glass-card p-5 rounded-2xl text-center border border-white/5 bg-dark-charcoal/30">
            <h4 className="font-display font-black text-2xl sm:text-3xl text-gold mb-1">13+</h4>
            <p className="text-[10px] font-mono tracking-wider text-gray-500 uppercase">Premium Partners</p>
          </div>
          <div className="glass-card p-5 rounded-2xl text-center border border-white/5 bg-dark-charcoal/30">
            <h4 className="font-display font-black text-2xl sm:text-3xl text-gold mb-1">120+</h4>
            <p className="text-[10px] font-mono tracking-wider text-gray-500 uppercase">Projects Rendered</p>
          </div>
          <div className="glass-card p-5 rounded-2xl text-center border border-white/5 bg-dark-charcoal/30">
            <h4 className="font-display font-black text-2xl sm:text-3xl text-gold mb-1">99.8%</h4>
            <p className="text-[10px] font-mono tracking-wider text-gray-500 uppercase">Client Retention</p>
          </div>
          <div className="glass-card p-5 rounded-2xl text-center border border-white/5 bg-dark-charcoal/30">
            <h4 className="font-display font-black text-2xl sm:text-3xl text-gold mb-1">15M+</h4>
            <p className="text-[10px] font-mono tracking-wider text-gray-500 uppercase">Total Impressions</p>
          </div>
        </div>
      </div>
    </section>
  );
}
