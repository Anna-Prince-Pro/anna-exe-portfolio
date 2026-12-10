// ============================================================================
// ANNA.EXE — Centralized Portfolio Data
// Edit this file to add projects, experience, honors, lab entries, or notes.
// ============================================================================

window.SITE = {
  identity: {
    name: "Anna Maria Prince",
    handle: "ANNA.EXE",
    email: "annahere04@gmail.com",
    github: "https://github.com/Anna-Prince-Pro",
    linkedin: "https://www.linkedin.com/in/anna-maria-prince-a49146352/"
  },

  focusPhrases: [
    "containerizing full-stack control planes",
    "simulating 64-core Mesh_XY routing anomalies",
    "exploring cloud-native workflows & CI/CD",
    "connecting vision models to physical hardware",
    "building software to inspect how systems work"
  ],

  heroTelemetry: [
    { label: "Building", value: "DevFlow", detail: "Dockerized FastAPI + React + PostgreSQL control plane" },
    { label: "Researching", value: "gem5 Garnet NoC", detail: "Hardware Trojan routing anomalies on 8×8 Mesh_XY" },
    { label: "Program", value: "NeST Super 10", detail: "Exclusive technical cohort · ongoing" },
    { label: "Focus", value: "Systems × Cloud × AI", detail: "Computer Science & Engineering student" }
  ],

  // --------------------------------------------------------------------------
  // 01 / FEATURED PROJECTS
  // Flagship projects ("flagship") render full-width with interactive diagrams.
  // Secondary projects ("secondary") render as an editorial pair.
  // --------------------------------------------------------------------------
  projects: [
    {
      id: "devflow",
      num: "01",
      tier: "flagship",
      diagram: "devflow",
      title: "DevFlow — Cloud-Native Deployment Management Platform",
      badge: { text: "Containerized Control Plane · Active", tone: "active" },
      summary:
        "A full-stack, three-tier containerized platform for registering software projects, tracking multi-environment releases, and enforcing validated deployment lifecycle transitions with strict per-user ownership isolation.",
      stack: [
        "FastAPI 0.115",
        "Python 3.12",
        "React 18",
        "TypeScript",
        "PostgreSQL 15",
        "SQLAlchemy 2.0",
        "Alembic",
        "Docker Compose",
        "Nginx 1.27",
        "GitHub Actions"
      ],
      tabs: [
        {
          id: "implemented",
          label: "Implemented Today",
          intro:
            "Verified directly from the repository source, Docker Compose stack, and GitHub Actions workflow:",
          items: [
            "Three-tier Docker Compose architecture: Nginx 1.27 Alpine reverse proxy (/api/ → backend) serving the React 18 + TypeScript + Vite + Recharts SPA, FastAPI + Uvicorn backend with auto-Alembic migrations, and PostgreSQL 15 with persistent volume & health checks.",
            "Authentication & isolation: bcrypt password hashing (passlib), HS256 JWT Bearer auth (python-jose), strict per-user ownership checks across project and deployment routes, and fail-fast secret validation when APP_ENV=production.",
            "Deployment lifecycle state machine: validated transitions (pending → running → succeeded / failed, plus failed → pending retry) with UTC ISO-8601 serialization and local-timezone browser formatting.",
            "Automated CI (.github/workflows/ci.yml): 35 backend pytest tests on isolated SQLite DB, 10 frontend date/timezone unit tests, TypeScript typecheck (tsc --noEmit), Vite production build, and Docker Compose/Buildx validation."
          ]
        },
        {
          id: "architecture",
          label: "Architecture",
          intro:
            "Clean separation between API routing, service business logic, SQLAlchemy ORM models, and versioned Alembic migrations:",
          items: [
            "API surface under /api/v1/ covering registration/login, project CRUD, global & project-scoped deployment history, and liveness (/health) vs. DB-probed readiness (/ready) endpoints.",
            "Frontend uses React Router v6 protected routes, Axios JWT interceptors (with automatic 401 handling), Tailwind CSS dark UI, and Recharts status distribution views.",
            "Click or hover any tier in the architecture diagram to inspect container ports, responsibilities, and boundaries."
          ]
        },
        {
          id: "roadmap",
          label: "Planned Roadmap",
          planned: true,
          intro:
            "Documented next milestones in the repository README and docs/architecture.md — intentionally separated from what is built today:",
          items: [
            "GitHub OAuth / App installation, repository & branch selection, and HMAC-verified webhook triggers.",
            "Automated build & live hosting orchestration delegating deployments to a PaaS worker with live build logs and preview URLs.",
            "Infrastructure as Code (infrastructure/terraform/) and cloud provisioning (e.g., AWS ECS / RDS) — planned design, not yet implemented."
          ],
          honestyNote:
            "Scope note: DevFlow currently operates as a containerized deployment control plane and audit log. It does not yet execute real builds, clone repositories, or provision live AWS infrastructure."
        }
      ],
      links: [
        {
          label: "Inspect Repository on GitHub",
          href: "https://github.com/Anna-Prince-Pro/devflow-cloud-deployment-platform"
        }
      ],
      repoNote: "35 pytest + 10 frontend unit tests · CI verified"
    },

    {
      id: "gem5-noc",
      num: "02",
      tier: "flagship",
      diagram: "gem5",
      title: "gem5 — Network-on-Chip Routing Hardware Trojan",
      badge: { text: "Architecture Research · Ongoing", tone: "research" },
      summary:
        "Cycle-accurate simulation study of Hardware Trojan–induced routing anomalies inside gem5's Garnet interconnect, quantifying how anomalous routing shifts saturation thresholds, packet latency, and throughput across a 64-core 8×8 Mesh_XY network.",
      stack: [
        "gem5 Simulator",
        "Garnet 3.0",
        "8×8 Mesh_XY",
        "C++",
        "Bash Automation",
        "Hardware Security"
      ],
      tabs: [
        {
          id: "methodology",
          label: "Methodology",
          intro:
            "Automated 20-point injection sweeps scripted directly against build/Garnet_standalone/gem5.opt:",
          items: [
            "Topology & scale: 64 CPUs and 64 directories arranged on an 8×8 Mesh_XY interconnect (--mesh-rows=8) with 4 virtual channels per virtual network (--vcs-per-vnet=4).",
            "Traffic workload: uniform_random synthetic traffic run for 10,000,000 cycles per data point across 20 injection rates (0.02 to 0.40 in 0.02 increments).",
            "Controlled comparison: deterministic XY routing baseline (--routing-algorithm=1) evaluated against custom Trojan routing (--routing-algorithm=2) and fixed-East misrouting scenarios."
          ]
        },
        {
          id: "findings",
          label: "Observed Results",
          intro:
            "Plotted interactively from experiment_results/ CSV logs committed in the repository:",
          items: [
            "Early saturation onset: Baseline XY remains below 15,000 ticks average latency up to injection rate 0.30, saturating near 0.32; the Trojan routing run diverges sharply starting around 0.08–0.10.",
            "Severe latency amplification: At injection rate 0.20, average packet latency increases from 10,255 ticks (baseline) to 190,419 ticks (Trojan)—roughly 18.6× higher under identical traffic.",
            "Throughput collapse under fixed-East misrouting: In trojan_fixed_east_51_80.csv, delivered packets drop from 233,306 (baseline at 0.40) down to 7,965 packets due to path disruption."
          ]
        },
        {
          id: "next",
          label: "Ongoing Work",
          planned: true,
          intro:
            "Current research direction for anomaly detection and countermeasure evaluation:",
          items: [
            "Characterizing router-level latency and flit-buffer signatures that distinguish stealthy routing Trojans from normal congestion.",
            "Evaluating lightweight detection heuristics across additional synthetic traffic patterns beyond uniform_random."
          ]
        }
      ],
      links: [
        {
          label: "View gem5 Research Branch",
          href: "https://github.com/Anna-Prince-Pro/gem5-Routing-Trojan"
        }
      ],
      repoNote: "Branch: trojan-routing-project · 20-rate CSV datasets",
      // Verified verbatim from experiment_results/{baseline_64core_10M,trojan_64core_10M,trojan_fixed_east_51_80}.csv
      dataset: [
        { rate: 0.02, baseLat: 8635.4, trojLat: 8937.1, eastLat: 9814.2, baseRecv: 12685, trojRecv: 12685, eastRecv: 12685 },
        { rate: 0.04, baseLat: 8694.5, trojLat: 9020.9, eastLat: 12022.3, baseRecv: 25415, trojRecv: 25415, eastRecv: 20988 },
        { rate: 0.06, baseLat: 8805.6, trojLat: 9467.0, eastLat: 8600.0, baseRecv: 38425, trojRecv: 38424, eastRecv: 9967 },
        { rate: 0.08, baseLat: 8912.4, trojLat: 15064.3, eastLat: 9033.0, baseRecv: 51179, trojRecv: 51179, eastRecv: 9370 },
        { rate: 0.10, baseLat: 9056.1, trojLat: 33660.9, eastLat: 13056.9, baseRecv: 64067, trojRecv: 64067, eastRecv: 10650 },
        { rate: 0.12, baseLat: 9216.1, trojLat: 54223.1, eastLat: 10712.0, baseRecv: 76813, trojRecv: 76813, eastRecv: 10135 },
        { rate: 0.14, baseLat: 9433.7, trojLat: 84869.2, eastLat: 8934.8, baseRecv: 89301, trojRecv: 89301, eastRecv: 10289 },
        { rate: 0.16, baseLat: 9650.2, trojLat: 114370.4, eastLat: 9143.4, baseRecv: 102047, trojRecv: 102045, eastRecv: 10851 },
        { rate: 0.18, baseLat: 9939.5, trojLat: 140817.2, eastLat: 9711.1, baseRecv: 115011, trojRecv: 115015, eastRecv: 8223 },
        { rate: 0.20, baseLat: 10255.2, trojLat: 190419.3, eastLat: 11314.4, baseRecv: 127693, trojRecv: 127692, eastRecv: 9683 },
        { rate: 0.22, baseLat: 10655.1, trojLat: 255171.6, eastLat: 10194.2, baseRecv: 140565, trojRecv: 140566, eastRecv: 11484 },
        { rate: 0.24, baseLat: 11220.9, trojLat: 332729.8, eastLat: 11171.9, baseRecv: 153429, trojRecv: 153427, eastRecv: 10557 },
        { rate: 0.26, baseLat: 11837.8, trojLat: 444033.2, eastLat: 10305.1, baseRecv: 166209, trojRecv: 164459, eastRecv: 12233 },
        { rate: 0.28, baseLat: 12647.8, trojLat: 527895.1, eastLat: 11650.7, baseRecv: 178837, trojRecv: 172857, eastRecv: 12474 },
        { rate: 0.30, baseLat: 14191.4, trojLat: 581426.8, eastLat: 12196.0, baseRecv: 191627, trojRecv: 180537, eastRecv: 8742 },
        { rate: 0.32, baseLat: 29154.8, trojLat: 635798.9, eastLat: 13371.6, baseRecv: 203929, trojRecv: 187525, eastRecv: 8574 },
        { rate: 0.34, baseLat: 100493.3, trojLat: 680534.6, eastLat: 16695.3, baseRecv: 212680, trojRecv: 194464, eastRecv: 7510 },
        { rate: 0.36, baseLat: 173148.0, trojLat: 701280.9, eastLat: 17012.9, baseRecv: 219993, trojRecv: 202548, eastRecv: 6874 },
        { rate: 0.38, baseLat: 236817.8, trojLat: 731698.0, eastLat: 18185.7, baseRecv: 226407, trojRecv: 208728, eastRecv: 7745 },
        { rate: 0.40, baseLat: 257506.8, trojLat: 756768.8, eastLat: 15111.9, baseRecv: 233306, trojRecv: 215721, eastRecv: 7965 }
      ]
    },

    {
      id: "expense-tracker",
      num: "03",
      tier: "secondary",
      title: "Smart Expense Tracker",
      badge: { text: "Full-Stack Web App", tone: "complete" },
      summary:
        "Personal finance web application built with Flask and MongoDB that turns daily expense entries into category breakdowns, monthly budget alerts, and interactive Chart.js reports.",
      stack: ["Python", "Flask", "MongoDB", "HTML", "Tailwind CSS", "Chart.js"],
      flow: ["Browser Templates", "Flask Routes & Sessions", "MongoDB Collections", "Chart.js Analytics"],
      highlights: [
        "Session-based user signup/login backed by separate MongoDB collections for users, expenses, and monthly budgets.",
        "Full expense CRUD (add, edit, delete) with automatic monthly aggregation and budget-exceeded flash warnings.",
        "Rule-based spending insights highlighting the highest-spend category alongside Chart.js visual reports (/reports)."
      ],
      links: [
        {
          label: "View Code on GitHub",
          href: "https://github.com/Anna-Prince-Pro/Smart-Expense-Tracker-"
        }
      ]
    },

    {
      id: "medicine-inventory",
      num: "04",
      tier: "secondary",
      title: "Medicine Store Inventory Management",
      badge: { text: "Desktop Database Software", tone: "complete" },
      summary:
        "Database-driven desktop software engineered with Java Swing and MySQL for structured pharmacy stock tracking, persistent record management, and relational querying.",
      stack: ["Java", "Java Swing", "MySQL", "JDBC"],
      flow: ["Java Swing UI", "Event & Validation Logic", "JDBC Layer", "MySQL Relational DB"],
      highlights: [
        "Desktop GUI built with Java Swing components designed for straightforward day-to-day inventory record handling.",
        "Relational MySQL persistence via JDBC keeping medicine stock records structured and consistent across sessions.",
        "Focused on bridging object-oriented desktop application design with clean SQL schema operations."
      ],
      links: [],
      repoNote: "Academic / local desktop build"
    }
  ],

  // --------------------------------------------------------------------------
  // 02 / EXPERIENCE & ACHIEVEMENTS
  // Append new objects to `experience` or `honors` as you earn new roles/awards.
  // --------------------------------------------------------------------------
  experience: [
    {
      role: "Web Development Intern",
      organization: "InAmigos Foundation",
      period: "Internship",
      summary:
        "Contributed web development work during the InAmigos Foundation internship program, recognized for execution quality and consistency among the intern cohort.",
      credentials: [
        "3rd Place — Internship Leaderboard",
        "Letter of Recommendation Awarded"
      ],
      details: [
        "Delivered assigned frontend and web tasks within project timelines.",
        "Ranked 3rd on the internship leaderboard and earned a formal Letter of Recommendation."
      ]
    }
  ],

  honors: [
    {
      kind: "award",
      label: "Award",
      title: "Naval Frontiers Paper Presentation",
      outcome: "Second Prize"
    },
    {
      kind: "award",
      label: "Award",
      title: "Hack the Iginz",
      outcome: "Second Prize"
    },
    {
      kind: "recognition",
      label: "Recognition",
      title: "Onam Physical AI Hackathon",
      outcome: "Top 7 Finalist"
    },
    {
      kind: "recognition",
      label: "Recognition",
      title: "Useless Projects Hackathon 3.0",
      outcome: "Top 5 Finalist"
    },
    {
      kind: "program",
      label: "Program",
      title: "Super 10 Exclusive Program by NeST",
      outcome: "Ongoing Participant"
    },
    {
      kind: "hackathon",
      label: "Hackathon",
      title: "Arduino-Based AI Physical Hackathon",
      outcome: "Built Hardware Prototype"
    }
  ],

  // --------------------------------------------------------------------------
  // 03 / ENGINEERING LAB (Connected Systems Map + Engineering Notebook)
  // --------------------------------------------------------------------------
  labNodes: [
    {
      id: "cloud",
      label: "Cloud & DevOps",
      x: 135,
      y: 95,
      to: ["systems", "arch"],
      description: "Containerized services, reverse proxies, CI pipelines, and deployment lifecycle tooling.",
      items: [
        "DevFlow — Docker Compose 3-tier stack & Nginx proxy",
        "GitHub Actions CI (pytest, tsc, Docker Buildx validation)",
        "Exploring Terraform & cloud infrastructure design"
      ]
    },
    {
      id: "systems",
      label: "Software Systems",
      x: 340,
      y: 65,
      to: ["cloud", "ai", "hw"],
      description: "Backend APIs, relational/document persistence, and maintainable full-stack & desktop architectures.",
      items: [
        "DevFlow — FastAPI, SQLAlchemy, Alembic & PostgreSQL",
        "Smart Expense Tracker — Flask, MongoDB & Chart.js",
        "Medicine Store Inventory Management — Java Swing & MySQL",
        "Flutter early mobile UI & Firebase experiments"
      ]
    },
    {
      id: "arch",
      label: "Computer Architecture",
      x: 545,
      y: 100,
      to: ["sec", "systems"],
      description: "Interconnect performance modeling, simulation sweeps, and latency-throughput trade-offs.",
      items: [
        "gem5 Garnet 64-core 8×8 Mesh_XY experiments",
        "Automated 20-rate synthetic traffic simulation scripts"
      ]
    },
    {
      id: "sec",
      label: "Hardware Security",
      x: 545,
      y: 285,
      to: ["arch", "hw"],
      description: "Understanding how low-level routing anomalies manifest in network telemetry.",
      items: [
        "Routing Hardware Trojan analysis in Garnet NoC",
        "Comparing baseline XY vs. Trojan & fixed-East misrouting"
      ]
    },
    {
      id: "hw",
      label: "Embedded & Hardware",
      x: 340,
      y: 315,
      to: ["sec", "ai", "systems"],
      description: "Bridging software signals with microcontrollers, actuators, and embedded simulations.",
      items: [
        "Aegis AI — Arduino Uno 2-axis pan-tilt targeting link",
        "AI Chenda Melam — servo & Arduino physical prototype",
        "ECU Project — embedded C simulation in PlatformIO & Wokwi"
      ]
    },
    {
      id: "ai",
      label: "AI & Computer Vision",
      x: 135,
      y: 285,
      to: ["systems", "hw"],
      description: "Real-time perception pipelines and physical-AI hackathon builds.",
      items: [
        "Aegis AI — dual-model YOLOv8 + OpenCV flame tracking",
        "Onam Physical AI Hackathon (Top 7) & AI Chenda Melam"
      ]
    }
  ],

  labEntries: [
    {
      code: "EXP-01",
      tag: "Computer Vision × Hardware",
      title: "Aegis AI — Autonomous Fire Detection & Targeting Prototype",
      summary:
        "Real-time vision-guided sentry turret prototype using a dual-model YOLOv8 and OpenCV pipeline to detect active flames, compute spatial coordinates, and drive a 2-axis pan-tilt targeting rig via Arduino Uno.",
      note:
        "Pipeline split into three distinct stages: live video inference, serial coordinate link, and microcontroller actuation.",
      stack: ["Python", "YOLOv8", "OpenCV", "Arduino Uno"],
      href: "https://github.com/Anna-Prince-Pro/Aegis-AI-Fire-detection-and-extinguisher-system",
      linkLabel: "Code"
    },
    {
      code: "EXP-02",
      tag: "Physical AI Hackathon",
      title: "AI Chenda Melam — Software-Driven Rhythm Prototype",
      summary:
        "Rapid physical-computing prototype built under hackathon time constraints, combining Python control logic with Arduino hardware wiring and servo actuation to produce synchronized rhythm patterns.",
      note:
        "Key lesson: debugging serial timing, servo alignment, and mechanical tolerances under a hard demo clock.",
      stack: ["Python", "Arduino", "Servos", "Rapid Prototyping"],
      href: "https://github.com/Anna-Prince-Pro/AI-Chenda-Melam",
      linkLabel: "Code"
    },
    {
      code: "EXP-03",
      tag: "Embedded Systems",
      title: "ECU Embedded C Simulation",
      summary:
        "Embedded C firmware project structured with PlatformIO and simulated circuit schematics in Wokwi (diagram.json & wokwi.toml) to test microcontroller logic without physical hardware bottlenecks.",
      note:
        "Explored reproducible hardware-in-the-loop simulation workflows for embedded C development.",
      stack: ["C", "PlatformIO", "Wokwi"],
      href: "https://github.com/Anna-Prince-Pro/ECU-Project",
      linkLabel: "Code"
    },
    {
      code: "EXP-04",
      tag: "Mobile Foundations",
      title: "Flutter Early Experiments",
      summary:
        "First software builds exploring cross-platform mobile development: a stateful calculator interface and a Firebase-backed registration form.",
      note:
        "Where building interfaces from scratch first clicked—kept in the notebook as an honest starting marker.",
      stack: ["Flutter", "Dart", "Firebase"],
      href: "https://github.com/Anna-Prince-Pro/calculator-app",
      linkLabel: "Code"
    }
  ],

  // --------------------------------------------------------------------------
  // 04 / ABOUT & ARCHIVE
  // --------------------------------------------------------------------------
  about: {
    paragraphs: [
      "I'm Anna Maria Prince, a Computer Science and Engineering student drawn to the layer where abstractions meet reality—how containers talk over a bridge network, why a single misrouted flit collapses an 8×8 on-chip mesh, or how a vision model talks to a microcontroller over serial.",
      "I learn fastest by building something inspectable, measuring how it behaves, and writing down what actually works versus what's still on the roadmap. Outside the code editor, you'll usually find me reading, writing poetry, or collaborating at hackathons on ideas slightly too ambitious for a weekend."
    ],
    principles: [
      {
        title: "Verify over hand-wave",
        text: "Back claims with running containers, automated tests, or logged simulation runs."
      },
      {
        title: "Cross abstraction layers",
        text: "Comfortable moving from SQL schemas and REST APIs down to C++ NoC routers and Arduino pins."
      }
    ]
  },

  archive: [
    {
      type: "Poetry · Creative Corner",
      date: "Ongoing",
      title: "emotive.exe — Literature Corner",
      body: "Beyond the code: books, poetry, and words I couldn't leave unsaid. Shared at @emotive_exe_ on Instagram.",
      href: "https://www.instagram.com/emotive_exe_/",
      linkLabel: "Visit @emotive_exe_"
    }
  ],

  // --------------------------------------------------------------------------
  // 05 / CONTACT LINKS
  // --------------------------------------------------------------------------
  contactLinks: [
    { label: "GitHub", href: "https://github.com/Anna-Prince-Pro", kind: "external" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/anna-maria-prince-a49146352/", kind: "external" },
    { label: "Email Me", href: "mailto:annahere04@gmail.com", kind: "email" }
  ]
};
