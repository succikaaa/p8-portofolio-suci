import { Link } from 'react-router-dom'; // TAMBAHKAN INI
import ProjectCard from '../components/ProjectCard';

function Projects() {
  const projectsData = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Platform belanja online lengkap dengan sistem cart, payment gateway, dan dashboard admin untuk mengelola produk dan pesanan.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "#",
      category: "Web App"
    },
    {
      id: 2,
      title: "Weather Forecast App",
      description: "Aplikasi cuaca realtime dengan prediksi 7 hari ke depan menggunakan API dari OpenWeatherMap dengan UI yang interaktif.",
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&q=80",
      technologies: ["React", "OpenWeather API", "Chart.js"],
      link: "#",
      category: "Mobile App"
    },
    {
      id: 3,
      title: "Task Management System",
      description: "Aplikasi manajemen tugas dengan fitur CRUD, drag & drop, kategori, deadline reminder, dan kolaborasi tim.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
      technologies: ["React", "Firebase", "Tailwind CSS"],
      link: "#",
      category: "Web App"
    },
    {
      id: 4,
      title: "Portfolio Website",
      description: "Website portfolio personal dengan animasi modern, dark mode, dan fully responsive untuk showcase projects dan skills.",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
      technologies: ["React", "Tailwind CSS", "Framer Motion"],
      link: "#",
      category: "Website"
    },
    {
      id: 5,
      title: "Restaurant Booking App",
      description: "Aplikasi reservasi restoran dengan fitur booking meja, menu digital, rating & review, dan notifikasi konfirmasi.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
      technologies: ["React Native", "Express", "PostgreSQL"],
      link: "#",
      category: "Mobile App"
    },
    {
      id: 6,
      title: "Blog CMS Dashboard",
      description: "Content Management System untuk blog dengan rich text editor, media library, SEO optimization, dan analytics dashboard.",
      image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",
      technologies: ["Next.js", "Prisma", "MySQL"],
      link: "#",
      category: "Web App"
    }
  ];

  return (
    <div className="bg-[#F9F2ED] min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#313131] to-[#C67C4E] text-white py-20 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            My Projects
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Berikut adalah collection project yang telah saya kerjakan dengan 
            berbagai teknologi modern dan creative solutions
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mt-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-4xl font-bold text-[#EDD6C8]">6+</div>
              <div className="text-sm text-gray-300 mt-2">Projects Completed</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-4xl font-bold text-[#EDD6C8]">10+</div>
              <div className="text-sm text-gray-300 mt-2">Technologies Used</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-4xl font-bold text-[#EDD6C8]">100%</div>
              <div className="text-sm text-gray-300 mt-2">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectsData.map((project, index) => (
              <ProjectCard 
                key={project.id}
                title={project.title}
                description={project.description}
                image={project.image}
                technologies={project.technologies}
                link={project.link}
                category={project.category}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-[#313131] mb-6">
            Interested in Working Together?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            I'm always open to discussing new projects and creative ideas.
          </p>
          {/* PERBAIKAN: Ganti <a> jadi <Link> */}
          <Link 
            to="/contact"
            className="inline-block bg-[#C67C4E] text-white px-10 py-4 rounded-full 
                     font-semibold hover:bg-[#313131] transition-all transform hover:scale-105 
                     shadow-xl text-lg"
          >
            Let's Talk
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Projects;