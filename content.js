// ------------------------------------------------------------
//  Edit this file to update the site. Every section renders from
//  the data below. An empty list hides its section.
// ------------------------------------------------------------
window.CV = {
  name: "Dar Ravina",
  initials: "DR",
  roles: ["DevOps Engineer", "B.Sc. Software & Information Systems Engineering Student", "AWS Student Builder Group Leader"],
  summary:
    "DevOps Engineer at NGsoft, building cloud infrastructure on AWS and Kubernetes. Before that, five and a half years in the Israeli Intelligence Corps' Unit 9900, most recently as DevOps Team Lead.",
  openToWork: false,
  photo: "assets/dar.jpg", // Leave empty to show initials.
  cvFile: "", // e.g. "assets/dar-ravina-cv.pdf". Leave empty to hide the button.

  about: [
    "I'm a DevOps engineer who likes turning infrastructure into code and slow, manual releases into reliable pipelines. Today I work at NGsoft on AWS and Kubernetes.",
    "I started out in Unit 9900 of the Israeli Intelligence Corps as an IT technician and team lead, running networks on-site, and grew into leading the unit's DevOps team on Google Cloud. Alongside work I'm studying for a B.Sc. at Ben-Gurion University of the Negev and lead an AWS Student Builder Group.",
  ],
  focus: [
    "Cloud infrastructure on AWS, GCP and Azure",
    "Infrastructure as code with Terraform and Terragrunt",
    "CI/CD pipelines with Jenkins",
    "Kubernetes and configuration with Ansible",
  ],
  stats: [
    { value: 7, suffix: "+", label: "Years in tech" },
    { value: 2, suffix: "", label: "Years leading a DevOps team" },
    { value: 3, suffix: "", label: "Cloud platforms" },
  ],

  skills: [
    { group: "Software development", items: ["Python", "Java", "C", "C++", "SQL", "React"] },
    { group: "DevOps", items: ["Terraform", "Terragrunt", "CI/CD", "Jenkins", "Ansible", "Kubernetes", "Prometheus", "Grafana"] },
    { group: "Cloud", items: ["AWS", "GCP", "Azure"] },
  ],

  // Add projects here to show the Projects section, e.g.
  // { title: "My project", description: "What it does.", tags: ["Terraform"], link: "https://..." }
  projects: [
    {
      title: "Pay Only for Real Users: A Scale-to-Almost-Zero Web App on AWS",
      description: "My article on the AWS Builder Center: a web app that scales with real traffic and idles at a low, mostly fixed cost, with a database that pauses when unused.",
      tags: ["AWS", "ECS Fargate", "Aurora Serverless v2", "CloudFront", "Article"],
      link: "https://builder.aws.com/content/3M4X6DbIISR7tLp8mwOslKK2OwJ/pay-only-for-real-users-a-scale-to-almost-zero-web-app-on-aws",
    },
  ],

  experience: [
    { title: "DevOps Engineer", org: "NGsoft", period: "May 2025 – Present", text: "Building and running cloud infrastructure on AWS and Kubernetes. Lowered production costs by 60% and built an extensive observability stack with Prometheus and Grafana." },
    { title: "DevOps Team Lead", org: "Unit 9900, Israeli Intelligence Corps", period: "Jan 2023 – Jan 2025", text: "Led the DevOps team, managing projects on Google Cloud Platform." },
    { title: "IT Technician & Team Lead", org: "Unit 9900, Israeli Intelligence Corps", period: "Aug 2019 – Dec 2022", text: "On-site IT and network administration, including network switches, and led the technician team." },
  ],
  education: [
    { title: "B.Sc., Software and Information Systems Engineering", org: "Ben-Gurion University of the Negev", period: "Oct 2025 – Present", text: "" },
    { title: "Computer Engineering | International Diplomacy", org: "The Hebrew Reali School", period: "Jun 2016 – Jun 2019", text: "Java and Python." },
  ],
  volunteering: [
    { title: "Student Builder Group Leader", org: "Amazon Web Services (AWS)", period: "Aug 2026 – Present", text: "Leading a student builder community. Awarded the AWS SBG Leader Badge by the AWS Community." },
  ],

  contact: {
    email: "darravina707@gmail.com",
    linkedin: "https://www.linkedin.com/in/dar-ravina/",
    github: "https://github.com/Dar-111001",
  },
};
