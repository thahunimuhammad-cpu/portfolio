'use client';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with real-time inventory management, payment processing, and analytics dashboard.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
      link: '#',
      stats: { users: '50K+', revenue: '$2M+' }
    },
    {
      id: 2,
      title: 'Real-Time Analytics Dashboard',
      description: 'Enterprise analytics platform with live data visualization, custom reports, and predictive analytics using machine learning.',
      technologies: ['Next.js', 'TypeScript', 'WebSocket', 'D3.js', 'Python'],
      link: '#',
      stats: { dataPoints: '1B+', latency: '<100ms' }
    },
    {
      id: 3,
      title: 'Mobile Chat Application',
      description: 'Cross-platform messaging app with end-to-end encryption, voice/video calls, and AI-powered features.',
      technologies: ['React Native', 'Firebase', 'WebRTC', 'Redux', 'Crypto.js'],
      link: '#',
      stats: { downloads: '500K+', rating: '4.8★' }
    },
    {
      id: 4,
      title: 'Cloud Infrastructure Automation',
      description: 'Infrastructure-as-Code platform for automated deployment, scaling, and monitoring of microservices.',
      technologies: ['Terraform', 'Kubernetes', 'Docker', 'Python', 'AWS'],
      link: '#',
      stats: { deployments: '10K+', uptime: '99.99%' }
    },
    {
      id: 5,
      title: 'AI Content Generator',
      description: 'AI-powered content generation tool for creating blog posts, social media content, and marketing copy.',
      technologies: ['Next.js', 'OpenAI API', 'Tailwind CSS', 'MongoDB', 'Stripe'],
      link: '#',
      stats: { content: '1M+', users: '100K+' }
    },
    {
      id: 6,
      title: 'Video Streaming Platform',
      description: 'Scalable video streaming service with adaptive bitrate, CDN optimization, and DRM protection.',
      technologies: ['HLS', 'DASH', 'Redis', 'FFmpeg', 'AWS CloudFront'],
      link: '#',
      stats: { videos: '50K+', views: '100M+' }
    },
  ];

  return (
    <section id="projects" className="py-20 sm:py-32 px-4 sm:px-8 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
            Featured Projects
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Showcase of my most impactful projects demonstrating technical excellence and problem-solving abilities
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:shadow-2xl dark:hover:shadow-slate-950/50 transition-all duration-300 hover:border-blue-400 dark:hover:border-blue-400"
            >
              {/* Project Header with gradient accent */}
              <div className="h-2 bg-gradient-to-r from-blue-500 to-cyan-400"></div>

              <div className="p-6">
                {/* Project Title */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                  {project.title}
                </h3>

                {/* Project Description */}
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-6 py-4 border-t border-b border-slate-200 dark:border-slate-700">
                  {Object.entries(project.stats).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <p className="text-sm font-bold text-blue-600 dark:text-blue-400">
                        {value}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-500 capitalize">
                        {key.replace(/([A-Z])/g, ' $1')}
                      </p>
                    </div>
                  ))}
                </div>

               

                {/* CTA Link */}
                
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">
            Want to see more of my work?
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
