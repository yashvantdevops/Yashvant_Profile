/* ============================================
   PORTFOLIO METADATA & CONFIGURATION
   ============================================ */

const portfolioConfig = {
  // Personal Information
  personal: {
    name: "Yashvant Solanki",
    title: "DevOps & Security Engineer",
    tagline: "Building Secure, Scalable Infrastructure",
    bio: "Computer Engineering graduate with expertise in DevOps and Network Infrastructure",
    email: "yashvantsolanki25@gmail.com",
    phone: "+91 9870097938",
    location: "India"
  },

  // Social Profiles
  social: {
    linkedin: {
      url: "https://linkedin.com/in/ytohiwipieown31",
      handle: "ytohiwipieown31"
    },
    instagram: {
      url: "https://instagram.com/ytohiwipieown31",
      handle: "@ytohiwipieown31"
    },
    github: {
      url: "https://github.com",
      handle: "yashvantsolanki"
    }
  },

  // Education
  education: {
    degree: "B.E. Computer Engineering",
    college: "[Your College Name]",
    year: "[Graduation Year]"
  },

  // Core Skills
  skills: {
    devops: [
      "Docker & Containerization",
      "Kubernetes Orchestration",
      "CI/CD Pipelines",
      "Cloud Platforms (AWS, Azure, GCP)"
    ],
    security: [
      "Network Security",
      "Security Automation",
      "Infrastructure as Code",
      "Compliance & Monitoring"
    ],
    tools: [
      "Git & GitHub Actions",
      "Jenkins & GitLab CI",
      "Terraform & Ansible",
      "Prometheus & ELK Stack"
    ]
  },

  // DevOps Pipeline Stages
  pipeline: [
    {
      name: "Plan & Design",
      icon: "📝",
      description: "Architecture & Requirements"
    },
    {
      name: "Code & Develop",
      icon: "💻",
      description: "Git Version Control"
    },
    {
      name: "Test & Validate",
      icon: "✅",
      description: "Automated Testing Suite"
    },
    {
      name: "Build & Package",
      icon: "🐳",
      description: "Docker Containerization"
    },
    {
      name: "Security Scan",
      icon: "🔒",
      description: "Vulnerability Analysis"
    },
    {
      name: "Deploy & Orchestrate",
      icon: "☸️",
      description: "Kubernetes Management"
    },
    {
      name: "Monitor & Observe",
      icon: "📊",
      description: "Prometheus & Logging"
    },
    {
      name: "Feedback Loop",
      icon: "🔄",
      description: "Continuous Improvement"
    }
  ],

  // Tools & Technologies
  tools: {
    infrastructure: [
      { name: "Terraform", icon: "🔧" },
      { name: "Ansible", icon: "📜" }
    ],
    versionControl: [
      { name: "GitHub", icon: "🐙" },
      { name: "GitLab CI", icon: "⚙️" }
    ],
    security: [
      { name: "HashiCorp Vault", icon: "🔐" },
      { name: "Falco", icon: "🛡️" }
    ],
    monitoring: [
      { name: "Prometheus", icon: "📊" },
      { name: "Grafana", icon: "📈" }
    ],
    containerization: [
      { name: "Docker Registry", icon: "🐋" },
      { name: "Helm", icon: "📦" }
    ],
    orchestration: [
      { name: "Kubernetes", icon: "☸️" },
      { name: "Service Mesh", icon: "🌐" }
    ]
  },

  // Color Scheme
  colors: {
    primary: "#00d9ff",
    secondary: "#8b5cf6",
    accent: "#ec4899",
    dark: "#0a0e27",
    darker: "#050811",
    light: "#f8f9fa",
    textPrimary: "#ffffff",
    textSecondary: "#b0b8c8"
  },

  // Page Sections
  sections: [
    { id: "home", name: "Home", icon: "🏠" },
    { id: "about", name: "About", icon: "👤" },
    { id: "skills", name: "Skills", icon: "⚙️" },
    { id: "pipeline", name: "DevOps", icon: "🚀" },
    { id: "contact", name: "Contact", icon: "📧" }
  ],

  // Meta Information for SEO
  meta: {
    title: "Yashvant Solanki - DevOps & Security Engineer",
    description: "Professional portfolio of Yashvant Solanki - DevOps Engineer with expertise in Kubernetes, Docker, Cloud Infrastructure, and Security Automation",
    keywords: "DevOps, Kubernetes, Docker, Cloud, Security, CI/CD, Infrastructure as Code, Terraform, Ansible",
    author: "Yashvant Solanki",
    viewport: "width=device-width, initial-scale=1.0"
  },

  // Animation Timing
  animations: {
    fast: "0.3s",
    medium: "0.6s",
    slow: "0.8s",
    verySlow: "1s"
  }
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = portfolioConfig;
}
