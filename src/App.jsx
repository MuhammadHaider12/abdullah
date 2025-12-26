// App.jsx
import React, { useRef, useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { PlayCircle, Film, Camera, Edit, CheckCircle, Star, Award, Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube, ChevronRight, Calendar, Clock, Users } from 'lucide-react';
import './App.css';
import profilePhoto from './assets/dp.jpg';
function App() {
  const [selectedWork, setSelectedWork] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: ''
  });
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sections = {
    home: useRef(null),
    portfolio: useRef(null),
    services: useRef(null),
    about: useRef(null),
    testimonials: useRef(null),
    contact: useRef(null)
  };

  const scrollToSection = (section) => {
    sections[section].current?.scrollIntoView({ behavior: 'smooth' });
  };

  const editorInfo = {
    name: "Abdullah Sardar",
    title: "Creative Video Editor & Motion Designer",
    tagline: "Transforming visions into compelling visual stories",
    bio: "Award-winning video editor with 8+ years of experience creating stunning visual content for brands, YouTubers, and film projects. Specializing in cinematic editing, color grading, and motion graphics.",
    email: "haiderch6600@gmail.com",
    phone: "0312-0301478",
    location: "Faisalabad, Pakistan",
    social: {
      youtube: "https://youtube.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com"
    },
    // Editor's profile picture
    profileImage: profilePhoto
  };

  const services = [
    {
      id: 1,
      title: "Video Editing",
      description: "Professional editing for commercials, social media, YouTube, and documentaries",
      price: "$75/hour",
      icon: <Film size={32} />,
      features: ["4K/8K Editing", "Multi-cam Sync", "Sound Design", "Transitions"]
    },
    {
      id: 2,
      title: "Color Grading",
      description: "Cinematic color correction and grading to enhance visual storytelling",
      price: "$60/hour",
      icon: <Camera size={32} />,
      features: ["DaVinci Resolve", "LUT Creation", "Scene Matching", "HDR Grading"]
    },
    {
      id: 3,
      title: "Motion Graphics",
      description: "Animated graphics, titles, and visual effects for dynamic content",
      price: "$90/hour",
      icon: <Edit size={32} />,
      features: ["After Effects", "2D/3D Animation", "Typography", "VFX"]
    },
    {
      id: 4,
      title: "Complete Package",
      description: "End-to-end video production from concept to final delivery",
      price: "Custom Quote",
      icon: <Award size={32} />,
      features: ["Full Production", "Storyboarding", "Editing & Grading", "Delivery"]
    }
  ];

  const portfolioItems = [
    {
      id: 1,
      title: "Tech Product Launch",
      client: "Nexus Tech",
      category: "Commercial",
      duration: "1:30",
      thumbnail: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      videoUrl: "#",
      description: "Cinematic product launch video with dynamic motion graphics"
    },
    {
      id: 2,
      title: "Travel Documentary",
      client: "Wanderlust Films",
      category: "Documentary",
      duration: "5:20",
      thumbnail: "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      videoUrl: "#",
      description: "Breathtaking travel documentary showcasing Iceland's landscapes"
    },
    {
      id: 3,
      title: "Fitness Brand Campaign",
      client: "Elevate Fitness",
      category: "Social Media",
      duration: "0:45",
      thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      videoUrl: "#",
      description: "Energetic social media campaign with fast-paced editing"
    },
    {
      id: 4,
      title: "Music Video",
      client: "Aria Records",
      category: "Music",
      duration: "3:45",
      thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      videoUrl: "#",
      description: "Artistic music video with creative visual effects"
    },
    {
      id: 5,
      title: "Corporate Brand Film",
      client: "Horizon Inc.",
      category: "Corporate",
      duration: "2:15",
      thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      videoUrl: "#",
      description: "Corporate brand story with elegant motion graphics"
    },
    {
      id: 6,
      title: "Short Film",
      client: "Indie Cinema Collective",
      category: "Film",
      duration: "8:30",
      thumbnail: "https://images.unsplash.com/photo-1489599809516-9827b6d1cf13?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      videoUrl: "#",
      description: "Award-winning short film with cinematic storytelling"
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Jessica Miller",
      role: "Marketing Director, Nexus Tech",
      text: "Marcus transformed our product launch video into a cinematic masterpiece. His attention to detail and creative vision exceeded all expectations.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 2,
      name: "Alex Chen",
      role: "Content Creator (2M Subscribers)",
      text: "Working with Marcus elevated my YouTube channel's production quality. His editing style perfectly captures my brand's energy and aesthetic.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 3,
      name: "Sarah Johnson",
      role: "Producer, Wanderlust Films",
      text: "The documentary Marcus edited for us won Best Cinematography at the Travel Film Festival. His color grading brought Iceland to life.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
    }
  ];

  const stats = [
    { value: "250+", label: "Projects Completed", icon: <Film size={24} /> },
    { value: "50+", label: "Happy Clients", icon: <Users size={24} /> },
    { value: "8+", label: "Years Experience", icon: <Calendar size={24} /> },
    { value: "1200+", label: "Hours Edited", icon: <Clock size={24} /> }
  ];

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! I\'ll get back to you within 24 hours.');
    setFormData({ name: '', email: '', projectType: '', message: '' });
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="App">
      {/* Navigation */}
      <nav className={`navbar navbar-expand-lg navbar-dark fixed-top ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <a className="navbar-brand" href="#">
            <Film size={28} className="me-2" />
            <span className="brand-text">Abdullah Sardar</span>
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <button className="nav-link" onClick={() => scrollToSection('home')}>Home</button>
              </li>
              <li className="nav-item">
                <button className="nav-link" onClick={() => scrollToSection('portfolio')}>Portfolio</button>
              </li>
              <li className="nav-item">
                <button className="nav-link" onClick={() => scrollToSection('services')}>Services</button>
              </li>
              <li className="nav-item">
                <button className="nav-link" onClick={() => scrollToSection('about')}>About</button>
              </li>
              <li className="nav-item">
                <button className="nav-link" onClick={() => scrollToSection('testimonials')}>Testimonials</button>
              </li>
              <li className="nav-item">
                <button className="nav-link" onClick={() => scrollToSection('contact')}>Contact</button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section with Editor's Picture */}
      <section ref={sections.home} className="hero-section vh-100 d-flex align-items-center">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="profile-display d-flex align-items-center mb-4">
                <div className="profile-image-container me-4">
                  <img 
                    src={editorInfo.profileImage} 
                    alt={editorInfo.name} 
                    className="profile-image rounded-circle"
                  />
                  <div className="online-status"></div>
                </div>
                <div>
                  <h1 className="display-3 fw-bold mb-2">{editorInfo.name}</h1>
                  <h2 className="display-6 text-primary mb-0">{editorInfo.title}</h2>
                </div>
              </div>
              <p className="lead mb-5">{editorInfo.tagline}</p>
              
              <div className="hero-stats bg-dark p-4 rounded-3 mb-4">
                <div className="row text-center">
                  {stats.map((stat, index) => (
                    <div key={index} className="col-6 col-md-3 mb-3 mb-md-0">
                      <div className="d-flex flex-column align-items-center">
                        <div className="stat-icon mb-2 text-primary">
                          {stat.icon}
                        </div>
                        <div className="display-6 fw-bold">{stat.value}</div>
                        <div className="text-light small">{stat.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="d-flex gap-3 mt-4">
                <button className="btn btn-primary btn-lg px-4" onClick={() => scrollToSection('portfolio')}>
                  View My Work <ChevronRight size={20} />
                </button>
                <button className="btn btn-outline-light btn-lg px-4" onClick={() => scrollToSection('contact')}>
                  Start a Project
                </button>
              </div>
            </div>
            
            <div className="col-lg-6 mt-5 mt-lg-0">
              <div className="video-showcase position-relative">
                <img 
                  src="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  alt="Video Editing Setup" 
                  className="img-fluid rounded-3 shadow-lg"
                />
                <div className="play-button-overlay position-absolute top-50 start-50 translate-middle">
                  <button className="play-btn btn btn-primary rounded-circle p-3">
                    <PlayCircle size={48} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section ref={sections.portfolio} className="py-5 bg-dark">
        <div className="container">
          <h2 className="text-center mb-5 display-4">Featured Projects</h2>
          <div className="row g-4">
            {portfolioItems.map((item) => (
              <div key={item.id} className="col-md-6 col-lg-4">
                <div className="portfolio-card card border-0 overflow-hidden">
                  <div className="position-relative">
                    <img src={item.thumbnail} className="card-img-top" alt={item.title} />
                    <div className="portfolio-overlay">
                      <button className="play-btn btn btn-primary rounded-circle p-3">
                        <PlayCircle size={32} />
                      </button>
                      <span className="duration-badge">{item.duration}</span>
                    </div>
                  </div>
                  <div className="card-body bg-secondary">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="card-title mb-0">{item.title}</h5>
                      <span className="badge bg-primary">{item.category}</span>
                    </div>
                    <p className="card-text text-light">{item.description}</p>
                    <small className="text-muted">Client: {item.client}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={sections.services} className="py-5">
        <div className="container">
          <h2 className="text-center mb-5 display-4">My Services</h2>
          <div className="row g-4">
            {services.map((service) => (
              <div key={service.id} className="col-md-6 col-lg-3">
                <div className="service-card card h-100 border-0 shadow-lg">
                  <div className="card-body text-center p-4">
                    <div className="service-icon mb-3 text-primary">
                      {service.icon}
                    </div>
                    <h4 className="card-title mb-3">{service.title}</h4>
                    <p className="card-text mb-4">{service.description}</p>
                    <div className="mb-4">
                      {service.features.map((feature, index) => (
                        <div key={index} className="d-flex align-items-center mb-2">
                          <CheckCircle size={16} className="text-primary me-2" />
                          <small>{feature}</small>
                        </div>
                      ))}
                    </div>
                    <div className="price-tag bg-primary text-white p-2 rounded">
                      <strong>{service.price}</strong>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section with Larger Picture */}
      <section ref={sections.about} className="py-5 bg-dark">
        <div className="container">
          <h2 className="text-center mb-5 display-4">About Me</h2>
          <div className="row align-items-center">
            <div className="col-lg-5 mb-5 mb-lg-0">
              <div className="about-profile position-relative">
                <img 
                  src={editorInfo.profileImage} 
                  alt={editorInfo.name} 
                  className="img-fluid rounded-3 shadow-lg"
                />
                <div className="experience-badge bg-primary text-white p-3 rounded-circle position-absolute">
                  <div className="text-center">
                    <div className="fs-4 fw-bold">8+</div>
                    <div>Years</div>
                  </div>
                </div>
                <div className="availability-badge bg-success text-white p-2 rounded position-absolute">
                  <small>Available for Projects</small>
                </div>
              </div>
            </div>
            
            <div className="col-lg-7">
              <h3 className="mb-4">Hi, I'm Abdullah</h3>
              <p className="lead mb-4">{editorInfo.bio}</p>
              
              <div className="row mb-4">
                <div className="col-md-6">
                  <div className="d-flex align-items-center mb-3">
                    <Mail size={20} className="me-3 text-primary" />
                    <span>{editorInfo.email}</span>
                  </div>
                  <div className="d-flex align-items-center mb-3">
                    <Phone size={20} className="me-3 text-primary" />
                    <span>{editorInfo.phone}</span>
                  </div>
                  <div className="d-flex align-items-center mb-3">
                    <MapPin size={20} className="me-3 text-primary" />
                    <span>{editorInfo.location}</span>
                  </div>
                </div>
                <div className="col-md-6 mt-4 mt-md-0">
                  <div className="software-skills">
                    <h5 className="mb-3">Software Expertise</h5>
                    <div className="d-flex flex-wrap gap-2">
                      <span className="badge bg-primary p-2">Premiere Pro</span>
                      <span className="badge bg-primary p-2">After Effects</span>
                      <span className="badge bg-primary p-2">DaVinci Resolve</span>
                      <span className="badge bg-primary p-2">Final Cut Pro</span>
                      <span className="badge bg-primary p-2">Cinema 4D</span>
                      <span className="badge bg-primary p-2">Audition</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="specialties">
                <h5 className="mb-3">My Specialties</h5>
                <div className="row">
                  <div className="col-6 col-md-3 text-center mb-3">
                    <div className="specialty-item p-3 bg-secondary rounded">
                      <Film size={24} className="mb-2 text-primary" />
                      <div>Cinematic Editing</div>
                    </div>
                  </div>
                  <div className="col-6 col-md-3 text-center mb-3">
                    <div className="specialty-item p-3 bg-secondary rounded">
                      <Camera size={24} className="mb-2 text-primary" />
                      <div>Color Grading</div>
                    </div>
                  </div>
                  <div className="col-6 col-md-3 text-center mb-3">
                    <div className="specialty-item p-3 bg-secondary rounded">
                      <Edit size={24} className="mb-2 text-primary" />
                      <div>Motion Graphics</div>
                    </div>
                  </div>
                  <div className="col-6 col-md-3 text-center mb-3">
                    <div className="specialty-item p-3 bg-secondary rounded">
                      <Award size={24} className="mb-2 text-primary" />
                      <div>Visual Effects</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section ref={sections.testimonials} className="py-5">
        <div className="container">
          <h2 className="text-center mb-5 display-4">Client Testimonials</h2>
          <div className="row">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="col-md-4 mb-4">
                <div className="testimonial-card card h-100 border-0 shadow-lg">
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-4">
                      <img src={testimonial.avatar} alt={testimonial.name} className="rounded-circle me-3" width="60" height="60" />
                      <div>
                        <h5 className="mb-0">{testimonial.name}</h5>
                        <small className="text-muted">{testimonial.role}</small>
                      </div>
                    </div>
                    <div className="rating mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} className="text-warning fill-warning" />
                      ))}
                    </div>
                    <p className="card-text">"{testimonial.text}"</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={sections.contact} className="py-5 bg-dark">
        <div className="container">
          <h2 className="text-center mb-5 display-4">Let's Create Together</h2>
          <div className="row align-items-center">
            <div className="col-lg-5 mb-5 mb-lg-0">
              <div className="contact-info text-center">
                <div className="contact-profile mb-4">
                  <img 
                    src={editorInfo.profileImage} 
                    alt={editorInfo.name} 
                    className="rounded-circle mb-3"
                    width="150"
                    height="150"
                  />
                  <h4>{editorInfo.name}</h4>
                  <p className="text-muted">{editorInfo.title}</p>
                </div>
                <div className="contact-details">
                  <div className="d-flex align-items-center justify-content-center mb-3">
                    <Mail size={20} className="me-3 text-primary" />
                    <span>{editorInfo.email}</span>
                  </div>
                  <div className="d-flex align-items-center justify-content-center mb-3">
                    <Phone size={20} className="me-3 text-primary" />
                    <span>{editorInfo.phone}</span>
                  </div>
                  <div className="d-flex align-items-center justify-content-center">
                    <MapPin size={20} className="me-3 text-primary" />
                    <span>{editorInfo.location}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-lg-7">
              <div className="card border-0 shadow-lg">
                <div className="card-body p-5">
                  <form onSubmit={handleFormSubmit}>
                    <div className="row">
                      <div className="col-md-6 mb-4">
                        <label htmlFor="name" className="form-label">Name</label>
                        <input
                          type="text"
                          className="form-control"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="col-md-6 mb-4">
                        <label htmlFor="email" className="form-label">Email</label>
                        <input
                          type="email"
                          className="form-control"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="mb-4">
                      <label htmlFor="projectType" className="form-label">Project Type</label>
                      <select
                        className="form-select"
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select a project type</option>
                        <option value="commercial">Commercial Video</option>
                        <option value="social">Social Media Content</option>
                        <option value="documentary">Documentary</option>
                        <option value="music">Music Video</option>
                        <option value="corporate">Corporate Video</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="mb-4">
                      <label htmlFor="message" className="form-label">Project Details</label>
                      <textarea
                        className="form-control"
                        id="message"
                        name="message"
                        rows="4"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        placeholder="Tell me about your project, timeline, and budget..."
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary btn-lg w-100">
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-5 bg-black">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-4 mb-4 mb-lg-0">
              <div className="footer-brand d-flex align-items-center">
                <div className="footer-profile me-3">
                  <img 
                    src={editorInfo.profileImage} 
                    alt={editorInfo.name} 
                    className="rounded-circle"
                    width="60"
                    height="60"
                  />
                </div>
                <div>
                  <h4 className="mb-0">Abdullah Sardar</h4>
                  <p className="text-muted mb-0">{editorInfo.title}</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 mb-4 mb-lg-0 text-center">
              <div className="social-links">
                <a href={editorInfo.social.youtube} className="btn btn-outline-light btn-sm mx-2">
                  <Youtube size={20} />
                </a>
                <a href={editorInfo.social.instagram} className="btn btn-outline-light btn-sm mx-2">
                  <Instagram size={20} />
                </a>
                <a href={editorInfo.social.linkedin} className="btn btn-outline-light btn-sm mx-2">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
            <div className="col-lg-4 text-lg-end">
              <p className="text-muted mb-1">{editorInfo.email}</p>
              <p className="text-muted mb-0">{editorInfo.phone}</p>
            </div>
          </div>
          <hr className="my-4 text-secondary" />
          <div className="text-center text-muted">
            <small>© {new Date().getFullYear()} Abdullah Sardar Video Editing Portfolio. All rights reserved.</small>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;