import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight, ExternalLink, Link2, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiChakraui,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReactquery,
  SiSanity,
  SiShadcnui,
  SiSocketdotio,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";
const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({ live, repo }: { live: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      <Link
        className="font-mono underline flex gap-2"
        rel="noopener"
        target="_new"
        href={live}
      >
        <Button variant={"default"} size={"sm"}>
          Visit Website
          <ArrowUpRight className="ml-3 w-5 h-5" />
        </Button>
      </Link>
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
const PROJECT_SKILLS = {
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  chakra: {
    title: "Chakra UI",
    bg: "black",
    fg: "white",
    icon: <SiChakraui />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  prisma: {
    title: "prisma",
    bg: "black",
    fg: "white",
    icon: <SiPrisma />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  mongo: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
  express: {
    title: "Express",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  reactQuery: {
    title: "React Query",
    bg: "black",
    fg: "white",
    icon: <SiReactquery />,
  },
  shadcn: {
    title: "ShanCN UI",
    bg: "black",
    fg: "white",
    icon: <SiShadcnui />,
  },
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: {
    title: "Tailwind",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  docker: {
    title: "Docker",
    bg: "black",
    fg: "white",
    icon: <SiDocker />,
  },
  yjs: {
    title: "Y.js",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>Y</strong>js
      </span>
    ),
  },
  firebase: {
    title: "Firebase",
    bg: "black",
    fg: "white",
    icon: <SiFirebase />,
  },
  sockerio: {
    title: "Socket.io",
    bg: "black",
    fg: "white",
    icon: <SiSocketdotio />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  vue: {
    title: "Vue.js",
    bg: "black",
    fg: "white",
    icon: <SiVuedotjs />,
  },
  react: {
    title: "React.js",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  sanity: {
    title: "Sanity",
    bg: "black",
    fg: "white",
    icon: <SiSanity />,
  },
  spline: {
    title: "Spline",
    bg: "black",
    fg: "white",
    icon: <SiThreedotjs />,
  },
  gsap: {
    title: "GSAP",
    bg: "black",
    fg: "white",
    icon: "",
  },
  framerMotion: {
    title: "Framer Motion",
    bg: "black",
    fg: "white",
    icon: <TbBrandFramerMotion />,
  },
  supabase: {
    title: "Supabase",
    bg: "black",
    fg: "white",
    icon: <SiSupabase />,
  },
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};
const projects: Project[] = [
  {
    id: "sanvyahealth",
    category: "Healthcare Management",
    title: "Sanvya Health",
    src: "/assets/projects-screenshots/sanvyahealth/1.png",
    screenshots: ["1.png", "2.png", "3.png", "4.png", "5.png"],
    live: "https://sanvyahealth.com/",
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.js,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.postgres,
      ],
    },
    get content(): JSX.Element {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Transform Your Healthcare Management in One Platform
          </TypographyP>
          <TypographyP className="font-mono ">
            Sanvya Health is a comprehensive hospital management software that streamlines operations,
            improves patient care, and drives efficiency with an all-in-one integrated digital health platform.
            Everything you need in one powerful solution.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Complete Healthcare Platform</TypographyH3>
          <p className="font-mono mb-2">
            The platform features a modern, intuitive interface showcasing key metrics including 24/7 support,
            99.9% uptime, and serves over 100+ healthcare facilities. Built with a focus on reducing operational
            costs by up to 30% while improving patient satisfaction scores.
          </p>
          <SlideShow images={[`${BASE_PATH}/sanvyahealth/1.png`]} />

          <TypographyH3 className="my-4 mt-8">Quick Access Dashboard</TypographyH3>
          <p className="font-mono mb-2">
            Jump directly to the most used areas of the software with an organized quick access system.
            Features separate portals for hospital login, patient login, hospital registration, and patient
            registration, ensuring seamless navigation for all user types.
          </p>
          <SlideShow images={[`${BASE_PATH}/sanvyahealth/2.png`]} />

          <TypographyH3 className="my-4 mt-8">Multi-Platform Downloads</TypographyH3>
          <p className="font-mono mb-2">
            Get started with Sanvya Health on your preferred platform. The download center offers installers
            for Windows, macOS, and Linux desktop systems, as well as Android/iOS mobile applications. Each
            download includes detailed version information, file sizes, and system requirements.
          </p>
          <SlideShow images={[`${BASE_PATH}/sanvyahealth/3.png`]} />

          <TypographyH3 className="my-4 mt-8">Flexible Pricing Plans</TypographyH3>
          <p className="font-mono mb-2">
            Simple, transparent pricing for modern healthcare infrastructure. Choose from Clinic, Hospital,
            or Enterprise plans tailored to your facility&apos;s size and needs. Features include patient management,
            OPD & IPD management, appointment scheduling, billing systems, pharmacy integration, and priority support.
          </p>
          <SlideShow images={[`${BASE_PATH}/sanvyahealth/4.png`]} />

          <TypographyH3 className="my-4 mt-8">24/7 Support & Communication</TypographyH3>
          <p className="font-mono mb-2">
            Get in touch with healthcare infrastructure experts anytime. The platform offers multiple ways
            to reach the support team including email, phone, and WhatsApp, with 24/7 support availability,
            quick response times, and free consultation options.
          </p>
          <SlideShow images={[`${BASE_PATH}/sanvyahealth/5.png`]} />

          <p className="font-mono mb-2 mt-5">
            Sanvya Health combines cutting-edge technology with healthcare expertise to deliver a robust,
            scalable solution that grows with your organization. From small clinics to large hospital networks,
            the platform adapts to your unique workflow requirements.
          </p>
        </div>
      );
    },
  },
  {
    id: "aiirvik",
    category: "Creative Portfolio",
    title: "AiirVik Creative Canvas",
    src: "/assets/projects-screenshots/aiirvik/1.png",
    screenshots: ["1.png", "2.png", "3.png", "4.png", "5.png"],
    live: "https://isthatpratham.github.io/aiirvik-creative-canvas/",
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.chakra,
        PROJECT_SKILLS.js,
      ],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            From Code to Canvas - Design it. Edit it. Code it. Wear it.
          </TypographyP>
          <TypographyP className="font-mono ">
            AiirVik Creative Canvas is your creative powerhouse - a dynamic portfolio platform
            that showcases your professional journey, skills, and projects in a visually stunning
            and interactive way. Built for creatives, developers, and digital artists who want to
            stand out from the crowd.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Stunning Landing Experience</TypographyH3>
          <p className="font-mono mb-2">
            The platform welcomes visitors with a captivating hero section featuring smooth animations
            and a modern dark theme with vibrant gradient accents. The tagline "From Code to Canvas"
            perfectly captures the essence of bridging technical skills with creative expression.
          </p>
          <SlideShow images={[`${BASE_PATH}/aiirvik/1.png`]} />

          <TypographyH3 className="my-4 mt-8">Customizable Profile Cards</TypographyH3>
          <p className="font-mono mb-2">
            Create beautiful, personalized profile cards with multiple theme options. The platform
            features two distinct profile styles - a vibrant blue theme and an elegant purple gradient
            theme. Each profile includes professional details, education, tools & technologies, notable
            projects, and services offered. Quick action buttons for resume downloads, certifications,
            and GitHub integration make it easy for visitors to connect.
          </p>
          <SlideShow images={[`${BASE_PATH}/aiirvik/2.png`, `${BASE_PATH}/aiirvik/3.png`]} />

          <TypographyH3 className="my-4 mt-8">Project Showcase Gallery</TypographyH3>
          <p className="font-mono mb-2">
            Display your work in style with an interactive project gallery. Each project card features
            eye-catching visuals, technology tags, and detailed descriptions. From Chess Game with AI
            to Event Management Systems, from Graphic Design portfolios to creative branding solutions -
            showcase diverse projects with professional presentation. The gallery supports various project
            types including web development, game development, graphic design, and more.
          </p>
          <SlideShow images={[`${BASE_PATH}/aiirvik/4.png`]} />

          <TypographyH3 className="my-4 mt-8">Integrated Contact System</TypographyH3>
          <p className="font-mono mb-2">
            Make it easy for clients and collaborators to reach you with a comprehensive contact page.
            Features a beautiful contact form with project type selection, detailed project description
            fields, and response time indicators. Contact information is prominently displayed including
            email, WhatsApp, phone, and location details. The gradient-styled "Send Message" button adds
            a modern touch to the user experience.
          </p>
          <SlideShow images={[`${BASE_PATH}/aiirvik/5.png`]} />

          <p className="font-mono mb-2 mt-5">
            AiirVik Creative Canvas combines the best of modern web design with practical functionality.
            Built with React, Next.js, and Chakra UI, it delivers a smooth, responsive experience across
            all devices. Whether you&apos;re a developer, designer, or creative professional, this platform
            helps you present your work in the most compelling way possible.
          </p>
        </div>
      );
    },
  },
];
export default projects;
