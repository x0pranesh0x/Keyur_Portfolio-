import React, { useState, useEffect } from 'react';
import { 
  Code, 
  Layers, 
  Cpu, 
  Database, 
  Terminal, 
  ExternalLink, 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  GraduationCap, 
  Briefcase, 
  ChevronRight, 
  X, 
  Sun, 
  Moon, 
  Menu, 
  ArrowRight, 
  Sparkles, 
  BookOpen, 
  Workflow, 
  Sliders, 
  CheckCircle, 
  Server, 
  Globe, 
  FileCode, 
  User,
  ArrowUpRight,
  Layout,
  Table,
  Check
} from 'lucide-react';

const PROJECTS = [
  {
    id: 'exam-seating',
    title: 'Exam Seating Arrangement System',
    subtitle: 'Automated Academic Logistics & Capacity Optimization',
    category: 'Full-Stack Java Application',
    type: 'Academic / Software Project',
    tech: ['Java', 'MySQL', 'HTML', 'CSS', 'JDBC', 'Servlet/JSP'],
    shortDesc: 'A web-based system designed to eliminate manual hall allocation by algorithmically distributing students based on roll numbers and room capacities.',
    overview: 'The Exam Seating Arrangement System addresses a high-friction administrative challenge in educational institutions: manually mapping hundreds of students to exam halls while respecting room capacity limits and avoiding collisions.',
    problem: 'Manual seating allocation requires hours of administrative work, is susceptible to human error, double-booking, and uneven distribution across halls, creating friction during examination days.',
    approach: 'Designed a structured database schema to link courses, halls, roll number ranges, and schedules. Built a seating generator engine in Java that reads capacity parameters and produces hall-by-hall allocation lists.',
    keyFeatures: [
      'Automated Seating Matrix Generator based on hall capacity and student ranges',
      'Student Master Records & Course Registration Management',
      'Hall & Examination Center Configuration (Capacity, Bench Rows/Cols)',
      'Hall-wise Printable Seating Reports for Invigilators',
      'Central Administrative Dashboard with MySQL Database Integration'
    ],
    learned: 'Deepened practical knowledge of relational database normalized design, SQL transaction query performance, and handling capacity constraint logic in core Java backend services.',
    mockupType: 'seating'
  },
  {
    id: 'college-event',
    title: 'College Event Management System',
    subtitle: 'Streamlined Campus Event Publishing & Registration',
    category: 'Python Web Application',
    type: 'Academic / Software Project',
    tech: ['Python', 'Flask', 'SQLite', 'Bootstrap', 'Jinja2', 'HTML/CSS'],
    shortDesc: 'A responsive web platform built with Flask allowing students to discover and register for campus events while administrators manage schedules and track attendee lists.',
    overview: 'Campus event management often suffers from fragmented communication across notice boards and messaging channels. This lightweight web application centralizes event announcements, registrations, and administrative management in a single web portal.',
    problem: 'Lack of a centralized portal for students to explore upcoming college hackathons, workshops, and cultural events, resulting in low participation and complex manual registration tracking.',
    approach: 'Leveraged Flask and SQLite for quick server setup and session-based authentication. Developed clear role-based access for students and administrators with intuitive Bootstrap interface components.',
    userFlow: 'Students log in, view dynamic event cards, register with a single click, and view their registered tickets. Admins access a secured dashboard to create, update, or cancel event listings.',
    adminFeatures: [
      'CRUD operations for event creation, updates, and cancellations',
      'Real-time registrant list export and tracking',
      'Session-based administrative authentication & authorization'
    ],
    studentFeatures: [
      'Clean interactive catalog of active and upcoming events',
      'Instant event registration with session verification',
      'Personal event dashboard showing active registrations'
    ],
    learned: 'Hands-on mastery of web session management, routing logic in Python Flask, Jinja template rendering, and RESTful CRUD application architecture.',
    mockupType: 'event'
  },
  {
    id: 'odoo-dev',
    title: 'Enterprise Odoo Application Engineering',
    subtitle: 'Custom Modules, Business Workflows & ORM Customization',
    category: 'Enterprise Experience',
    type: 'Professional Work at Odoo India',
    tech: ['Python', 'XML', 'JavaScript', 'PostgreSQL', 'Odoo ORM'],
    shortDesc: 'Extending Odoo standard applications to fit specific enterprise workflows—building custom models, inheritance views, wizards, and backend business logic.',
    overview: 'At Odoo India, I work on extending core ERP capabilities beyond standard out-of-the-box features, adapting models, views, and server actions to real-world commercial workflows.',
    problem: 'Standard ERP workflows frequently require tailored adjustments to match specific company business rules, custom validation constraints, specialized views, or automated multi-step wizards.',
    approach: 'Utilize Odoo’s modular architecture, Python ORM inheritance, XML views customization, and JavaScript UI extensions to seamlessly integrate custom functionality without breaking core updates.',
    keyFeatures: [
      'Custom Module Architecture & View Inheritance (Form, Tree, Kanban)',
      'Sales & Rental Application Customization & Workflow Automation',
      'Interactive Transient Models / Wizards for multi-step tasks',
      'ORM Business Logic, Computed Fields, Onchange Handlers & Constraints',
      'Access Rights (CSV/XML), Record Rules & Module Installation Debugging'
    ],
    learned: 'Gained direct exposure to enterprise application architecture, complex ORM debugging, view inheritance patterns, and collaborative development in large codebase environments.',
    mockupType: 'odoo'
  }
];

const WHAT_I_BUILD = [
  {
    number: '01',
    title: 'Business Applications',
    description: 'Custom workflows, tailored application logic, and practical management software built to solve actual business and administrative friction.',
    icon: Briefcase,
    tags: ['Odoo ORM', 'Python', 'Java', 'SQL']
  },
  {
    number: '02',
    title: 'Web Applications',
    description: 'Responsive end-to-end web applications with structured database modeling, clean routing, session management, and functional UI design.',
    icon: Globe,
    tags: ['Flask', 'HTML/CSS', 'JavaScript', 'Bootstrap']
  },
  {
    number: '03',
    title: 'Developer Tools & Data',
    description: 'Data analysis pipelines, database query design, object-oriented software patterns, and structured data handling using Python data packages.',
    icon: Terminal,
    tags: ['Pandas', 'NumPy', 'MySQL', 'Git']
  },
  {
    number: '04',
    title: 'Odoo Development',
    description: 'Extending enterprise Odoo frameworks through custom views, inheritance, ORM models, interactive wizards, and access rights configuration.',
    icon: Workflow,
    tags: ['Odoo 17+', 'XML Views', 'Python ORM', 'Wizards']
  }
];

const TECH_STACK = [
  { name: 'Java', category: 'Languages', description: 'Core OOP, Seating Logic, Swing/GUI' },
  { name: 'Python', category: 'Languages', description: 'Backend Logic, Flask, Odoo ORM, Scripting' },
  { name: 'C++', category: 'Languages', description: 'Data Structures, Algorithmic Fundamentals' },
  { name: 'C', category: 'Languages', description: 'Low-level concepts & Memory Management' },
  { name: 'PHP', category: 'Languages', description: 'Web Scripting Fundamentals' },
  { name: 'JavaScript', category: 'Languages', description: 'Client-side interactions & UI customization' },
  
  { name: 'Flask', category: 'Web & Frameworks', description: 'Lightweight Web App Routing & Sessions' },
  { name: 'Odoo ORM', category: 'Web & Frameworks', description: 'Enterprise Models, Inheritance & Business Logic' },
  { name: 'HTML5 / CSS3', category: 'Web & Frameworks', description: 'Semantic Layouts, Responsive UI, Styling' },
  { name: 'Bootstrap', category: 'Web & Frameworks', description: 'Rapid Layout Grid & UI Components' },
  
  { name: 'MySQL', category: 'Databases', description: 'Relational Schemas, Constraints & Querying' },
  { name: 'PostgreSQL', category: 'Databases', description: 'Database Engine powering Odoo ORM' },
  { name: 'SQLite', category: 'Databases', description: 'Lightweight File-based Relational Storage' },
  
  { name: 'Git & GitHub', category: 'Tools', description: 'Version Control, Branching & Code Collaboration' },
  { name: 'Visual Studio Code', category: 'Tools', description: 'Primary IDE & Debugging Environment' },
  { name: 'XML', category: 'Tools', description: 'Odoo View Definitions, Inheritance & Actions' },
  
  { name: 'Pandas', category: 'Data & Math', description: 'Data Manipulation & Analysis' },
  { name: 'NumPy', category: 'Data & Math', description: 'Numerical Operations & Array Computing' }
];

const JOURNEY = [
  {
    year: 'Feb 2026 – Present',
    title: 'Software Developer Intern',
    organization: 'Odoo India Pvt. Ltd. (Gandhinagar, Gujarat)',
    status: 'Current Role',
    description: 'Working on Odoo module development, views inheritance, custom business workflows, ORM debugging, and application customization across Sales and Rental apps.',
    highlight: true
  },
  {
    year: 'July 2024 – May 2026',
    title: 'Master of Computer Applications (MCA)',
    organization: 'Manipal Institute of Technology',
    status: 'CGPA: 7.0',
    description: 'Advanced computer applications studies focusing on enterprise software development, modern database systems, and object-oriented application design.',
    highlight: false
  },
  {
    year: 'July 2021 – May 2024',
    title: 'Bachelor of Computer Applications (BCA)',
    organization: 'Atmiya University, Rajkot',
    status: 'CGPA: 8.9',
    description: 'Graduated with Distinction. Built strong foundational core in C, C++, Java, DBMS, Web Development, and Software Engineering methodologies.',
    highlight: false
  }
];

const LEARNING_TOPICS = [
  { title: 'GUI App with Java', detail: 'Desktop Application Layouts & Event Handling' },
  { title: 'Python for Data Science & AI', detail: 'Data Structures, Dataframes & Analysis Basics' },
  { title: 'Excel Power Tools', detail: 'Advanced Formulas, Data Analysis & Reporting' },
  { title: 'Linear Algebra for ML', detail: 'Vector Operations & Matrix Transformation Fundamentals' }
];

const ProjectMockup = ({ type, title }) => {
  if (type === 'seating') {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 font-mono text-xs overflow-hidden select-none h-full min-h-[220px] flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
          <div className="flex space-x-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
          </div>
          <span className="text-slate-500 text-[10px]">Java + MySQL Seating Matrix</span>
        </div>
        <div className="grid grid-cols-4 gap-2 my-auto">
          {[
            { hall: 'Hall A1', roll: '202401-202430', cap: '30/30', status: 'Full' },
            { hall: 'Hall A2', roll: '202431-202460', cap: '30/30', status: 'Full' },
            { hall: 'Hall B1', roll: '202461-202485', cap: '25/30', status: 'Active' },
            { hall: 'Hall B2', roll: '202486-202510', cap: '25/30', status: 'Active' },
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-800/80 border border-slate-700/50 p-2 rounded text-left">
              <div className="text-emerald-400 font-semibold">{item.hall}</div>
              <div className="text-slate-400 text-[10px] mt-1">{item.roll}</div>
              <div className="flex justify-between items-center mt-2 pt-1 border-t border-slate-700/40">
                <span className="text-slate-300">{item.cap}</span>
                <span className="text-[9px] bg-emerald-950 text-emerald-300 px-1.5 py-0.5 rounded">{item.status}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-slate-950/80 p-2 rounded border border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between mt-3">
          <span>SQL Query: SELECT * FROM hall_allocations WHERE exam_date = CURRENT_DATE;</span>
          <span className="text-emerald-400 font-sans text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded">Success</span>
        </div>
      </div>
    );
  }

  if (type === 'event') {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 text-xs font-sans h-full min-h-[220px] flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
            <span className="text-slate-300 font-medium text-[11px]">Flask Portal UI</span>
          </div>
          <span className="text-slate-500 text-[10px] bg-slate-800 px-2 py-0.5 rounded">Session Active</span>
        </div>
        <div className="space-y-2">
          <div className="bg-slate-800/60 p-2.5 rounded border border-slate-700/50 flex justify-between items-center">
            <div>
              <div className="text-cyan-300 font-medium">Tech Symposium 2026</div>
              <div className="text-slate-400 text-[10px]">Auditorium • 14th Feb</div>
            </div>
            <button className="bg-cyan-500/20 text-cyan-300 text-[10px] border border-cyan-500/40 px-2.5 py-1 rounded">Registered</button>
          </div>
          <div className="bg-slate-800/40 p-2.5 rounded border border-slate-800 flex justify-between items-center">
            <div>
              <div className="text-slate-200 font-medium">Hackathon & Coding Sprint</div>
              <div className="text-slate-400 text-[10px]">Lab 302 • 28th Feb</div>
            </div>
            <button className="bg-slate-700 text-slate-300 text-[10px] px-2.5 py-1 rounded">Register</button>
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-800">
          <span>Role: Student Session</span>
          <span className="text-slate-500">Engine: Python / Flask WSGI</span>
        </div>
      </div>
    );
  }

  // Odoo mockup
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 font-mono text-xs h-full min-h-[220px] flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
        <span className="text-violet-400 font-semibold text-[11px]">odoo.models.Model</span>
        <span className="text-slate-500 text-[10px]">Python ORM & XML Views</span>
      </div>
      <div className="bg-slate-950 p-2.5 rounded border border-slate-800 text-[11px] leading-relaxed text-slate-300">
        <div><span className="text-violet-400">class</span> <span className="text-amber-300">CustomSalesRental</span>(models.Model):</div>
        <div className="pl-4 text-slate-400">_inherit = <span className="text-emerald-300">'sale.order'</span></div>
        <div className="pl-4 mt-1 text-slate-300">rental_period = fields.Integer(<span className="text-emerald-300">'Days'</span>)</div>
        <div className="pl-4 text-purple-300">@api.depends(<span className="text-emerald-300">'order_line'</span>)</div>
        <div className="pl-4 text-slate-300"><span className="text-violet-400">def</span> <span className="text-blue-300">_compute_custom_workflow</span>(self):</div>
        <div className="pl-8 text-slate-500"># Extended business logic & validation wizard</div>
      </div>
      <div className="grid grid-cols-3 gap-1.5 text-[10px] mt-2">
        <div className="bg-slate-800 text-center py-1 rounded text-slate-300">Views / XML</div>
        <div className="bg-slate-800 text-center py-1 rounded text-slate-300">Wizards</div>
        <div className="bg-slate-800 text-center py-1 rounded text-slate-300">Access Rights</div>
      </div>
    </div>
  );
};

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTechCategory, setActiveTechCategory] = useState('All');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText('keyurmaniar199@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const categories = ['All', 'Languages', 'Web & Frameworks', 'Databases', 'Tools', 'Data & Math'];

  const filteredTech = activeTechCategory === 'All' 
    ? TECH_STACK 
    : TECH_STACK.filter(item => item.category === activeTechCategory);

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {}
      <nav className={`fixed top-0 left-0 right-0 z-40 backdrop-blur-md border-b transition-all duration-200 ${
        darkMode ? 'bg-slate-950/80 border-slate-800/80' : 'bg-white/80 border-slate-200'
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="font-mono font-bold text-lg tracking-wider flex items-center space-x-2">
            <span className="text-emerald-500">&gt;</span>
            <span className="tracking-widest">KEYUR.</span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <a href="#work" className="hover:text-emerald-500 transition-colors">Work</a>
            <a href="#experience" className="hover:text-emerald-500 transition-colors">Experience</a>
            <a href="#tech" className="hover:text-emerald-500 transition-colors">Tech Stack</a>
            <a href="#journey" className="hover:text-emerald-500 transition-colors">Journey</a>
            <a href="#about" className="hover:text-emerald-500 transition-colors">About</a>
            <a href="#contact" className="hover:text-emerald-500 transition-colors">Contact</a>
          </div>

          {/* Right Actions & Social Links */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="https://github.com/keyur" 
              target="_blank" 
              rel="noreferrer"
              className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-slate-800 text-slate-400 hover:text-white' : 'hover:bg-slate-200 text-slate-600 hover:text-slate-900'}`}
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a 
              href="https://linkedin.com/in/keyur" 
              target="_blank" 
              rel="noreferrer"
              className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-slate-800 text-slate-400 hover:text-white' : 'hover:bg-slate-200 text-slate-600 hover:text-slate-900'}`}
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            
            <div className={`w-px h-4 ${darkMode ? 'bg-slate-800' : 'bg-slate-300'}`}></div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-slate-800 text-amber-400' : 'hover:bg-slate-200 text-slate-700'}`}
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-3 md:hidden">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg text-amber-400"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg ${darkMode ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-200'}`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className={`md:hidden border-b px-4 pt-2 pb-6 space-y-3 ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
            <a 
              href="#work" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium hover:text-emerald-500"
            >
              Work
            </a>
            <a 
              href="#experience" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium hover:text-emerald-500"
            >
              Experience
            </a>
            <a 
              href="#tech" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium hover:text-emerald-500"
            >
              Tech Stack
            </a>
            <a 
              href="#journey" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium hover:text-emerald-500"
            >
              Journey
            </a>
            <a 
              href="#about" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium hover:text-emerald-500"
            >
              About
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium hover:text-emerald-500"
            >
              Contact
            </a>
            <div className="pt-3 border-t border-slate-800 flex items-center space-x-4">
              <a href="https://github.com/keyur" target="_blank" rel="noreferrer" className="flex items-center space-x-1 text-xs text-slate-400">
                <Github className="w-4 h-4" /> <span>GitHub</span>
              </a>
              <a href="https://linkedin.com/in/keyur" target="_blank" rel="noreferrer" className="flex items-center space-x-1 text-xs text-slate-400">
                <Linkedin className="w-4 h-4" /> <span>LinkedIn</span>
              </a>
            </div>
          </div>
        )}
      </nav>

      {}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 relative overflow-hidden">
        {/* Subtle background grid pattern */}
        <div className={`absolute inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none`}></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Status Tag */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-8 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Currently building & learning at Odoo India</span>
          </div>

          {/* Main Headline */}
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] mb-6">
              Building software that turns ideas into working systems.
            </h1>
            <p className={`text-lg sm:text-xl font-normal leading-relaxed mb-8 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Software Developer specializing in core application architecture, enterprise business workflows, database modeling, and full-stack software development.
            </p>
          </div>

          {/* Action CTAs & Identity Tag */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
            <a 
              href="#work" 
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold text-sm transition-all shadow-lg shadow-emerald-500/20"
            >
              <span>View My Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a 
              href="#contact" 
              className={`w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-lg border font-medium text-sm transition-all ${
                darkMode ? 'border-slate-800 hover:bg-slate-900 text-slate-300' : 'border-slate-300 hover:bg-slate-100 text-slate-700'
              }`}
            >
              <span>Let's Connect</span>
            </a>
          </div>

          {/* Quick Details Ribbon */}
          <div className={`pt-8 border-t grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs ${darkMode ? 'border-slate-800/80 text-slate-400' : 'border-slate-200 text-slate-600'}`}>
            <div>
              <div className="text-slate-500 font-mono text-[10px] uppercase tracking-wider mb-1">Developer</div>
              <div className="font-semibold text-sm text-slate-200 dark:text-slate-200 text-slate-800">Keyur Maniar</div>
            </div>
            <div>
              <div className="text-slate-500 font-mono text-[10px] uppercase tracking-wider mb-1">Location</div>
              <div className="font-medium">Morbi, Gujarat, India</div>
            </div>
            <div>
              <div className="text-slate-500 font-mono text-[10px] uppercase tracking-wider mb-1">Education</div>
              <div className="font-medium">MCA candidate (2026)</div>
            </div>
            <div>
              <div className="text-slate-500 font-mono text-[10px] uppercase tracking-wider mb-1">Core Tech</div>
              <div className="font-medium">Java • Python • SQL • Odoo</div>
            </div>
          </div>

        </div>
      </section>

      {}
      <section className={`py-20 border-t ${darkMode ? 'border-slate-900 bg-slate-950/50' : 'border-slate-200 bg-white'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-14">
            <h2 className="text-xs font-mono text-emerald-500 uppercase tracking-widest mb-2">&gt; Capabilities</h2>
            <p className="text-2xl sm:text-3xl font-bold tracking-tight">How I turn technical concepts into functional software</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHAT_I_BUILD.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div 
                  key={idx}
                  className={`p-6 sm:p-8 rounded-xl border transition-all duration-300 relative group flex flex-col justify-between ${
                    darkMode 
                      ? 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/80' 
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300 hover:shadow-md'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-sm text-slate-500">{card.number}</span>
                      <div className={`p-2.5 rounded-lg ${darkMode ? 'bg-slate-800 text-emerald-400' : 'bg-slate-200 text-slate-800'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-3">{card.title}</h3>
                    <p className={`text-sm leading-relaxed mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      {card.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/40">
                    {card.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx} 
                        className={`text-xs font-mono px-2.5 py-1 rounded-md ${
                          darkMode ? 'bg-slate-800/80 text-slate-300' : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {}
      <section id="work" className="py-24 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <h2 className="text-xs font-mono text-emerald-500 uppercase tracking-widest mb-2">&gt; Selected Work</h2>
              <p className="text-3xl sm:text-4xl font-bold tracking-tight">Applications & Engineering Projects</p>
            </div>
            <p className={`text-sm mt-2 md:mt-0 max-w-md ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Practical systems built to address administrative, academic, and business needs. Click any card to view detailed case study breakdown.
            </p>
          </div>

          <div className="space-y-12">
            {PROJECTS.map((proj) => (
              <div 
                key={proj.id}
                className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
                  darkMode ? 'bg-slate-900/50 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 items-center">
                  
                  {/* Left Project Info */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex items-center space-x-3">
                      <span className="text-xs font-mono px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {proj.category}
                      </span>
                      <span className="text-xs text-slate-500 font-mono">• {proj.type}</span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold mb-2">{proj.title}</h3>
                      <p className="text-sm font-medium text-emerald-400 mb-3">{proj.subtitle}</p>
                      <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        {proj.shortDesc}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {proj.tech.map((t, idx) => (
                        <span 
                          key={idx} 
                          className={`text-xs font-mono px-2.5 py-1 rounded ${
                            darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4">
                      <button
                        onClick={() => setSelectedProject(proj)}
                        className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 font-medium text-sm transition-colors"
                      >
                        <span>Explore Case Study</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Right Conceptual UI Mockup */}
                  <div className="lg:col-span-5 h-full">
                    <ProjectMockup type={proj.mockupType} title={proj.title} />
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto backdrop-blur-md bg-slate-950/80 animate-in fade-in duration-200">
          <div 
            className={`relative w-full max-w-4xl rounded-2xl border my-auto max-h-[90vh] overflow-y-auto ${
              darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900 shadow-2xl'
            }`}
          >
            {/* Modal Header */}
            <div className={`sticky top-0 z-20 px-6 py-5 border-b flex items-center justify-between backdrop-blur-md ${
              darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200'
            }`}>
              <div>
                <span className="text-xs font-mono text-emerald-500 uppercase">{selectedProject.category}</span>
                <h3 className="text-xl font-bold">{selectedProject.title}</h3>
              </div>
              <button 
                onClick={() => setSelectedProject(null)}
                className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-slate-800 text-slate-400 hover:text-white' : 'hover:bg-slate-100 text-slate-600'}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body Case Study Details */}
            <div className="p-6 sm:p-8 space-y-8 font-sans">
              
              {/* Overview */}
              <div>
                <h4 className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">Overview</h4>
                <p className={`text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  {selectedProject.overview}
                </p>
              </div>

              {/* Problem & Approach Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <h4 className="text-sm font-semibold text-rose-400 mb-2 flex items-center space-x-1.5">
                    <span>The Problem Context</span>
                  </h4>
                  <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {selectedProject.problem}
                  </p>
                </div>
                <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <h4 className="text-sm font-semibold text-emerald-400 mb-2 flex items-center space-x-1.5">
                    <span>Technical Approach</span>
                  </h4>
                  <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {selectedProject.approach}
                  </p>
                </div>
              </div>

              {/* Features List */}
              {selectedProject.keyFeatures && (
                <div>
                  <h4 className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-3">Key Features & Functional Workflow</h4>
                  <ul className="space-y-2.5">
                    {selectedProject.keyFeatures.map((f, i) => (
                      <li key={i} className="flex items-start space-x-3 text-sm">
                        <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Specific features for college event system */}
              {selectedProject.adminFeatures && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-3">Admin Features</h4>
                    <ul className="space-y-2">
                      {selectedProject.adminFeatures.map((af, i) => (
                        <li key={i} className="text-sm flex items-start space-x-2">
                          <span className="text-cyan-400">•</span>
                          <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{af}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-3">Student Features</h4>
                    <ul className="space-y-2">
                      {selectedProject.studentFeatures.map((sf, i) => (
                        <li key={i} className="text-sm flex items-start space-x-2">
                          <span className="text-emerald-400">•</span>
                          <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{sf}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Tech Stack Tags */}
              <div>
                <h4 className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-3">Technologies Leveraged</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t, idx) => (
                    <span key={idx} className={`text-xs font-mono px-3 py-1.5 rounded-lg border ${
                      darkMode ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-200 text-slate-800'
                    }`}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Takeaway / What I learned */}
              <div className={`p-5 rounded-xl border ${darkMode ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300' : 'bg-emerald-50 border-emerald-200 text-emerald-900'}`}>
                <h4 className="text-xs font-mono uppercase tracking-wider mb-1 font-semibold">Technical Takeaway</h4>
                <p className="text-sm leading-relaxed">{selectedProject.learned}</p>
              </div>

            </div>

            {/* Modal Footer */}
            <div className={`px-6 py-4 border-t flex justify-end ${darkMode ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-50'}`}>
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold text-sm transition-colors"
              >
                Close Case Study
              </button>
            </div>
          </div>
        </div>
      )}

      {}
      <section id="experience" className={`py-24 border-t ${darkMode ? 'border-slate-900 bg-slate-950' : 'border-slate-200 bg-slate-50/50'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-16">
            <h2 className="text-xs font-mono text-emerald-500 uppercase tracking-widest mb-2">&gt; Enterprise Experience</h2>
            <h3 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">From requirements to working business logic.</h3>
            <p className={`text-base leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              At Odoo India (Feb 2026 – Present), I work on extending standard enterprise applications beyond default capabilities—building custom business logic, wizards, inherited views, and ORM behavior around real organizational requirements.
            </p>
          </div>

          {/* Odoo Workflow Architecture Interactive Pipeline */}
          <div className={`p-6 sm:p-8 rounded-2xl border mb-12 ${darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
            <h4 className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-6">Odoo Customization & Execution Pipeline</h4>
            
            <div className="grid grid-cols-2 md:grid-cols-6 gap-3 text-center">
              {[
                { step: '01', title: 'Requirement', detail: 'Business Rules & Mapping' },
                { step: '02', title: 'Business Logic', detail: 'Python Computes & Constraints' },
                { step: '03', title: 'Models / ORM', detail: 'Schema & Field Extension' },
                { step: '04', title: 'Views / XML', detail: 'Form, List & Kanban Inheritance' },
                { step: '05', title: 'Wizards', detail: 'Transient Dialog Execution' },
                { step: '06', title: 'Debug & Test', detail: 'Security, Rules & Optimization' },
              ].map((item, idx) => (
                <div key={idx} className={`p-3.5 rounded-xl border flex flex-col justify-between ${
                  darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <span className="text-[10px] font-mono text-emerald-500 font-bold">{item.step}</span>
                  <div className="text-xs font-bold my-1.5">{item.title}</div>
                  <div className="text-[10px] text-slate-500">{item.detail}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Odoo Competencies Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`p-6 rounded-xl border ${darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="text-emerald-400 mb-3 font-mono text-sm font-semibold">01 / ORM & Logic</div>
              <h4 className="font-bold text-lg mb-2">Python & ORM Customization</h4>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Writing clean model extensions, field computes, onchange triggers, and domain constraints for Sales & Rental applications.
              </p>
            </div>

            <div className={`p-6 rounded-xl border ${darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="text-emerald-400 mb-3 font-mono text-sm font-semibold">02 / Architecture</div>
              <h4 className="font-bold text-lg mb-2">XML Views & Inheritance</h4>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Modifying standard Odoo forms, trees, and search views cleanly using XPath inheritance patterns without breaking upstream updates.
              </p>
            </div>

            <div className={`p-6 rounded-xl border ${darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="text-emerald-400 mb-3 font-mono text-sm font-semibold">03 / Security & Flow</div>
              <h4 className="font-bold text-lg mb-2">Wizards & Access Control</h4>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Developing interactive multi-step wizards (`ir.actions.act_window`), CSV access rules, and record security policies.
              </p>
            </div>
          </div>

        </div>
      </section>

      {}
      <section id="tech" className="py-24 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-xs font-mono text-emerald-500 uppercase tracking-widest mb-2">&gt; Technical Tooling</h2>
              <p className="text-3xl sm:text-4xl font-bold tracking-tight">Languages & Technologies</p>
            </div>
            
            {/* Category Filter Buttons */}
            <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTechCategory(cat)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                    activeTechCategory === cat
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : darkMode 
                        ? 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800' 
                        : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Tech Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTech.map((item, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border transition-all duration-200 group flex items-start justify-between ${
                  darkMode 
                    ? 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900' 
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-semibold text-base group-hover:text-emerald-400 transition-colors">
                      {item.name}
                    </span>
                  </div>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {item.description}
                  </p>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800/60 text-slate-400 border border-slate-700/50 shrink-0 ml-2">
                  {item.category}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {}
      <section id="journey" className={`py-24 border-t ${darkMode ? 'border-slate-900 bg-slate-950/60' : 'border-slate-200 bg-slate-50'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Timeline - Left Column */}
            <div className="lg:col-span-7">
              <h2 className="text-xs font-mono text-emerald-500 uppercase tracking-widest mb-2">&gt; My Journey</h2>
              <h3 className="text-3xl font-bold tracking-tight mb-8">Education & Internship Pathway</h3>

              <div className="relative pl-6 border-l-2 border-slate-800 space-y-10">
                {JOURNEY.map((item, idx) => (
                  <div key={idx} className="relative group">
                    
                    {/* Node Dot */}
                    <div className={`absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full border-2 ${
                      item.highlight 
                        ? 'bg-emerald-500 border-slate-950 ring-4 ring-emerald-500/20' 
                        : 'bg-slate-800 border-slate-700'
                    }`}></div>

                    <div className="flex items-center space-x-3 mb-1">
                      <span className="text-xs font-mono text-emerald-400 font-semibold">{item.year}</span>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                        item.highlight 
                          ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30' 
                          : 'bg-slate-800 text-slate-400'
                      }`}>
                        {item.status}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold">{item.title}</h4>
                    <div className="text-xs text-slate-400 font-medium mb-2">{item.organization}</div>
                    <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications & Specialized Learning - Right Column */}
            <div className="lg:col-span-5">
              <h2 className="text-xs font-mono text-emerald-500 uppercase tracking-widest mb-2">&gt; Learning & Certifications</h2>
              <h3 className="text-3xl font-bold tracking-tight mb-8">Specialized Learning</h3>

              <div className="space-y-4">
                {LEARNING_TOPICS.map((topic, idx) => (
                  <div 
                    key={idx}
                    className={`p-4 rounded-xl border flex items-start space-x-3 transition-colors ${
                      darkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
                    }`}
                  >
                    <BookOpen className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-sm">{topic.title}</h4>
                      <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        {topic.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Language Proficiency Badge */}
              <div className={`mt-8 p-5 rounded-xl border ${darkMode ? 'bg-slate-900/30 border-slate-800' : 'bg-white border-slate-200'}`}>
                <h4 className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">Spoken Languages</h4>
                <div className="flex space-x-4 text-sm font-medium">
                  <span className="flex items-center space-x-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400"></span><span>English</span></span>
                  <span className="flex items-center space-x-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400"></span><span>Gujarati</span></span>
                  <span className="flex items-center space-x-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400"></span><span>Hindi</span></span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {}
      <section id="about" className="py-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xs font-mono text-emerald-500 uppercase tracking-widest mb-2">&gt; About Me</h2>
          <h3 className="text-3xl font-bold tracking-tight mb-6">Developer Mindset & Approach</h3>
          
          <div className={`text-base sm:text-lg leading-relaxed space-y-4 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            <p>
              I am a Software Developer driven by turning real business requirements into practical, well-structured software. My technical foundation spans object-oriented application development in Java and C++, custom enterprise workflow customization in Odoo, and web application development using Python and relational databases.
            </p>
            <p className="text-sm sm:text-base text-slate-400">
              Rather than theoretical concepts alone, I enjoy understanding the complete lifecycle of software—from data modeling and backend logic to user interfaces and debugging complex application behavior.
            </p>
          </div>
        </div>
      </section>

      {}
      <section id="contact" className={`py-24 border-t ${darkMode ? 'border-slate-900 bg-slate-950' : 'border-slate-200 bg-slate-900 text-white'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-xs font-mono text-emerald-400 uppercase tracking-widest">&gt; Let's Connect</h2>
            <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Have a problem worth building?</h3>
            <p className="text-slate-400 text-lg">
              Let's talk about software engineering, practical applications, custom workflows, or new developer opportunities.
            </p>

            {/* Direct Interactive Action Buttons */}
            <div className="pt-6 flex flex-wrap justify-center gap-4">
              <a
                href="mailto:keyurmaniar199@gmail.com"
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-emerald-500/20"
              >
                <Mail className="w-4 h-4" />
                <span>Email Me</span>
              </a>

              <button
                onClick={copyEmailToClipboard}
                className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-sm font-medium transition-all"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Email Copied!</span>
                  </>
                ) : (
                  <span>Copy Address</span>
                )}
              </button>

              <a
                href="https://linkedin.com/in/keyur"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-sm font-medium transition-all"
              >
                <Linkedin className="w-4 h-4 text-cyan-400" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </a>

              <a
                href="https://github.com/keyur"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-sm font-medium transition-all"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

            {/* Direct Details Box */}
            <div className="pt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono text-slate-400 border-t border-slate-800/80 mt-10">
              <div className="flex items-center justify-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>Morbi, Gujarat, India</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>+91 9510336939</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span>keyurmaniar199@gmail.com</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {}
      <footer className={`py-8 border-t text-xs ${
        darkMode ? 'bg-slate-950 border-slate-900 text-slate-500' : 'bg-slate-100 border-slate-200 text-slate-600'
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center space-x-2 font-mono">
            <span className="text-emerald-500 font-bold">&gt;</span>
            <span className="font-bold tracking-wider text-slate-300">KEYUR MANIAR</span>
            <span className="text-slate-600">|</span>
            <span>Software Developer</span>
          </div>

          <div className="flex items-center space-x-6 text-slate-400">
            <a href="https://github.com/keyur" target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors">
              GitHub
            </a>
            <a href="https://linkedin.com/in/keyur" target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors">
              LinkedIn
            </a>
            <a href="mailto:keyurmaniar199@gmail.com" className="hover:text-emerald-400 transition-colors">
              Email
            </a>
          </div>

          <div>
            © 2026 Keyur Maniar. Built with React & Tailwind CSS.
          </div>

        </div>
      </footer>

    </div>
  );
}