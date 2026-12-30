const EDUCATION = [
  {
    school: "City University of Hong Kong",
    degree: "Master’s in Business Information Systems",
    period: "Sep 2026 – Jul 2027 (Expected)",
    details: "Python, Systems Analysis and Design, Business Intelligence Systems",
  },
  {
    school: "Anhui Polytechnic University",
    degree: "Bachelor’s in International Economics and Trade",
    period: "Sep 2021 – Jul 2025",
    details: "First Prize, Anhui Provincial International Trade Skills Competition",
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="section-container w-full py-24">
      <h2 className="section-heading">Education</h2>

      <div className="grid md:grid-cols-2 gap-6 mt-10">
        {EDUCATION.map((item) => (
          <article
            key={item.school}
            className="bg-[#F6FBFF] border border-[#A6D6F5] rounded-2xl p-8 shadow-sm"
          >
            <p className="text-[#426382] text-sm">{item.period}</p>
            <h3 className="text-2xl font-bold mt-4">{item.school}</h3>
            <p className="text-xl text-[#09649E] mt-3">{item.degree}</p>
            <p className="text-[#426382] mt-4">{item.details}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;