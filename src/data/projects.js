import calculator from "../assets/images/calculator.webp";
import landingPage from "../assets/images/landing-page.webp";
import githubDocs from "../assets/images/github-docs.webp";
import passwordGenerator from "../assets/images/password-generator.webp";
import todoList from "../assets/images/todo-list.webp";

export const projects = [
  {
    id: "01",
    title: "Calculator App",
    category: "JavaScript",
    description: "A modern approach to simple, everyday calculations with a clean UI.",
    image: calculator,
    alt: "Calculator App interface",
    href: "/projects/Calc3c.html",
  },
  {
    id: "02",
    title: "Landing Page",
    category: "HTML/CSS",
    description: "A simple, modern landing page presented with clarity and purpose.",
    image: landingPage,
    alt: "Landing Page interface",
    href: "/projects/Landing2.html",
  },
  {
    id: "03",
    title: "GitHub Docs",
    category: "Docs",
    description: "Documentation covering setup, usage, and core features of GitHub.",
    image: githubDocs,
    alt: "GitHub Docs interface",
    href: "/projects/github.html",
  },
  {
    id: "04",
    title: "Password Generator",
    category: "Security",
    description: "A closer look at how secure passwords are created to keep accounts safer.",
    image: passwordGenerator,
    alt: "Password Generator interface",
    href: "/projects/Password.html",
  },
  {
    id: "05",
    title: "To-Do List",
    category: "Productivity",
    description: "A simple, clean approach to managing your day with clarity.",
    image: todoList,
    alt: "To-Do List interface",
    href: "/projects/To-do-list.html",
  },
];

export const categories = ["JavaScript", "HTML/CSS", "Docs", "Security", "Productivity"];
