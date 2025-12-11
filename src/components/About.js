'use client';

export default function About() {
  const technologies = [
    { category: 'Frontend', skills: ['React', 'Next.js', 'JavaScript', 'Tailwind CSS', ] },
    { category: 'Backend', skills: ['Node.js', 'Python', 'PostgreSQL',]},
  ];

  return (
    <section id="about" className="py-20 sm:py-32 px-4 sm:px-8 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-slate-900 dark:text-white text-center">
          About Me
        </h2>

        {/* Professional Summary */}
        <div className="mb-16 bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700">
          <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
            I'm a Full-Stack Developer with a passion for building enterprise-scale applications that solve real-world problems. With experience at industry leaders like Microsoft and currently at Meta, I've honed my skills in creating high-performance, scalable web solutions.
          </p>
          <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
            My expertise spans across modern frontend frameworks and robust backend systems, with a strong focus on clean code, performance optimization, and user experience. I thrive in collaborative environments where innovation and technical excellence are paramount.
          </p>
        </div>

        {/* Technologies Grid */}
        <h3 className="text-2xl sm:text-3xl font-bold mb-8 text-slate-900 dark:text-white">
          Technical Skills
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-750 p-6 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-lg dark:hover:shadow-slate-950/50 transition-shadow duration-300"
            >
              <h4 className="text-xl font-bold text-slate-900 dark:text-blue-300 mb-4">
                {tech.category}
              </h4>
              <div className="flex flex-wrap gap-3">
                {tech.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium border border-blue-200 dark:border-blue-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Key Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-700">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-300 mb-2">1</div>
            <p className="text-slate-700 dark:text-slate-300 font-semibold">Years Experience</p>
          </div>
          <div className="text-center p-6 bg-cyan-50 dark:bg-cyan-900/20 rounded-xl border border-cyan-200 dark:border-cyan-700">
            <div className="text-3xl font-bold text-cyan-600 dark:text-cyan-300 mb-2">3</div>
            <p className="text-slate-700 dark:text-slate-300 font-semibold">Projects Completed</p>
          </div>
          <div className="text-center p-6 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-200 dark:border-purple-700">
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-300 mb-2">100%</div>
            <p className="text-slate-700 dark:text-slate-300 font-semibold">Client Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
}
