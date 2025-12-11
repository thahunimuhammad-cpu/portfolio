'use client';

export default function Experience() {
  const experiences = [
    {
      role: ' Software Engineer',
      company: 'airoXlab',
      duration: '2023 - Present',
      location: 'bhakkar, Punjab, Pakistan',
      achievements: [
        'Led development of internal analytics dashboard serving 100+ employees',
        'Optimized frontend performance, reducing load time by 60%',
        'Implemented real-time data visualization with 99.99% uptime',
      ],
      technologies: ['React', 'TypeScript', 'Node.js', ],
    },
    {
      role: 'Stack Developer',
      company: 'Microsoft',
      duration: '2022 - 2023',
      location: 'bhakkar, Punjab, Pakistan',
      achievements: [
        'Designed and implemented microservices architecture',
        'Reduced infrastructure costs by 40% through optimization',
        'Achieved 95% code coverage with comprehensive testing',
      ],
      technologies: ['Node.js', 'React', ],
    },
  ];

  return (
    <section id="experience" className="py-20 sm:py-32 px-4 sm:px-8 bg-slate-50 dark:bg-slate-800 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-slate-900 dark:text-white text-center">
          Work Experience
        </h2>

        {/* Experience Cards */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-700 rounded-2xl p-8 border-l-4 border-blue-500 hover:shadow-2xl dark:hover:shadow-slate-900/50 transition-shadow duration-300"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 gap-2">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                    {exp.role}
                  </h3>
                  <p className="text-lg text-blue-600 dark:text-blue-300 font-semibold">
                    {exp.company}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
                    {exp.duration}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {exp.location}
                  </p>
                </div>
              </div>

              {/* Achievements */}
              <div className="mb-6">
                <h4 className="text-sm font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wide mb-3">
                  Key Achievements
                </h4>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-blue-500 dark:text-blue-400 mt-1 flex-shrink-0">✓</span>
                      <span className="text-slate-700 dark:text-slate-300">
                        {achievement}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 rounded-full text-xs font-medium border border-blue-200 dark:border-blue-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
