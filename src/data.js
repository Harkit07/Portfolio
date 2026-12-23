export const resumeData = {
  basics: {
    name: "Harkit Singh",
    title: "Full Stack Developer (MERN)",
    summary:
      "MERN Stack Developer who built and deployed three full-stack projects: a streaming AI chat app with Docker and Kubernetes manifests, a boutique e-commerce app with role-based access, and an Airbnb-style listing app with a test-gated GitHub Actions pipeline. Focused on authentication, clean API design, and automated delivery.",
    location: "Rajasthan, India",
    email: "harkitsinghsran9584@gmail.com",
    phone: "+91-8890436710",
    links: [
      { name: "GitHub", url: "https://github.com/Harkit07" },
      { name: "Portfolio", url: "https://portfolio-8zov.onrender.com" },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/harkit-singh/" },
      { name: "LeetCode", url: "https://leetcode.com/u/Harkit07/" },
      {
        name: "GeeksforGeeks",
        url: "https://www.geeksforgeeks.org/profile/harkit07?tab=activity",
      },
    ],
  },
  skills: [
    {
      category: "Languages",
      items: ["JavaScript (ES6+)", "HTML5", "CSS3", "SQL", "Java (DSA)"],
    },
    {
      category: "Frontend",
      items: [
        "React.js",
        "Tailwind CSS",
        "Bootstrap",
        "Material UI",
        "TanStack Query",
        "Formik",
        "EJS",
      ],
    },
    {
      category: "Backend",
      items: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "JWT Authentication",
        "bcrypt",
        "Joi",
        "express-validator",
        "Helmet",
        "Nodemailer",
      ],
    },
    {
      category: "Databases",
      items: ["MongoDB", "Mongoose ODM", "SQL"],
    },
    {
      category: "DevOps & CI/CD",
      items: [
        "Docker",
        "Docker Compose",
        "Kubernetes (manifests)",
        "NGINX Ingress",
        "GitHub Actions",
        "Jest",
      ],
    },
    {
      category: "Cloud & Deployment",
      items: [
        "Render",
        "Vercel",
        "Netlify",
        "Cloudinary",
        "MapBox API",
      ],
    },
    {
      category: "Tools & Workflow",
      items: ["Git", "GitHub", "Postman", "VS Code"],
    },
    {
      category: "Concepts",
      items: [
        "MVC Architecture",
        "Role-Based Access Control",
        "Session & Token Authentication",
        "Google OAuth",
        "Server-Sent Events",
        "Container Orchestration",
        "Ingress Routing",
        "Responsive Design",
      ],
    },
  ],
  achievements: [
    {
      title: "Full Stack Developer (Self-Directed Projects)",
      company: "Independent · Remote",
      dates: "2025 – Present",
      bullets: [
        "Built and deployed 3 full-stack projects across AI, e-commerce, and travel listings using the MERN stack and Node/Express/EJS.",
        "Deployed apps on Render, Vercel, and Netlify; containerized one with Docker and Kubernetes manifests (Deployments, Services, Secrets, NGINX Ingress).",
        "Applied security practices across projects: bcrypt/bcryptjs password hashing, JWT and session auth, Google OAuth, HTTP-only cookies, token blacklisting, role-based access control, rate limiting, and Kubernetes Secrets.",
        "Set up CI/CD with GitHub Actions: Docker image build-and-push for the AI Assistant, and a test-gated Jest/Supertest pipeline deploying to Vercel for Wanderlust.",
        "Solved 150+ DSA problems in Java to build a strong algorithmic problem-solving foundation.",
      ],
    },
  ],
  projects: [
    {
      title: "AI Assistant (ChatGPT Clone)",
      stack: "React · Express · MongoDB · Docker · Kubernetes · GitHub Actions",
      dates: "Mar 2026 – May 2026",
      liveUrl: "https://ai-assistant-nsg8.onrender.com",
      githubUrl: "https://github.com/Harkit07/AI-Assistant.git",
      bullets: [
        "Built a full-stack chat app on NVIDIA's OpenAI-compatible API with token-by-token streaming (SSE), syntax-highlighted markdown, per-user threads, and a 10-message context window.",
        "Added email/password and Google OAuth sign-in with bcrypt, JWT in HTTP-only cookies, and token blacklisting on logout.",
        "Containerized both services with Docker (multi-stage Nginx frontend) and Docker Compose; wrote Kubernetes Deployments with 2 replicas each, Services, Secrets, and path-based NGINX Ingress manifests for a local cluster.",
        "Set up GitHub Actions to build and push both images to Docker Hub on every push to main.",
        "Public demo hosted on Render (frontend) and Netlify Functions (backend).",
      ],
    },
    {
      title: "Boutique — E-Commerce Platform",
      stack: "React · Express · MongoDB · Material UI · Cloudinary",
      dates: "Jan 2026 – Mar 2026",
      liveUrl: "https://ravneetboutique.qzz.io/",
      githubUrl: "https://github.com/Harkit07/Boutique",
      bullets: [
        "Developed a full-stack store with product catalog, server-persisted cart, reviews, profiles, and admin/user roles; admin-only product management enforced on both API and UI.",
        "Built the auth flow: JWT, bcrypt hashing, OTP password reset via Nodemailer (hashed OTP, 5-minute expiry), and server-side token blacklisting on logout. Hardened the API with Helmet and rate limiting on auth routes.",
        "Implemented signed direct-to-Cloudinary image and video uploads with server-side ownership checks.",
        "Code-split 13 pages with React.lazy and cached data with TanStack Query.",
      ],
    },
    {
      title: "Wanderlust — Property Listing Platform",
      stack: "Node.js · Express · EJS · MongoDB · MapBox · Jest",
      dates: "Aug 2025",
      liveUrl: "https://wanderlust-jade-sigma.vercel.app/listings",
      githubUrl: "https://github.com/Harkit07/Wanderlust.git",
      bullets: [
        "Built an MVC listing app with listing CRUD, reviews, category filters, MapBox geocoding and maps, and Cloudinary uploads.",
        "Implemented bcryptjs password hashing and MongoDB-backed sessions with owner-only authorization for editing and deleting listings.",
        "Set up a test-gated CI/CD pipeline: GitHub Actions runs 9 Jest/Supertest tests against a MongoDB service container, uploads a coverage report, and deploys to Vercel only if tests pass.",
      ],
    },
  ],
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Shri Khushal Das University, Hanumangarh, Rajasthan",
      dates: "2025 – Present",
      metrics: "CGPA: 7.37 / 10",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Shri Khushal Das University, Hanumangarh, Rajasthan",
      dates: "2022 – 2025",
      metrics: "",
    },
  ],
  certificates: [
    {
      name: "Full Stack Web Development -- Delta",
      issuer: "Apna College",
      dates: "2025",
      url: "/Certificate%20FullStack.pdf",
    },
    {
      name: "Data Structures & Algorithms with Java -- Alpha",
      issuer: "Apna College",
      dates: "2026",
      url: "/Certificate%20Java%20DSA.pdf",
    },
  ],
};
