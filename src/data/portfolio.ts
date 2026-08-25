import sudafoodImg from '@/app/Image/Sudafood.jpg';
import zajilImg from '@/app/Image/Zajiel.jpg';
import thevisionImg from '@/app/Image/Thevision.jpg';
import lifeflowImg from '@/app/Image/LifeFlow.jpg';

export const portfolioData = {
  hero: {
    name: "Abdlmumen Mohamed",
    role: "Flutter Developer & Software Engineer",
    tagline: "Building real-world mobile products with Flutter.",
    email: "abdlmumen@gmail.com",
    linkedin: "https://www.linkedin.com/in/abdlmumenـmohamed",
    github: "https://github.com/Momen-124",
  },
  about: {
    summary:
      "I am an early-career Flutter Developer and Software Engineering student. I specialize in building real-world mobile products from concept to deployment. Through my work as a co-founder and product developer at MOTNIX, and my freelance client projects, I focus on delivering seamless cross-platform mobile experiences.",
  },
  projects: {
    featured: [
      {
        id: "suda-food",
        name: "SudaFood",
        type: "PRODUCT · MOTNIX",
        role: "Co-founder / Flutter Developer",
        shortDescription: "A real-world food delivery application.",
        problem: "Built as a product under MOTNIX, with development handled collaboratively by the founding team.",
        contribution: "Developed the mobile application interface, integrated real-time order tracking, restaurant discovery, and payment options.",
        features: ["Food delivery & restaurant discovery", "Real-time order tracking", "Menu browsing & order placement"],
        technologies: ["Flutter", "Dart", "Firebase"],
        status: "Live",
        image: sudafoodImg,
        links: {
          googlePlay: "https://play.google.com/store/apps/details?id=com.sudafood.app",
        },
      },
      {
        id: "zajil",
        name: "Zajil",
        type: "CLIENT PROJECT",
        role: "Flutter Developer",
        shortDescription: "A parcel/delivery application built for a client.",
        problem: "Client required a reliable parcel tracking and delivery management mobile app.",
        contribution: "Built the mobile client interface and integrated necessary APIs.",
        features: ["Parcel tracking", "Driver and user roles", "Delivery management"],
        technologies: ["Flutter", "Dart", "REST APIs"],
        status: "Completed",
        image: zajilImg,
        links: {},
      },
      {
        id: "waselni",
        name: "Waselni",
        type: "MVP · CURRENTLY BUILDING",
        role: "Flutter Developer",
        shortDescription: "A ride-hailing MVP.",
        problem: "Creating a basic ride-hailing infrastructure for early testing.",
        contribution: "Building the core MVP features including maps and ride requests.",
        features: ["Location tracking", "Ride matching"],
        technologies: ["Flutter", "Dart"],
        status: "Currently under development",
        links: {},
      },
    ],
    other: [
      {
        id: "lifeflow",
        name: "LifeFlow",
        type: "PERSONAL PROJECT",
        role: "Sole Developer",
        shortDescription: "A productivity and habit/goal tracking mobile application.",
        technologies: ["Flutter", "Dart"],
        features: ["Goal creation & daily tasks", "Progress tracking & statistics", "Daily reflection & reminders"],
        image: lifeflowImg,
        links: {
          googlePlay: "https://play.google.com/store/apps/details?id=com.habits_tracker",
        }
      },
      {
        id: "the-vision",
        name: "THE VISION",
        type: "TEAM PROJECT · MOTNIX",
        role: "Mobile Developer",
        shortDescription: "Team project developed under MOTNIX providing study and student services.",
        technologies: ["Flutter", "Dart", "Firebase"],
        features: ["Study services & university registration", "Certificate equivalence", "Support chat & notifications"],
        image: thevisionImg,
        links: {
          googlePlay: "https://play.google.com/store/apps/details?id=com.sks.thevision.app",
        }
      },
    ],
  },
  skills: [
    {
      category: "Mobile Development",
      items: ["Flutter", "Dart"],
    },
    {
      category: "Backend & Services",
      items: ["Firebase", "Supabase", "REST APIs"],
    },
    {
      category: "Tools & Languages",
      items: ["Git", "GitHub", "SQL", "Java", "Python", "HTML/CSS"],
    },
  ],
  experience: [
    {
      role: "Co-founder & Product Developer",
      company: "MOTNIX",
      period: "Present",
      description: "Building startup products like SudaFood and THE VISION, handling mobile development, product strategy, and deployment.",
    },
    {
      role: "Freelance Flutter Developer",
      company: "Independent",
      period: "Present",
      description: "Working on client projects such as Zajil, delivering robust mobile applications from concept to completion.",
    }
  ]
};
