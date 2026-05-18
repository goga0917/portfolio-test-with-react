const stats = [
  { value: "300+", label: "Project Delivery" },
  { value: "8", label: "Years Experience" },
  { value: "16", label: "Awards" },
  { value: "70+", label: "Happy Clients" },
];

const Statistic = () => {
  return (
    <div id="statistic" className="max-w-[1170px] mx-auto -mt-16 relative z-10 px-4 xl:px-0">
      <div className="bg-white rounded-[30px] px-6 md:px-16 py-10 shadow-sm">
        <p className="text-center text-[#2196a6] text-lg font-semibold tracking-widest mb-8">STATISTIC</p>

        <div className="flex items-center justify-between">
          {stats.map((stat, index) => (
            <>
              <div key={stat.label} className="text-center flex-1 ">
                <h2 className="text-[#2196a6] text-4xl font-bold">{stat.value}</h2>
                <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
              </div>
              {index < stats.length - 1 && <div className="w-px h-12 bg-gray-200" />}
            </>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Statistic;
