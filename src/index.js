import hbs from "hbs";
import path from "path";
import express from 'express';
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
hbs.registerHelper('eq', function (a, b) {
  return a === b;
});
hbs.registerPartials(path.join(__dirname, "views", "partials"));

const port = 3000;

const app = express();
app.set('view engine', 'hbs');
app.set("views", "src/views");
app.use("/static", express.static("src/public"));

app.get("/download/:filename", (req, res) => {
  const filename = req.params.filename;
  const filePath = path.join(__dirname, 'public', 'assets', filename);
  res.download(filePath, filename, (err) => {
    if (err) {
      console.error('Error downloading file:', err);
      res.status(404).send('File not found');
    }
  });
});

app.get("/", (req, res) => {
  const nav = [
    { href: "#tech-stack", label: "Tech Stacks" },
    { href: "#work", label: "Experience" },
    { href: "#projects", label: "Projects" },
  ];

  const tech = [
    { href: "https://git-scm.com", name: "Git", img: "/static/assets/git.png" },
    { href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", name: "Javascript", img: "/static/assets/javascript.png" },
    { href: "https://www.postgresql.org", name: "PostgreSQL", img: "/static/assets/postgre.png" },
    { href: "https://www.lua.org", name: "Lua", img: "/static/assets/lua.png" },
    { href: "https://neovim.io", name: "Neovim", img: "/static/assets/neovim.png" },
    { href: "https://nextjs.org", name: "NextJS", img: "/static/assets/next.png" },
    { href: "https://nodejs.org/en", name: "NodeJS", img: "/static/assets/node.png" },
    { href: "https://tailwindcss.com", name: "TailwindCSS", img: "/static/assets/tailwind.png" },
    { href: "https://expressjs.com", name: "ExpressJS", img: "/static/assets/express.png" },
  ];

  const work = [
    {
      company: "ZafiraGlow",
      role: "Freelance Digital Marketer",
      period: "Jan 2025 - Aug 2025",
      img: "/static/assets/zafiraglow.png",
      tasks: [
        "Develop e-commerce site using wordpress",
        "Improve site performance & SEO best practices",
        "Develop digital marketing & content marketing strategies",
        "Implement marketing strategies using Meta Ads & Google Ads"
      ],
      skills: ["Wordpress", "SEO", "Meta Ads", "Google AdWord"]
    },
    {
      company: "Dikshatek",
      role: "Outsource Fullstack Developer",
      period: "Dec 2023 - Mar 2024",
      img: "/static/assets/dikshatek.png",
      tasks: [
        "Implement UI using Next.js",
        "Develop backend API using .NET",
        "Build queries and store procedures on SQL Server",
        "Troubleshoot and bugfixing on development, staging, and production environments"
      ],
      skills: ["SQL Server", "Next.js", ".NET"]
    },
    {
      company: "Tingkatin.co",
      role: "Freelance Web Developer",
      period: "Nov 2021 - Mar 2023",
      img: "/static/assets/tingkatin.png",
      tasks: [
        "Develop portfolio & blog websites using wordpress and next.js for clients",
        "Develop web application using Laravel and Tailwind CSS",
        "Deploy websites using Cpanel and VPS",
        "Bug fixes & troubleshoot on deployed client's websites"
      ],
      skills: ["Wordpress", "Cpanel", "Laravel", "Next.js"]
    },
    {
      company: "Tingkatin.co",
      role: "Intern Staff",
      period: "Jun 2021 - Nov 2021",
      img: "/static/assets/tingkatin.png",
      tasks: [
        "Copywriting internal wordpress blog",
        "Help creating documentation and client's requirement for incoming project",
        "Design posters for company's event & instagram contents"
      ],
      skills: ["Wordpress", "Canva", "Microsoft Word"]
    }
  ];

  const projects = [
    {
      name: "Tazkia Publication",
      description: "Digital platform to publish & fund publications among academia in Tazkia University.",
      img: "/static/assets/tazkia.jpg",
      technologies: ["Laravel", "Tailwind-css", "MySQL", "VPS"],
      github: "Private",
      site: "https://lppm.tazkia.ac.id"
    },
    {
      name: "Borneo Coco Indonesia",
      description: "Profile Website for Borneo Coco Indonesia, local SME producing coconut bristle & fiber for export.",
      img: "/static/assets/borneo.jpg",
      technologies: ["Next.js", "React.js", "Framer motion", "Vercel"],
      github: "Private",
      site: "https://borneo-coco.vercel.app"
    },
    {
      name: "CocoNET: A TFLite Cocoa Maturity Detection App",
      description: "Flutter app to help beginner gardener & farmer to detect cocoa maturity level in real-time by using camera phone.",
      img: "/static/assets/coconet.jpg",
      technologies: ["Tensorflow Lite", "Flutter"],
      github: "https://github.com/mnabil1718/flutter_coconut_tflite",
      site: "Unavailable"
    },
    {
      name: "Halalku.id",
      description: "Nearest halal destination & mosque search platform. Uses fuzzy search using fuzzy.js and Strapi CMS backend.",
      img: "/static/assets/halalku.jpg",
      technologies: ["Fuzzy.js", "Next.js", "Strapi"],
      github: "https://github.com/mnabil1718/halalku",
      site: "https://halalku.vercel.app"
    }
  ];


  res.render('index', { nav, tech, work, projects });
});

app.listen(port, () => {
  console.log(`Express js application is listening on ${port}...`);
});