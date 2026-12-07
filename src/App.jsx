import { useEffect, useMemo, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import animeGirl from "./assets/anime.png";
import {
  FaUserGraduate,
  FaBrain,
  FaUser,
  FaStar,
  FaLinkedin,
  FaGithub,
  FaEnvelope,
} from "react-icons/fa";
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  Eye,
  Filter,
  Menu,
  Monitor,
  Search,
  Server,
  Database,
  Wrench,
  Lightbulb,
  MessageSquare,
  Users,
  Sparkles,
  X,
} from "lucide-react";
import {
  ROLES,
  INTERESTS,
  TECHNICAL_SKILL_GROUPS,
  SOFT_SKILLS,
  PROJECTS,
  PROJECT_CATEGORIES,
  SUBJECT_PRESETS,
} from "./data/portfolioData";
import Reveal from "./components/Reveal";
import ProjectModal from "./components/ProjectModal";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const SKILL_ICON_MAP = {
  monitor: Monitor,
  server: Server,
  database: Database,
  wrench: Wrench,
  bulb: Lightbulb,
  chat: MessageSquare,
  brain: FaBrain,
  users: Users,
};

function normalizeTech(value) {
  return value.toLowerCase().replace(/\.js|5|3/g, "").trim();
}

export default function Portfolio() {
  // EmailJS form ref and state
  const form = useRef(null);
  const subjectInputRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [subjectValue, setSubjectValue] = useState("");
  const [messageLength, setMessageLength] = useState(0);
  const [emailCopied, setEmailCopied] = useState(false);

  // Navigation & scroll state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Hero interactive typing & parallax state
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [heroTilt, setHeroTilt] = useState({ x: 0, y: 0 });

  // About interactive interest state
  const [selectedInterestId, setSelectedInterestId] = useState(INTERESTS[0].id);

  // Skills interactive tab & selected skill state
  const [skillsTab, setSkillsTab] = useState("technical");
  const [selectedSkill, setSelectedSkill] = useState(null);

  // Projects interactive filters & modal state
  const [projectCategory, setProjectCategory] = useState("All");
  const [techFilter, setTechFilter] = useState("");
  const [projectSearch, setProjectSearch] = useState("");
  const [activeProject, setActiveProject] = useState(null);

  const SERVICE_ID = "service_50x3lk9";
  const TEMPLATE_ID = "template_xnlmlfq";
  const PUBLIC_KEY = "UePjE-TUI9kZOo6JT";

  // Typewriter animation for Hero role
  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const typingSpeed = isDeleting ? 42 : 78;

    const timeout = setTimeout(() => {
      if (!isDeleting && typedRole.length < currentRole.length) {
        setTypedRole(currentRole.slice(0, typedRole.length + 1));
      } else if (!isDeleting && typedRole.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1400);
      } else if (isDeleting && typedRole.length > 0) {
        setTypedRole(currentRole.slice(0, typedRole.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [typedRole, isDeleting, roleIndex]);

  // Scroll progress bar & Back-to-Top visibility
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 420);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section detection via IntersectionObserver
  useEffect(() => {
    const sectionElements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const selectedInterest = useMemo(
    () => INTERESTS.find((item) => item.id === selectedInterestId) || INTERESTS[0],
    [selectedInterestId]
  );

  // Count how many projects use a given skill
  const getMatchingProjectCount = (skillName) => {
    const needle = normalizeTech(skillName);
    return PROJECTS.filter((project) =>
      project.tech.some((t) => {
        const normT = normalizeTech(t);
        return normT.includes(needle) || needle.includes(normT);
      })
    ).length;
  };

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory =
        projectCategory === "All" || project.category === projectCategory;

      const matchesTech =
        !techFilter ||
        project.tech.some((t) => {
          const normT = normalizeTech(t);
          const normFilter = normalizeTech(techFilter);
          return normT.includes(normFilter) || normFilter.includes(normT);
        });

      const query = projectSearch.trim().toLowerCase();
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tech.some((t) => t.toLowerCase().includes(query));

      return matchesCategory && matchesTech && matchesSearch;
    });
  }, [projectCategory, techFilter, projectSearch]);

  const jumpToFilteredProjects = ({ category = "All", tech = "" }) => {
    setProjectCategory(category);
    setTechFilter(tech);
    setProjectSearch("");
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 18;
    setHeroTilt({ x, y });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("harini322005@gmail.com");
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
      setEmailCopied(false);
    }
  };

  const handleSubjectPreset = (preset) => {
    setSubjectValue(preset);
    if (subjectInputRef.current) {
      subjectInputRef.current.focus();
    }
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage("");

    try {
      const result = await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        form.current,
        PUBLIC_KEY
      );
      console.log("Email sent:", result.text);
      setStatusMessage(
        "✅ Message sent successfully! I will get back to you soon."
      );
      form.current.reset();
      setSubjectValue("");
      setMessageLength(0);
    } catch (error) {
      console.error("Failed:", error);
      setStatusMessage("❌ Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#fdf5f3] text-[#1f2454] font-sans scroll-smooth selection:bg-orange-200 selection:text-[#1f2454]">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-[60] bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-orange-400 to-rose-400 transition-[width] duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-[#fdf5f3]/90 backdrop-blur-md z-50 shadow-sm border-b border-orange-100/70">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <a
            href="#home"
            className="text-2xl sm:text-3xl font-extrabold tracking-wide flex items-center gap-2 group"
          >
            <span>PORTFOLIO</span>
            <span className="w-2.5 h-2.5 rounded-full bg-orange-400 group-hover:scale-125 transition-transform" />
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-2 text-base font-medium">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`px-4 py-2 rounded-full transition-all duration-200 ${
                      isActive
                        ? "bg-orange-400 text-white shadow-sm"
                        : "text-[#1f2454] hover:text-orange-500 hover:bg-orange-100/60"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl bg-white/80 border border-orange-100 text-[#1f2454] hover:bg-orange-100 transition cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#fdf5f3]/95 backdrop-blur-md border-t border-orange-100 px-6 py-4 space-y-2 shadow-lg">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl font-medium transition ${
                    isActive
                      ? "bg-orange-400 text-white"
                      : "text-[#1f2454] hover:bg-orange-100"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        )}
      </nav>

      {/* Home */}
      <section
        id="home"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setHeroTilt({ x: 0, y: 0 })}
        className="min-h-screen bg-[#fdf5f3] flex flex-col md:flex-row items-center justify-center px-6 sm:px-8 lg:px-16 pt-24 pb-12 overflow-hidden"
      >
        <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Left Side */}
          <div className="flex-1 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm border border-orange-100 text-sm font-semibold text-orange-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Open to Software Engineering Roles
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-[#1f2454]">
              <span className="block text-xl sm:text-2xl font-medium text-gray-500 tracking-wide mb-1">
                Hello, I&apos;m
              </span>
              Harini Balaji
            </h1>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-orange-400 min-h-[2.75rem] flex items-center">
              <span>{typedRole}</span>
              <span className="inline-block w-0.5 h-8 bg-orange-400 ml-1 animate-cursor" />
            </h2>

            <p className="text-gray-600 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl">
              Passionate about developing modern and responsive web applications
              through efficient and scalable solutions. Interested in building
              real-world software systems, backend architectures, and
              user-friendly digital experiences using modern technologies.
            </p>

            {/* Quick Interactive Highlights */}
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => jumpToFilteredProjects({ category: "All" })}
                className="px-4 py-2 rounded-xl bg-white hover:bg-orange-50 border border-orange-100 shadow-sm text-sm font-semibold text-[#1f2454] transition cursor-pointer"
              >
                <span className="text-orange-500 font-bold">{PROJECTS.length}</span>{" "}
                Projects Built
              </button>
              <a
                href="#skills"
                className="px-4 py-2 rounded-xl bg-white hover:bg-orange-50 border border-orange-100 shadow-sm text-sm font-semibold text-[#1f2454] transition"
              >
                <span className="text-orange-500 font-bold">Full-Stack</span> &amp; Java
              </a>
              <a
                href="#about"
                className="px-4 py-2 rounded-xl bg-white hover:bg-orange-50 border border-orange-100 shadow-sm text-sm font-semibold text-[#1f2454] transition"
              >
                B.E. CSE <span className="text-orange-500 font-bold">2026</span>
              </a>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-3">
              <a
                href="#projects"
                className="bg-orange-400 border-2 border-orange-400 text-white hover:bg-orange-500 hover:border-orange-500 shadow-md hover:shadow-lg transition-all duration-300 px-7 py-3.5 rounded-2xl text-base sm:text-lg font-semibold hover:-translate-y-0.5"
              >
                View My Work
              </a>

              <a
                href="/resume.pdf"
                download
                className="border-2 border-orange-300 text-[#1f2454] hover:bg-orange-300 hover:text-white transition-all duration-300 px-7 py-3.5 rounded-2xl text-base sm:text-lg font-semibold hover:-translate-y-0.5"
              >
                Download CV
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-5 pt-4">
              <a
                href="https://www.linkedin.com/in/harini2005"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-white shadow-sm border border-orange-100 transform transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <FaLinkedin size={26} className="text-[#0077b5]" />
              </a>

              <a
                href="https://github.com/harinibalaji3/harinibalaji3"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-white shadow-sm border border-orange-100 transform transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                aria-label="GitHub"
                title="GitHub"
              >
                <FaGithub size={26} className="text-[#333333]" />
              </a>

              <a
                href="mailto:harini322005@gmail.com"
                className="p-3 rounded-2xl bg-white shadow-sm border border-orange-100 transform transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                aria-label="Email"
                title="Send Email"
              >
                <FaEnvelope size={26} className="text-[#D44638]" />
              </a>
            </div>
          </div>

          {/* Right Side Image */}
          <div className="flex-1 flex justify-center items-center mt-8 md:mt-0 relative">
            <div
              className="absolute w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] bg-orange-200 opacity-45 blur-[110px] rounded-full animate-blob"
              style={{
                transform: `translate(${heroTilt.x * -0.6}px, ${heroTilt.y * -0.6}px)`,
              }}
            />
            <div
              className="relative z-10 transition-transform duration-300 ease-out"
              style={{
                transform: `translate(${heroTilt.x}px, ${heroTilt.y}px)`,
              }}
            >
              <img
                src={animeGirl}
                alt="Harini Balaji illustration"
                className="w-[290px] sm:w-[340px] md:w-[400px] object-contain mix-blend-multiply drop-shadow-2xl animate-float"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen bg-white py-20 px-5 lg:px-15">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-[#1f2454] mb-4">
                About Me
              </h2>
              <div className="w-24 h-1 bg-orange-400 mx-auto mb-3" />
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Get to know more about my journey, background, and what drives me
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-10 items-start">
            {/* LEFT COLUMN - Computer Science Student Card */}
            <Reveal delay={100}>
              <div className="bg-[#fdf5f3] rounded-2xl p-8 sm:p-10 shadow-lg hover:shadow-xl transition-all border border-orange-100/80">
                <div className="flex items-center gap-3 mb-5">
                  <div className="bg-orange-100 p-3 rounded-xl">
                    <FaUserGraduate className="text-orange-400 text-2xl" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1f2454]">
                    Computer Science Engineering Student
                  </h3>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  I&apos;m a dedicated Computer Science Engineering student with a
                  passion for technology and innovation. A recent graduate with a
                  strong passion for continuously learning and exploring new
                  technologies to build real-world solutions.
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Driven by curiosity and creativity, I enjoy transforming ideas
                  into functional digital experiences through clean code and modern
                  development practices. Eager to contribute, learn, and grow in a
                  professional software development environment.
                </p>

                {/* Interactive Focus Preview linked to Interests */}
                <div className="bg-white rounded-xl p-5 border border-orange-100 shadow-sm">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
                      Current Focus: {selectedInterest.label}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        jumpToFilteredProjects({
                          category: selectedInterest.filterCategory,
                        })
                      }
                      className="text-xs font-semibold text-[#1f2454] hover:text-orange-500 transition cursor-pointer"
                    >
                      View Related Projects →
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-3">
                    {selectedInterest.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedInterest.relatedSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-[#fdf5f3] text-xs font-medium text-[#1f2454] border border-orange-100"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* RIGHT COLUMN */}
            <div className="space-y-4">
              <Reveal delay={150}>
                <div className="bg-[#fdf5f3] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-orange-100/80">
                  <h4 className="text-xl font-bold text-[#1f2454] mb-4 flex items-center gap-2">
                    <FaUser className="text-orange-400" />
                    Personal Info
                  </h4>
                  <div className="space-y-3 text-gray-600">
                    <div>
                      <span className="font-semibold text-[#1f2454]">Age:</span> 21
                    </div>
                    <div>
                      <span className="font-semibold text-[#1f2454]">Location:</span>{" "}
                      Ramanathapuram
                    </div>
                    <div>
                      <span className="font-semibold text-[#1f2454]">
                        Preferred Location:
                      </span>{" "}
                      Chennai || Coimbatore || Madurai || Bangalore
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={220}>
                <div className="bg-[#fdf5f3] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-orange-100/80">
                  <h4 className="text-xl font-bold text-[#1f2454] mb-3 flex items-center gap-2">
                    <FaUserGraduate className="text-orange-400" />
                    Education
                  </h4>
                  <div className="space-y-1">
                    <p className="font-semibold text-gray-800">
                      BE Computer Science Engineering
                    </p>
                    <p className="text-orange-500 font-medium text-sm">May 2026</p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={290}>
                <div className="bg-[#fdf5f3] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-orange-100/80">
                  <h3 className="text-xl font-bold text-[#1f2454] mb-2 flex items-center gap-2">
                    <FaStar className="text-orange-400" /> Interests
                  </h3>
                  <p className="text-xs text-gray-500 mb-4">
                    Select an interest to explore its focus &amp; related stack
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {INTERESTS.map((interest) => {
                      const isSelected = interest.id === selectedInterestId;
                      return (
                        <button
                          key={interest.id}
                          type="button"
                          onClick={() => setSelectedInterestId(interest.id)}
                          className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer shadow-sm ${
                            isSelected
                              ? "bg-orange-400 text-white scale-105 shadow-md"
                              : "bg-white text-gray-700 hover:bg-orange-100 hover:text-orange-600"
                          }`}
                        >
                          {interest.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Technical & Soft Skills Section */}
      <section id="skills" className="min-h-screen bg-[#fff8f6] py-20 px-6 lg:px-15">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-12">
              <p className="text-orange-400 font-semibold uppercase tracking-wide">
                My Expertise
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-[#1f2454] mt-2 mb-4">
                Skills &amp; Strengths
              </h2>
              <div className="w-24 h-1 bg-orange-400 mx-auto mb-6" />

              {/* Interactive View Switcher */}
              <div className="inline-flex p-1.5 bg-white rounded-2xl shadow-sm border border-orange-100 gap-1">
                {[
                  { id: "technical", label: "💻 Technical" },
                  { id: "soft", label: "🤝 Non-Technical" },
                  { id: "all", label: "✨ Show All" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSkillsTab(tab.id)}
                    className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      skillsTab === tab.id
                        ? "bg-orange-400 text-white shadow-sm"
                        : "text-[#1f2454] hover:bg-orange-50"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Interactive Selected Skill Banner */}
          {selectedSkill && (
            <div className="max-w-3xl mx-auto mb-10 bg-white border border-orange-200 rounded-2xl p-4 sm:p-5 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <p className="text-sm font-bold text-[#1f2454]">
                  Selected Skill:{" "}
                  <span className="text-orange-500">{selectedSkill}</span>
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {getMatchingProjectCount(selectedSkill) > 0
                    ? `Used in ${getMatchingProjectCount(selectedSkill)} portfolio project${
                        getMatchingProjectCount(selectedSkill) > 1 ? "s" : ""
                      }.`
                    : "Part of my core engineering toolkit."}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {getMatchingProjectCount(selectedSkill) > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      jumpToFilteredProjects({
                        category: "All",
                        tech: selectedSkill,
                      })
                    }
                    className="px-4 py-2 rounded-xl bg-orange-400 hover:bg-orange-500 text-white text-xs font-semibold transition cursor-pointer"
                  >
                    Filter Projects with {selectedSkill} →
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  className="p-2 rounded-xl bg-[#fff8f6] hover:bg-orange-100 text-gray-600 transition cursor-pointer"
                  aria-label="Clear selected skill"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Technical Skills Grid */}
          {(skillsTab === "technical" || skillsTab === "all") && (
            <div className="mb-14">
              <h3 className="text-2xl font-bold text-[#1f2454] mb-8 text-center border-b-2 border-orange-200 pb-3 w-full">
                💻 Technical (click any skill to inspect)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                {TECHNICAL_SKILL_GROUPS.map((group, idx) => {
                  const Icon = SKILL_ICON_MAP[group.iconType] || Monitor;
                  return (
                    <Reveal key={group.id} delay={idx * 60}>
                      <div className="h-full bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col border border-orange-50">
                        <div className="bg-orange-100 p-3 rounded-xl w-fit mb-4">
                          <Icon className="w-6 h-6 text-orange-400" />
                        </div>
                        <h3 className="text-xl font-bold text-[#1f2454] mb-1.5">
                          {group.title}
                        </h3>
                        <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                          {group.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-auto">
                          {group.skills.map((skill) => {
                            const isSelected = selectedSkill === skill;
                            return (
                              <button
                                key={skill}
                                type="button"
                                onClick={() =>
                                  setSelectedSkill((prev) =>
                                    prev === skill ? null : skill
                                  )
                                }
                                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                                  isSelected
                                    ? "bg-orange-400 text-white shadow-sm"
                                    : "bg-[#fff8f6] text-gray-700 hover:bg-orange-100 hover:text-orange-600"
                                }`}
                              >
                                {skill}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          )}

          {/* Non-Technical Skills Grid */}
          {(skillsTab === "soft" || skillsTab === "all") && (
            <div>
              <h3 className="text-2xl font-bold text-[#1f2454] mb-8 text-center border-b-2 border-orange-200 pb-3 w-full">
                🤝 Non-Technical
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {SOFT_SKILLS.map((item, idx) => {
                  const Icon = SKILL_ICON_MAP[item.iconType] || Lightbulb;
                  return (
                    <Reveal key={item.id} delay={idx * 60}>
                      <div className="h-full bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-center group border border-orange-50">
                        <div className="bg-orange-100 p-4 rounded-2xl w-fit mx-auto mb-4 group-hover:bg-orange-400 transition-colors">
                          <Icon className="w-8 h-8 text-orange-400 group-hover:text-white transition-colors" />
                        </div>
                        <h4 className="text-xl font-bold text-[#1f2454] mb-3">
                          {item.title}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {item.description}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen px-6 sm:px-8 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center mb-12">
              <p className="text-orange-400 font-semibold uppercase tracking-wide">
                My Work
              </p>
              <h2 className="text-4xl md:text-5xl font-extrabold mt-2 text-[#1f2454]">
                PROJECTS
              </h2>
              <div className="w-24 h-1 bg-orange-400 mx-auto mt-4 mb-4" />
              <p className="text-gray-500 max-w-2xl mx-auto">
                Filter by category, search by technology, or click any card for
                a closer preview.
              </p>
            </div>
          </Reveal>

          {/* Interactive Filter & Search Controls */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-[#fdf5f3] p-4 rounded-2xl border border-orange-100">
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {PROJECT_CATEGORIES.map((category) => {
                const count =
                  category === "All"
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === category).length;
                const isActive = projectCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setProjectCategory(category)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? "bg-orange-400 text-white shadow-sm"
                        : "bg-white text-[#1f2454] hover:bg-orange-100"
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? "bg-white/25 text-white"
                          : "bg-orange-50 text-orange-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={projectSearch}
                onChange={(e) => setProjectSearch(e.target.value)}
                placeholder="Search projects or tech..."
                aria-label="Search projects or tech"
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-orange-100 text-sm focus:border-orange-400 focus:outline-none"
              />
              {projectSearch && (
                <button
                  type="button"
                  onClick={() => setProjectSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Active Tech Tag Filter Indicator */}
          {techFilter && (
            <div className="flex items-center justify-between gap-3 mb-8 px-4 py-2.5 rounded-xl bg-orange-50 border border-orange-200 text-sm">
              <div className="flex items-center gap-2 text-[#1f2454]">
                <Filter className="w-4 h-4 text-orange-500" />
                <span>
                  Filtered by tech:{" "}
                  <strong className="text-orange-600">{techFilter}</strong> (
                  {filteredProjects.length} found)
                </span>
              </div>
              <button
                type="button"
                onClick={() => setTechFilter("")}
                className="text-xs font-semibold text-orange-600 hover:text-orange-700 underline cursor-pointer"
              >
                Clear tech filter
              </button>
            </div>
          )}

          {/* Projects Grid */}
          {filteredProjects.length === 0 ? (
            <div className="text-center py-16 bg-[#fdf5f3] rounded-3xl border border-orange-100">
              <p className="text-lg font-semibold text-[#1f2454] mb-2">
                No projects match your current filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setProjectCategory("All");
                  setTechFilter("");
                  setProjectSearch("");
                }}
                className="mt-2 px-5 py-2.5 rounded-xl bg-orange-400 hover:bg-orange-500 text-white text-sm font-semibold transition cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {filteredProjects.map((project, index) => (
                <Reveal key={project.id} delay={(index % 2) * 80}>
                  <div className="h-full bg-[#fdf5f3] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col border border-orange-100/80 group">
                    {/* Thumbnail with hover zoom & quick preview */}
                    <div
                      onClick={() => setActiveProject(project)}
                      className="relative h-52 bg-gradient-to-br from-[#fde2e4] to-[#fad2e1] flex items-center justify-center p-3 overflow-hidden cursor-pointer"
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        className={`w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 ${
                          project.imagePosition || ""
                        }`}
                      />

                      {/* Category & Featured Badges */}
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 text-[#1f2454] shadow-sm">
                          {project.category}
                        </span>
                        {project.featured && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#1f2454] text-white shadow-sm">
                            <Sparkles className="w-3 h-3 text-orange-300" />
                            Featured
                          </span>
                        )}
                      </div>

                      {/* Quick Preview Overlay Pill */}
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-[#1f2454] text-xs font-semibold shadow-md opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        <Eye className="w-3.5 h-3.5 text-orange-500" />
                        Quick View
                      </span>
                    </div>

                    <div className="p-6 flex-1 flex flex-col">
                      <h3
                        onClick={() => setActiveProject(project)}
                        className="text-xl font-bold mb-3 text-[#1f2454] group-hover:text-orange-500 transition-colors cursor-pointer"
                      >
                        {project.title}
                      </h3>

                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        {project.description}
                      </p>

                      {/* Clickable Tech Stack */}
                      <div className="flex flex-wrap gap-2 mb-5 mt-auto">
                        {project.tech.map((tech) => {
                          const isFiltered =
                            techFilter &&
                            normalizeTech(tech) === normalizeTech(techFilter);
                          return (
                            <button
                              key={tech}
                              type="button"
                              onClick={() =>
                                setTechFilter((prev) =>
                                  normalizeTech(prev) === normalizeTech(tech)
                                    ? ""
                                    : tech
                                )
                              }
                              title={`Filter projects by ${tech}`}
                              className={`px-2.5 py-1 rounded-lg text-xs font-medium shadow-sm transition cursor-pointer ${
                                isFiltered
                                  ? "bg-orange-400 text-white"
                                  : "bg-white text-gray-600 hover:bg-orange-100 hover:text-orange-600"
                              }`}
                            >
                              {tech}
                            </button>
                          );
                        })}
                      </div>

                      {/* Live Demo, GitHub, and Details Actions */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-orange-100">
                        <div className="flex flex-wrap items-center gap-4">
                          {project.liveDemo && (
                            <a
                              href={project.liveDemo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-orange-500 text-sm font-semibold hover:text-orange-600 transition inline-flex items-center gap-1.5"
                            >
                              <ExternalLink className="w-4 h-4" />
                              {project.liveDemoLabel || "Live Demo"}
                              <span>→</span>
                            </a>
                          )}

                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#1f2454] text-sm font-semibold hover:text-orange-500 transition inline-flex items-center gap-1.5"
                            >
                              <FaGithub className="w-4 h-4" />
                              View Source <span>→</span>
                            </a>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="text-xs font-semibold text-gray-500 hover:text-[#1f2454] transition cursor-pointer"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen py-20 px-5 lg:px-15 bg-[#fdf5f3]">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-orange-400 font-semibold uppercase tracking-wide">
                Get In Touch
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-[#1f2454] mt-2 mb-4">
                Contact
              </h2>
              <div className="w-24 h-1 bg-orange-400 mx-auto mb-6" />
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Let&apos;s connect and discuss opportunities, projects, or just
                have a chat about technology
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-8">
            {/* LEFT COLUMN - Contact Information */}
            <Reveal delay={80}>
              <div className="h-full bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-orange-50">
                <h3 className="text-2xl font-bold text-[#1f2454] mb-6">
                  Contact Information
                </h3>
                <p className="text-gray-600 mb-8">
                  I&apos;d love to hear from you. Send me a message and I&apos;ll
                  get back to you as soon as possible.
                </p>

                {/* Email with Copy button */}
                <div className="flex items-start justify-between gap-4 mb-6 p-3 rounded-2xl bg-[#fdf5f3]/60 border border-orange-100/70">
                  <div className="flex items-start gap-4">
                    <div className="bg-orange-100 p-3 rounded-xl">
                      <svg
                        className="w-6 h-6 text-orange-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-[#1f2454]">Email</p>
                      <a
                        href="mailto:harini322005@gmail.com"
                        className="text-gray-600 hover:text-orange-400 transition break-all"
                      >
                        harini322005@gmail.com
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-orange-100 text-xs font-semibold text-[#1f2454] border border-orange-100 shadow-sm transition cursor-pointer shrink-0"
                    title="Copy email address"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-orange-500" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4 mb-6 p-3 rounded-2xl bg-[#fdf5f3]/60 border border-orange-100/70">
                  <div className="bg-orange-100 p-3 rounded-xl">
                    <svg
                      className="w-6 h-6 text-orange-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-[#1f2454]">Location</p>
                    <p className="text-gray-600">
                      Ramanathapuram, Tamil Nadu, India
                    </p>
                  </div>
                </div>

                {/* Connect With Me - Social Links */}
                <div className="mt-8 pt-4 border-t border-orange-100">
                  <h4 className="text-lg font-semibold text-[#1f2454] mb-4">
                    Connect With Me
                  </h4>
                  <div className="flex gap-4">
                    <a
                      href="https://github.com/harinibalaji3"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-orange-100 p-3 rounded-xl hover:bg-orange-400 transition-colors group"
                      aria-label="GitHub"
                    >
                      <FaGithub className="w-5 h-5 text-orange-400 group-hover:text-white transition-colors" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/harini2005"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-orange-100 p-3 rounded-xl hover:bg-orange-400 transition-colors group"
                      aria-label="LinkedIn"
                    >
                      <FaLinkedin className="w-5 h-5 text-orange-400 group-hover:text-white transition-colors" />
                    </a>
                    <a
                      href="mailto:harini322005@gmail.com"
                      className="bg-orange-100 p-3 rounded-xl hover:bg-orange-400 transition-colors group"
                      aria-label="Email"
                    >
                      <FaEnvelope className="w-5 h-5 text-orange-400 group-hover:text-white transition-colors" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* RIGHT COLUMN - Send Me a Message Form */}
            <Reveal delay={140}>
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-orange-50">
                <h3 className="text-2xl font-bold text-[#1f2454] mb-4">
                  Send Me a Message
                </h3>

                {/* Quick Subject Chips */}
                <div className="mb-5">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Quick Topics
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUBJECT_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handleSubjectPreset(preset)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                          subjectValue === preset
                            ? "bg-orange-400 text-white"
                            : "bg-[#fdf5f3] text-[#1f2454] hover:bg-orange-100"
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                <form ref={form} onSubmit={sendEmail} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-[#1f2454] mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        name="from_name"
                        placeholder="Harini"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-[#fdf5f3] border border-orange-100 focus:border-orange-400 focus:outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#1f2454] mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="last_name"
                        placeholder="Balaji"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-[#fdf5f3] border border-orange-100 focus:border-orange-400 focus:outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-[#1f2454] mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+91 9876543210"
                        className="w-full px-4 py-3 rounded-xl bg-[#fdf5f3] border border-orange-100 focus:border-orange-400 focus:outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#1f2454] mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="from_email"
                        placeholder="harini@example.com"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-[#fdf5f3] border border-orange-100 focus:border-orange-400 focus:outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#1f2454] mb-2">
                      Subject
                    </label>
                    <input
                      ref={subjectInputRef}
                      type="text"
                      name="subject"
                      value={subjectValue}
                      onChange={(e) => setSubjectValue(e.target.value)}
                      placeholder="Project Collaboration"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[#fdf5f3] border border-orange-100 focus:border-orange-400 focus:outline-none transition"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-semibold text-[#1f2454]">
                        Message
                      </label>
                      <span className="text-xs text-gray-400">
                        {messageLength} characters
                      </span>
                    </div>
                    <textarea
                      rows="4"
                      name="message"
                      onChange={(e) => setMessageLength(e.target.value.length)}
                      placeholder="Tell me about your project or just say hello..."
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[#fdf5f3] border border-orange-100 focus:border-orange-400 focus:outline-none resize-none transition"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-orange-400 text-white font-semibold py-3.5 rounded-xl hover:bg-orange-500 transition-all duration-300 disabled:opacity-50 shadow-md hover:shadow-lg cursor-pointer"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>

                  {statusMessage && (
                    <div
                      className={`text-center p-3 rounded-lg text-sm font-medium ${
                        statusMessage.includes("✅")
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {statusMessage}
                    </div>
                  )}
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-500 bg-white border-t border-orange-100">
        © 2026 Harini Portfolio.
      </footer>

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-orange-400 hover:bg-orange-500 text-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Interactive Project Detail Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onSelectTech={(tech) => {
          setProjectCategory("All");
          setTechFilter(tech);
        }}
      />
    </div>
  );
}
