import { useEffect } from 'react';

function App() {
  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector('.navbar');
      if (window.scrollY > 50) {
        navbar.classList.add('bg-white', 'shadow-lg');
      } else {
        navbar.classList.remove('bg-white', 'shadow-lg');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="navbar fixed top-0 w-full bg-white bg-opacity-95 backdrop-blur-sm z-50 py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-gray-800">Portfolio</div>
          <ul className="hidden md:flex space-x-8">
            <li><a href="#hero" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Home</a></li>
            <li><a href="#about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">About</a></li>
            <li><a href="#experience" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Experience</a></li>
            <li><a href="#education" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Education</a></li>
            <li><a href="#skills" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Skills</a></li>
            <li><a href="#projects" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Projects</a></li>
            <li><a href="#contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="text-center text-white z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
            Hi, I'm <span className="bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">Ntokozo Gregory Mqaise</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 animate-fade-in-up animation-delay-200">
            Full Stack Developer & Software Engineer
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
            <a href="#projects" className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg">
              View My Work
            </a>
            <a href="#contact" className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-all transform hover:scale-105">
              Get In Touch
            </a>
          </div>
        </div>
        {/* Floating shapes */}
        <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-white bg-opacity-10 rounded-full animate-bounce"></div>
        <div className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-white bg-opacity-10 rounded-full animate-bounce animation-delay-1000"></div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Software Developer with 4+ years of experience in backend and frontend development, building web, mobile, and
                desktop applications. Strong background in C#, Java, ASP.NET, React, and Android development, with hands-on
                experience in database design, cloud services, system integration, and migration.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Proven ability to translate technical requirements into practical solutions across education and business environments.
                Passionate about creating innovative solutions and continuously learning new technologies.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-semibold">Problem Solver</div>
                <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold">Team Player</div>
                <div className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full font-semibold">Innovative Thinker</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white p-6 rounded-lg text-center">
                <h3 className="text-3xl font-bold mb-2">4+</h3>
                <p className="text-sm opacity-90">Years Experience</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-teal-600 text-white p-6 rounded-lg text-center">
                <h3 className="text-3xl font-bold mb-2">15+</h3>
                <p className="text-sm opacity-90">Projects Completed</p>
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-red-600 text-white p-6 rounded-lg text-center">
                <h3 className="text-3xl font-bold mb-2">100%</h3>
                <p className="text-sm opacity-90">Client Satisfaction</p>
              </div>
              <div className="bg-gradient-to-br from-pink-500 to-rose-600 text-white p-6 rounded-lg text-center">
                <h3 className="text-3xl font-bold mb-2">24/7</h3>
                <p className="text-sm opacity-90">Technical Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">Work Experience</h2>
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-800">CR Educator | IT Specialist</h3>
                <span className="text-blue-600 font-semibold">May 2023 - Feb 2026</span>
              </div>
              <p className="text-gray-600 mb-2">Bay Primary School, Richards Bay, KwaZulu-Natal</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Developed internal tools and applications to support educational workflows</li>
                <li>Worked with database-driven systems and reporting solutions</li>
                <li>Supported authentication, user management, and access control in applications</li>
                <li>Provided technical support and documentation for staff and systems</li>
                <li>Collaborated with teams to gather requirements and deliver practical solutions</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-800">Full-Stack Developer</h3>
                <span className="text-blue-600 font-semibold">November 2021 - March 2023</span>
              </div>
              <p className="text-gray-600 mb-2">Mi-Konnect, Midrand, Johannesburg</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Developed and maintained custom web applications using C#, ASP.NET, JavaScript, and SQL Server</li>
                <li>Designed and optimized MySQL and SQL Server databases for performance and data integrity</li>
                <li>Built RESTful APIs and integrated third-party systems</li>
                <li>Used Git in Agile teams to deliver scalable solutions</li>
                <li>Collaborated with cross-functional teams to deliver high-quality software products</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-800">Data Capture | Office Assistant</h3>
                <span className="text-blue-600 font-semibold">November 2019 - March 2020</span>
              </div>
              <p className="text-gray-600 mb-2">Standard Corp Group, Woodmead, Sandton</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Maintained structured datasets ensuring data accuracy and consistency</li>
                <li>Assisted with IT and administrative support tasks</li>
                <li>Provided technical support for office systems and applications</li>
                <li>Contributed to process improvements and system optimizations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">Education</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Postgraduate Diploma in Information and Communication Technology</h3>
              <p className="text-blue-600 font-semibold mb-4">University of Mpumalanga, Mbombela (In Progress)</p>
              <p className="text-gray-700 mb-4">NQF Level 8 - Advanced studies in ICT</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Advanced coursework in Information Technology and Communication</li>
                <li>Focus on emerging technologies and industry applications</li>
                <li>Research-oriented program with practical implementations</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Bachelor of Computer and Information Sciences in Application Development</h3>
              <p className="text-blue-600 font-semibold mb-4">Varsity College, Waterfall, Midrand (May 2023)</p>
              <p className="text-gray-700 mb-4">NQF Level 7, 360 Credits, SAQA ID 97600</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Comprehensive study in software development and application design</li>
                <li>Courses: Programming, Databases, System Analysis, Cloud Development</li>
                <li>Work Integrated Learning and Industry Projects</li>
                <li>Achieved multiple distinctions in programming and technical modules</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Higher Certificate in Information Technology in Support Services</h3>
              <p className="text-blue-600 font-semibold mb-4">Varsity College, Waterfall, Midrand (June 2022)</p>
              <p className="text-gray-700 mb-4">Foundation qualification in IT support and services</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>IT Professional Practice and Technical Support</li>
                <li>Network Engineering and System Administration</li>
                <li>Programming Logic and Software Development Fundamentals</li>
                <li>Awarded at IIE Congregation - June 2022</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">National Senior Certificate (Matric)</h3>
              <p className="text-blue-600 font-semibold mb-4">High School, South Africa (2019)</p>
              <p className="text-gray-700 mb-4">Completed with Bachelor's pass requirement</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Mathematics and Physical Science focus</li>
                <li>English Home Language proficiency</li>
                <li>Additional subjects including Computer Applications Technology</li>
                <li>Foundation for tertiary education in Technology field</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">Skills & Technologies</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Programming Languages</h3>
              <div className="flex flex-wrap gap-3">
                {['Java', 'C#', 'Flutter', 'React', 'React Native', 'JavaScript', 'Python', 'SQL'].map(skill => (
                  <span key={skill} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Databases & Cloud</h3>
              <div className="flex flex-wrap gap-3">
                {['SQL Server', 'MySQL', 'PostgreSQL', 'Oracle', 'MongoDB', 'Firebase', 'Azure', 'AWS', 'Google Cloud'].map(skill => (
                  <span key={skill} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Frameworks & Tools</h3>
              <div className="flex flex-wrap gap-3">
                {['ASP.NET', 'Spring Boot', '.NET Core', 'Angular', 'Node.js', 'Git', 'Docker', 'Linux', 'Figma', 'Adobe XD'].map(skill => (
                  <span key={skill} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-12 text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Professional Skills</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['Problem Solving', 'Communication', 'Teamwork', 'Time Management', 'Adaptability', 'Critical Thinking', 'Leadership', 'Self-Motivation'].map(skill => (
                <span key={skill} className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">Featured Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white text-4xl">🎓</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Univision</h3>
                <p className="text-gray-600 mb-4">Developed an application to help high-school students choose and register to universities. Streamlines the university selection process with personalized recommendations.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">React</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Node.js</span>
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">MongoDB</span>
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">Express</span>
                </div>
                <div className="flex gap-4">
                  <a href="https://github.com/GregMQ21" className="text-blue-600 hover:text-blue-800 font-medium">GitHub</a>
                  <a href="#" className="text-gray-600 hover:text-gray-800 font-medium">Live Demo</a>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="h-48 bg-gradient-to-r from-green-500 to-teal-600 flex items-center justify-center">
                <span className="text-white text-4xl">🤖</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">IoT & Robotics Projects</h3>
                <p className="text-gray-600 mb-4">Collection of IoT projects including Arduino-based robot, smart water monitoring system with pH/temperature sensors, and ML-powered security camera system.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Arduino</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">ESP32</span>
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">Python</span>
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">Machine Learning</span>
                </div>
                <div className="flex gap-4">
                  <a href="https://github.com/GregMQ21" className="text-blue-600 hover:text-blue-800 font-medium">GitHub</a>
                  <a href="#" className="text-gray-600 hover:text-gray-800 font-medium">View Details</a>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="h-48 bg-gradient-to-r from-orange-500 to-red-600 flex items-center justify-center">
                <span className="text-white text-4xl">🏢</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">NGO & Business Web Applications</h3>
                <p className="text-gray-600 mb-4">Developed various web applications for NGOs and private companies. Co-founded a development company delivering tailored website and application solutions.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">ASP.NET</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">C#</span>
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">SQL Server</span>
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">JavaScript</span>
                </div>
                <div className="flex gap-4">
                  <a href="https://github.com/GregMQ21" className="text-blue-600 hover:text-blue-800 font-medium">GitHub</a>
                  <a href="#" className="text-gray-600 hover:text-gray-800 font-medium">Portfolio</a>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="h-48 bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center">
                <span className="text-white text-4xl">🔧</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Vehicle Maintenance Tool</h3>
                <p className="text-gray-600 mb-4">Machine learning-powered application that diagnoses vehicle issues using exhaust analysis, engine codes, and comprehensive vehicle database.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Python</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Machine Learning</span>
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">Data Analysis</span>
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">IoT Sensors</span>
                </div>
                <div className="flex gap-4">
                  <a href="https://github.com/GregMQ21" className="text-blue-600 hover:text-blue-800 font-medium">GitHub</a>
                  <a href="#" className="text-gray-600 hover:text-gray-800 font-medium">Demo</a>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="h-48 bg-gradient-to-r from-indigo-500 to-blue-600 flex items-center justify-center">
                <span className="text-white text-4xl">🏥</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Hospital Management System</h3>
                <p className="text-gray-600 mb-4">Integrated network and application system for hospital management. Includes patient records, appointment scheduling, and administrative workflows.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">C#</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">ASP.NET</span>
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">SQL Server</span>
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">REST APIs</span>
                </div>
                <div className="flex gap-4">
                  <a href="https://github.com/GregMQ21" className="text-blue-600 hover:text-blue-800 font-medium">GitHub</a>
                  <a href="#" className="text-gray-600 hover:text-gray-800 font-medium">Case Study</a>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="h-48 bg-gradient-to-r from-teal-500 to-cyan-600 flex items-center justify-center">
                <span className="text-white text-4xl">📚</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Educational Tools & Applications</h3>
                <p className="text-gray-600 mb-4">Custom educational software and tools developed for schools and learning institutions. Includes student management systems and interactive learning platforms.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">React</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Node.js</span>
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">MongoDB</span>
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">Express</span>
                </div>
                <div className="flex gap-4">
                  <a href="https://github.com/GregMQ21" className="text-blue-600 hover:text-blue-800 font-medium">GitHub</a>
                  <a href="#" className="text-gray-600 hover:text-gray-800 font-medium">View Projects</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">Get In Touch</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Let's Connect</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                I'm always interested in new opportunities and exciting projects. Whether you have a question,
                want to collaborate, or just want to say hi, feel free to reach out!
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Email</p>
                    <p className="text-gray-600">gregorymqaise@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-green-100 p-3 rounded-full mr-4">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Phone</p>
                    <p className="text-gray-600">+27 79 957 7483</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-purple-100 p-3 rounded-full mr-4">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Location</p>
                    <p className="text-gray-600">Johannesburg, Gauteng, South Africa</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <a href="https://github.com/GregMQ21" className="bg-gray-800 text-white p-3 rounded-full hover:bg-gray-900 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                <a href="https://linkedin.com/in/ntokozo-mqaise-119a5b26" className="bg-blue-700 text-white p-3 rounded-full hover:bg-blue-800 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="#" className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <form>
                <div className="mb-6">
                  <label className="block text-gray-700 font-semibold mb-2">Name</label>
                  <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Your Name" />
                </div>
                <div className="mb-6">
                  <label className="block text-gray-700 font-semibold mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="your@email.com" />
                </div>
                <div className="mb-6">
                  <label className="block text-gray-700 font-semibold mb-2">Subject</label>
                  <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Subject" />
                </div>
                <div className="mb-6">
                  <label className="block text-gray-700 font-semibold mb-2">Message</label>
                  <textarea rows="5" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Your message..."></textarea>
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">&copy; 2024 Ntokozo Gregory Mqaise. All rights reserved.</p>
          <div className="mt-4 flex justify-center gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
