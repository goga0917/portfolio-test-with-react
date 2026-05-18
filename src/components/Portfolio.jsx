import websiteImg from "../assets/dribbble mockup 1.png";
import productImg from "../assets/dribbble mockup 1 (1).png";
import appImg from "../assets/dribbble mockup 1 (2).png";
import dashboardImg from "../assets/dribbble mockup 1 (3).png";

const portfolio = [
  {
    id: 1,
    img: websiteImg,
    title: "Website Design",
    desc: "Our website designers have penetrated the mysteries of emotional response to color, image, and eye-tracking. Every element is geared to create maximum appeal.",
    link: "#",
  },
  {
    id: 2,
    img: productImg,
    title: "Product Design",
    desc: "Our Product designers have penetrated the mysteries of emotional response to color, image, and eye-tracking. Every element is geared to create maximum appeal.",
    link: "#",
  },
  {
    id: 3,
    img: appImg,
    title: "App Design",
    desc: "Our App designers have penetrated the mysteries of emotional response to color, image, and eye-tracking. Every element is geared to create maximum appeal.",
    link: "#",
  },
  {
    id: 4,
    img: dashboardImg,
    title: "DashBoard Design",
    desc: "Our Dashboard designers have penetrated the mysteries of emotional response to color, image, and eye-tracking. Every element is geared to create maximum appeal.",
    link: "#",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="max-w-[1170px] mx-auto py-20 px-4 xl:px-0">

      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-[#08546C] mb-4">
          Featured My Portfolio
        </h2>
        <p className="text-gray-500 max-w-[520px] mx-auto text-sm leading-relaxed">
          Explore some of my latest website projects. Non suscipit ex blandit
          vitae. Pellentesque vel urna id massa sagittis luctus Fusce iaculis.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {portfolio.map((item) => (
          <div key={item.id} className="group">
            <div className="overflow-hidden rounded-lg mb-4">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-[220px] object-cover group-hover:scale-105 transition duration-300"
              />
            </div>

            <h3 className="text-lg font-semibold text-[#08546C] mb-2">
              {item.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-3">
              {item.desc}
            </p>
            <a
              href={item.link}
              className="text-[#FFA63A] text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all duration-200"
            >
              Read Case Study <span>→</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
