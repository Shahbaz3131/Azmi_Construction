import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Set up larger limits for base64 image uploads
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Data Directory paths
const DATA_DIR = path.join(__dirname, "data");
const PROJECTS_FILE = path.join(DATA_DIR, "projects.json");
const TESTIMONIALS_FILE = path.join(DATA_DIR, "testimonials.json");
const SERVICES_FILE = path.join(DATA_DIR, "services.json");
const COMPANY_FILE = path.join(DATA_DIR, "company.json");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

// Ensure Data Directory and Files exist with initial premium seed data
function initializeDatabase() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  // Seed Company Information
  if (!fs.existsSync(COMPANY_FILE)) {
    const initialCompany = {
      name: "Azmi Construction",
      founder: "Er. Q. Z. Azmi",
      qualification: "Diploma in Civil Engineering",
      experience: "25+ Years",
      address: "Near Millat School, Haji Nagar, Akot File, Akola, Maharashtra - 444001",
      phone: "+91 8149779919",
      email: "shahbazazmi414@gmail.com",
      regions: ["Uttar Pradesh", "Mumbai", "Akola"],
      vision: "Become one of India's most trusted civil engineering and construction companies through structural perfection and unmatched reliability.",
      mission: "Deliver high-quality client-centric construction solutions with utmost integrity, strict adhering to structural safety, transparent pricing, and timely execution of every dream build.",
    };
    fs.writeFileSync(COMPANY_FILE, JSON.stringify(initialCompany, null, 2));
  }

  // Seed Services
  if (!fs.existsSync(SERVICES_FILE)) {
    const initialServices = [
      {
        id: "srv-1",
        iconName: "Home",
        title: "Residential Building Construction",
        description: "Designing and building premium individual homes, custom townhouses, and luxury bungalows with elite craftsmanship and structural persistence.",
        detailedDescription: "Our residential segment focuses on turning architectural visions into durable family sanctuaries. From premium foundation laying to high-end finish selection, Er. Azmi guides every stage of the build with 25+ years of design-build expertise."
      },
      {
        id: "srv-2",
        iconName: "Building2",
        title: "Commercial Building Construction",
        description: "Modern commercial complex planning, shopping shops, executive plazas, and corporate architectural execution with high aesthetic value.",
        detailedDescription: "High-traffic commercial structures require strategic layout, absolute safety compliance, and beautiful modern design. We construct shopping complexes, retail spaces, and premium office centers tailored for productivity and commercial growth."
      },
      {
        id: "srv-3",
        iconName: "Factory",
        title: "Factory Building Construction",
        description: "Robust specialized factories, large-span sheds, and commercial assembly flooring built with heavy-duty structural reinforcement.",
        detailedDescription: "We build high-capacity factory workspaces containing heavy-duty PEB structural spans, vacuum-dewatered industrial floorings, and optimal utility pathways, ensuring a fully durable, secure, and productive industrial habitat."
      },
      {
        id: "srv-4",
        iconName: "HardHat",
        title: "Industrial Construction",
        description: "Large-tier infrastructure plants, processing mills, warehouses, and heavy-duty structural concrete grids designed for high-stress operations.",
        detailedDescription: "Our industrial civil engineering solutions feature reinforced heavy concrete foundations, seismic-safe structural grids, expert chemical treatment, and premium compliance standards to handle maximum mechanical operations."
      },
      {
        id: "srv-5",
        iconName: "Compass",
        title: "Structural Planning & Architecture",
        description: "Advanced structural load calculations, column positioning blueprint analysis, and complete safety drafting to ensure lifelong building resilience.",
        detailedDescription: "Safety is our absolute pride. Utilizing Er. Azmi's expert structural planning, we carry out intensive concrete load calculations, dynamic beam sizing, and meticulous blueprint drafting to ensure structures remain resilient across centuries."
      },
      {
        id: "srv-6",
        iconName: "Briefcase",
        title: "Turnkey Projects",
        description: "Hassle-free complete end-to-end management from bare ground soil excavation up to key handover, incorporating supreme execution standards.",
        detailedDescription: "Sit back and watch your project come to life. Under our holistic Turnkey delivery solution, we manage architectural drafting, authority authorization, site preparation, concrete foundation, structural framing, finishing, and ultimate luxury handover."
      },
      {
        id: "srv-7",
        iconName: "Layers",
        title: "Building Construction with Material",
        description: "A-Grade certified concrete, top-tier structural steel, customized premium bricks, and all-inclusive high-grade material solutions for elite houses.",
        detailedDescription: "We bring elite structural strength to every cubic meter. Azmi Construction uses only premium, certified concrete, premier structural steel, luxury flooring, and premium plumbing components to secure the lifetime durability of your home."
      },
      {
        id: "srv-8",
        iconName: "Eye",
        title: "Site Supervision & Inspection",
        description: "Continuous direct supervision by highly experienced engineers on-site to inspect material standards, layout accuracy, and worker safety protocols.",
        detailedDescription: "We maintain highly rigorous, real-time site inspections. Our civil experts evaluate concrete mixture ratios, rebar spacings, brick alignment layers, structural compliance, and worker health and safety parameters daily."
      },
      {
        id: "srv-9",
        iconName: "Wrench",
        title: "Renovation & Remodeling",
        description: "Transforming older residential spaces, remodeling dated facades, and strengthening vintage concrete foundations into luxury contemporary layouts.",
        detailedDescription: "We perform high-end structural modernizations, including load-bearing wall modifications, kitchen styling upgrades, toilet remodeling, and historic concrete fortification, fully maintaining safety throughout."
      },
      {
        id: "srv-10",
        iconName: "FileCheck",
        title: "Civil Engineering Consultancy",
        description: "Professional structural audit reports, digital soil compliance briefings, budget estimation, and premium material quality advisory services.",
        detailedDescription: "Empower your projects with professional analysis. We deliver accurate cost estimations, material testing assessments, structural health reports, and professional feasibility checklists to keep projects fully optimized."
      }
    ];
    fs.writeFileSync(SERVICES_FILE, JSON.stringify(initialServices, null, 2));
  }

  // Seed Projects
  if (!fs.existsSync(PROJECTS_FILE)) {
    const initialProjects = [
      {
        id: "proj-1",
        title: "The Royal Pearl Villa",
        description: "An ultra-premium, modern luxury villa featuring a spacious, double-height visual lobby, smart climate ventilation, and world-class landscaping layout.",
        category: "Luxury Villas",
        images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"],
        location: "Mumbai, Maharashtra",
        type: "Completed",
        completionDate: "2018-10-12",
        areaCovered: "8,500 sq ft",
        constructionDetails: "Constructed utilizing high-grade M25 concrete, top-quality seismic-resistant structural rebar, premium italian marble interior paneling, and weather-proof facade textures.",
        isFeatured: true
      },
      {
        id: "proj-2",
        title: "Haji Nagar Heights Apartment Block",
        description: "A premium modern residential and commercial apartment block spanning multiple modular units and a secure bottom-floor commercial arcade area.",
        category: "Apartments",
        images: ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"],
        location: "Haji Nagar, Akola, Maharashtra",
        type: "Ongoing",
        completionDate: "2026-11-20",
        areaCovered: "32,000 sq ft",
        constructionDetails: "Structured concrete foundation with detailed column spacing. Currently completing plumbing conduits, plastering layers, and integrated drainage design systems.",
        isFeatured: true
      },
      {
        id: "proj-3",
        title: "UP State Textile Manufacturing Plant",
        description: "A massive industrial textile factory built using premium heavy-duty pre-engineered steel buildings (PEB) layout and high-grade industrial vacuum floorings.",
        category: "Factory Buildings",
        images: ["https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=1200&q=80"],
        location: "Kanpur, Uttar Pradesh",
        type: "Completed",
        completionDate: "2012-05-18",
        areaCovered: "45,000 sq ft",
        constructionDetails: "Heavy steel-span design with absolute safety standards, specialized fire barrier boundaries, high-capacity machinery concrete pedestals, and comprehensive mechanical exhaust systems.",
        isFeatured: true
      },
      {
        id: "proj-4",
        title: "Millat Commercial Shopping Arcade",
        description: "A landmark commercial multi-story complex providing spacious ground-floor shops, premium first-floor retail avenues, and top-floor corporate office chambers.",
        category: "Commercial Buildings",
        images: ["https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"],
        location: "Akot File Road, Akola, Maharashtra",
        type: "Completed",
        completionDate: "2024-03-15",
        areaCovered: "12,500 sq ft",
        constructionDetails: "Modern glass curtain wall framing, optimized double column reinforced pillars, comprehensive central electrical conduits, and high-quality premium stone flooring accents.",
        isFeatured: true
      },
      {
        id: "proj-5",
        title: "Premium Independent Family Bungalow",
        description: "An elegant, contemporary minimal house featuring natural light-well layouts, modern kitchen spacing, and a durable structure built using finest materials.",
        category: "Residential Houses",
        images: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"],
        location: "Near Millat School, Haji Nagar, Akola",
        type: "Completed",
        completionDate: "2023-01-10",
        areaCovered: "3,200 sq ft",
        constructionDetails: "Built fully with premium fly-ash bricks, specialized water-proof plastering material, bespoke teakwood doors, and structural engineering layout designed for multi-tier loads.",
        isFeatured: false
      },
      {
        id: "proj-6",
        title: "Industrial Logistics Warehouse & Storage",
        description: "High-roof logistics facility featuring heavy multi-load distribution systems, specialized dock levelers, and premium durable safety structures.",
        category: "Industrial Projects",
        images: ["https://images.unsplash.com/photo-1504307651254-35680f356df1?auto=format&fit=crop&w=1200&q=80"],
        location: "Bhiwandi, Mumbai outskirts, Maharashtra",
        type: "Completed",
        completionDate: "2020-07-30",
        areaCovered: "28,000 sq ft",
        constructionDetails: "Equipped with specialized high-level concrete retaining boundaries, pre-stressed roof girders, complete storm-water management pipelines, and perimeter security layout.",
        isFeatured: false
      },
      {
        id: "proj-7",
        title: "Haji Nagar Residence Renovation",
        description: "A complete overhaul and modernization of a vintage family structure, improving load capacity and styling the interiors.",
        category: "Renovation Projects",
        images: ["https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80"],
        location: "Haji Nagar, Akola, Maharashtra",
        type: "Completed",
        completionDate: "2025-02-14",
        areaCovered: "2,100 sq ft",
        constructionDetails: "Retrofitted concrete column casings to increase structural carrying capacity, integrated ultra-modern water-resistant acoustic ceilings, and fully updated electrical conduits.",
        isFeatured: false
      }
    ];
    fs.writeFileSync(PROJECTS_FILE, JSON.stringify(initialProjects, null, 2));
  }

  // Seed Testimonials
  if (!fs.existsSync(TESTIMONIALS_FILE)) {
    const initialTestimonials = [
      {
        id: "test-1",
        clientName: "Shaikh Farhan",
        role: "Commercial Complex Investor",
        stars: 5,
        reviewText: "Er. Q. Z. Azmi is an exceptional civil engineer. He oversaw our shopping arcade construction near Haji Nagar in Akola. The quality of materials, absolute structural expertise, and honest pricing exceeded expectations. A truly premium building partner!",
        location: "Akola, Maharashtra"
      },
      {
        id: "test-2",
        clientName: "Rajesh K. Mehta",
        role: "Managing Director, Luxury Lifespaces",
        stars: 5,
        reviewText: "We hired Azmi Construction for an elite custom villa development in Mumbai and are thoroughly impressed. Their attention to minor structural details, load calculation reports, and professional project organization are completely superior. Recommended!",
        location: "Mumbai, Maharashtra"
      },
      {
        id: "test-3",
        clientName: "Aditya Vikram Singh",
        role: "Founder, Avadh Textiles",
        stars: 5,
        reviewText: "Azmi Construction successfully managed and delivered our state industrial plant in UP. From structural steel planning to concrete execution, everything was handled on-time, transparently, and with outstanding site supervision.",
        location: "Lucknow, Uttar Pradesh"
      }
    ];
    fs.writeFileSync(TESTIMONIALS_FILE, JSON.stringify(initialTestimonials, null, 2));
  }

  // Seed Leads File
  if (!fs.existsSync(LEADS_FILE)) {
    const initialLeads = [
      {
        id: "lead-1",
        name: "Waseem Khan",
        email: "waseem_akola@yahoo.com",
        phone: "+91 9876543210",
        projectType: "Residential Houses",
        message: "Hello Azmi Construction, I would like to build a 2-story family house in Akola soon. I am looking for structural planning and construction with material options. Let us connect.",
        date: "2026-06-12T14:24:00Z",
        status: "New"
      }
    ];
    fs.writeFileSync(LEADS_FILE, JSON.stringify(initialLeads, null, 2));
  }
}

initializeDatabase();

// Helpers to read/write JSON files safely
function readJSON(filePath: string) {
  try {
    const content = fs.readFileSync(filePath, "utf8");
    return JSON.parse(content);
  } catch (error) {
    console.error(`Error reading file ${filePath}`, error);
    return [];
  }
}

function writeJSON(filePath: string, data: any) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (error) {
    console.error(`Error writing file ${filePath}`, error);
    return false;
  }
}

// Authentication Middlewares
const ADMIN_TOKEN = "azmi_executive_secure_credential_token_2026";
const ADMIN_PASS = process.env.ADMIN_PASSWORD || "admin123";

function authenticateAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  if (authHeader === `Bearer ${ADMIN_TOKEN}` || req.query.token === ADMIN_TOKEN) {
    next();
  } else {
    res.status(401).json({ error: "Unauthorized access to Azmi secure endpoints" });
  }
}

// PUBLIC ENDPOINTS

// Get Company Info
app.get("/api/company-info", (req, res) => {
  const info = readJSON(COMPANY_FILE);
  res.json(info);
});

// Update Company Info (Admin)
app.put("/api/company-info", authenticateAdmin, (req, res) => {
  const isOk = writeJSON(COMPANY_FILE, req.body);
  if (isOk) {
    res.json({ message: "Company profile updated successfully!", data: req.body });
  } else {
    res.status(500).json({ error: "Failed to persist company profile changes." });
  }
});

// Get Projects
app.get("/api/projects", (req, res) => {
  const projects = readJSON(PROJECTS_FILE);
  res.json(projects);
});

// Add Project (Admin)
app.post("/api/projects", authenticateAdmin, (req, res) => {
  const projects = readJSON(PROJECTS_FILE);
  const newProject = {
    id: `proj-${Date.now()}`,
    ...req.body
  };
  projects.unshift(newProject); // Prepend new project for latest-first display
  const isOk = writeJSON(PROJECTS_FILE, projects);
  if (isOk) {
    res.status(201).json({ message: "Project created in database successfully!", project: newProject });
  } else {
    res.status(500).json({ error: "Could not save project to file system." });
  }
});

// Edit Project (Admin)
app.put("/api/projects/:id", authenticateAdmin, (req, res) => {
  const projectId = req.params.id;
  const projects = readJSON(PROJECTS_FILE);
  const index = projects.findIndex((p: any) => p.id === projectId);
  if (index === -1) {
    return res.status(404).json({ error: "Project not found in database." });
  }
  projects[index] = { ...projects[index], ...req.body };
  const isOk = writeJSON(PROJECTS_FILE, projects);
  if (isOk) {
    res.json({ message: "Project updated dynamically!", project: projects[index] });
  } else {
    res.status(500).json({ error: "Failed to edit project in database file." });
  }
});

// Delete Project (Admin)
app.delete("/api/projects/:id", authenticateAdmin, (req, res) => {
  const projectId = req.params.id;
  const projects = readJSON(PROJECTS_FILE);
  const filtered = projects.filter((p: any) => p.id !== projectId);
  const isOk = writeJSON(PROJECTS_FILE, filtered);
  if (isOk) {
    res.json({ message: "Project deleted dynamically!" });
  } else {
    res.status(500).json({ error: "Failed to delete project form database file." });
  }
});

// Get Services
app.get("/api/services", (req, res) => {
  const services = readJSON(SERVICES_FILE);
  res.json(services);
});

// Edit Services Link (Admin)
app.put("/api/services", authenticateAdmin, (req, res) => {
  const isOk = writeJSON(SERVICES_FILE, req.body);
  if (isOk) {
    res.json({ message: "Services list modernized successfully!", data: req.body });
  } else {
    res.status(500).json({ error: "Failed to record service modifications." });
  }
});

// Get Testimonials
app.get("/api/testimonials", (req, res) => {
  const testimonials = readJSON(TESTIMONIALS_FILE);
  res.json(testimonials);
});

// Add Testimonial (Admin)
app.post("/api/testimonials", authenticateAdmin, (req, res) => {
  const testimonials = readJSON(TESTIMONIALS_FILE);
  const newTestimonial = {
    id: `test-${Date.now()}`,
    ...req.body
  };
  testimonials.unshift(newTestimonial);
  const isOk = writeJSON(TESTIMONIALS_FILE, testimonials);
  if (isOk) {
    res.status(201).json({ message: "Testimonial logged in database!", data: newTestimonial });
  } else {
    res.status(500).json({ error: "Failed storing review feedback." });
  }
});

// Delete Testimonial (Admin)
app.delete("/api/testimonials/:id", authenticateAdmin, (req, res) => {
  const testimonialId = req.params.id;
  const testimonials = readJSON(TESTIMONIALS_FILE);
  const filtered = testimonials.filter((t: any) => t.id !== testimonialId);
  const isOk = writeJSON(TESTIMONIALS_FILE, filtered);
  if (isOk) {
    res.json({ message: "Testimonial removed successfully." });
  } else {
    res.status(500).json({ error: "Failed removing testimonial." });
  }
});

// POST Contact Form Lead (Public)
app.post("/api/contact", (req, res) => {
  const leads = readJSON(LEADS_FILE);
  const { name, email, phone, projectType, message } = req.body;
  if (!name || !phone) {
    return res.status(400).json({ error: "Name and Phone values are required to submit construction lead." });
  }
  const newLead = {
    id: `lead-${Date.now()}`,
    name,
    email: email || "No Email Provided",
    phone,
    projectType: projectType || "General Consultation",
    message: message || "Interested in services.",
    date: new Date().toISOString(),
    status: "New"
  };
  leads.unshift(newLead);
  const isOk = writeJSON(LEADS_FILE, leads);
  if (isOk) {
    res.status(201).json({ message: "Lead submitted successfully! Our expert civil team will reach out shortly.", lead: newLead });
  } else {
    res.status(500).json({ error: "Internal server error logging request." });
  }
});

// GET Leads List (Admin)
app.get("/api/leads", authenticateAdmin, (req, res) => {
  const leads = readJSON(LEADS_FILE);
  res.json(leads);
});

// Update Lead Status (Admin)
app.put("/api/leads/:id", authenticateAdmin, (req, res) => {
  const leadId = req.params.id;
  const leads = readJSON(LEADS_FILE);
  const index = leads.findIndex((l: any) => l.id === leadId);
  if (index === -1) {
    return res.status(404).json({ error: "Inquiry lead not identified." });
  }
  leads[index].status = req.body.status || leads[index].status;
  const isOk = writeJSON(LEADS_FILE, leads);
  if (isOk) {
    res.json({ message: "Lead status updated!", data: leads[index] });
  } else {
    res.status(500).json({ error: "Failed to persist updated lead parameter." });
  }
});

// ADMIN AUTHENTICATION
app.post("/api/admin/login", (req, res) => {
  const { password } = req.body;
  if (!password) {
    return res.status(400).json({ error: "Password must be provided." });
  }
  if (password === ADMIN_PASS) {
    res.json({
      success: true,
      token: ADMIN_TOKEN,
      message: "Authorization executive clearance granted."
    });
  } else {
    res.status(401).json({ error: "Invalid construction access password." });
  }
});

// IMAGE COMPRESSION AND BASE64 CONVERSION
// The client will handle client-side image compression and deliver direct base64
// and our system will directly embed them or save to projects data cleanly.
// This handles instant updates without needing local folder permissions configuration and operates seamlessly on Cloud Run!

// START SERVER AND INTEGRATE VITE FOR MIDDLEWARE HADOOPING
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Mounting Vite dev environment middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving build outputs in production environment...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Azmi Construction system executing securely on port ${PORT}`);
  });
}

startServer();
