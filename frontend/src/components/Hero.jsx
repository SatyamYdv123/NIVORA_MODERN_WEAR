import { assets } from "../assets/frontend_assets/assets";

const Hero = () => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 min-h-[520px] bg-[#f7f7f5]">

      {/* Content */}
      <div className="flex items-center px-8 sm:px-12 lg:px-20 py-16">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-[1px] bg-black"></span>
            <p className="text-[11px] tracking-[3px] font-medium">
              NIVORA / 2026
            </p>
          </div>

          <h1 className="prata-regular text-4xl sm:text-5xl lg:text-6xl leading-tight">
            Latest
            <br />
            Arrivals
          </h1>

          <p className="text-sm text-gray-500 mt-5 max-w-sm leading-6">
            Discover modern essentials designed for everyday
            style, comfort and confidence.
          </p>

          <button className="bg-black text-white px-7 py-4 text-xs tracking-[2px] mt-8 hover:bg-[#b8895b] transition">
            SHOP NOW
          </button>
        </div>
      </div>

      {/* Image */}
      <div className="h-[420px] sm:h-auto overflow-hidden">
        <img
          src={assets.hero_img}
          alt="NIVORA Latest Arrivals"
          className="w-full h-full object-cover"
        />
      </div>

    </section>
  );
};

export default Hero;