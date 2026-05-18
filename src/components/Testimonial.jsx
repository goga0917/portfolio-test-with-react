import MusaImg from "../assets/businessman-black-suit-makes-thumb-up-sign-removebg-preview 1 (1).png";

const Testimonial = () => {
  return (
    <section id="testimonial" className="bg-[#094556] py-20">
     <div className="max-w-[1170px] mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-16 px-4 xl:px-0">

        <div className="relative w-[380px] flex-shrink-0">
          <div >
            <img
              src={MusaImg}
              alt="Mohammad Musa"
              className="w-full object-cover"
            />
          </div>
        </div>

        <div className="flex-1">

          <div className="text-[#AABFC6] text-5xl font-serif mb-6">"</div>

          <p className="text-white text-base leading-relaxed mb-4">
            Managed Services team acts like an extension of yours to expertly
            respond to any and all feedback, and scan and evaluate reviews for
            any legal concerns, profanity or slander, or any policy violations of
          </p>

          <p className="text-white text-base leading-relaxed mb-8">
            community and content. Services, analytics and reports can be
            customized by location, project or initiative.
          </p>

          <p className="text-[#AABFC6] text-sm">
            Mohammad Musa — CEO at Company
          </p>
        </div>

      </div>
    </section>
  );
};

export default Testimonial;
