import mainImg from "../assets/businessman-black-suit-makes-thumb-up-sign-removebg-preview 1.png";

const Hero = () => {
  return (
  <div id="home" className="max-w-[1170px] mx-auto flex flex-col-reverse md:flex-row items-center justify-between py-10 px-4 xl:px-0 gap-8">

      <div className="max-w-[540px] flex flex-col gap-6">
        <span className="w-[195px] text-center px-6 py-4 text-white bg-[#145E76] rounded-[25px]">
          Hey, I'm Musa
        </span>

        <h1 className="text-[64px] font-bold text-white leading-tight">
          Building Digital Products, Brands & Experience.
        </h1>

        <p className="text-[#B6CDD4] text-base mt-4">
          A Product Design and Visual Designer in SF. I'm Specialize in UI/UX,
          Responsive web design, and visual Development.
        </p>

        <div className="flex gap-4 mt-6">
          <button className="bg-[#FFA63A] hover:opacity-90 text-white text-base px-8 py-3 rounded-[25px] transition duration-300">
            Hire Me
          </button>
          <button className="bg-transparent border border-white/30 hover:bg-[#145E76] text-[#B6CDD4] text-base px-8 py-3 rounded-[25px] transition duration-300">
            My Work
          </button>
        </div>
      </div>


      <div className="max-w-[590px]">
        <img src={mainImg} alt="Main Image" className="w-full object-contain" />
      </div>
    </div>
  );
};

export default Hero;
