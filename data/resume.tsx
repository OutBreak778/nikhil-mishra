import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";
import { JavaScript } from "@/components/ui/svgs/javascript";
import { PHP } from "@/components/ui/svgs/php";
import { SQL } from "@/components/ui/svgs/sql";
import { C } from "@/components/ui/svgs/c";
import { Cpp } from "@/components/ui/svgs/cpp";
import { HTML5 } from "@/components/ui/svgs/html";
import { CSS3 } from "@/components/ui/svgs/css3";
import { Expo } from "@/components/ui/svgs/expo";
import { JQuery } from "@/components/ui/svgs/jquery";
import { Bootstrap } from "@/components/ui/svgs/bootstrap";
import { SocketIO } from "@/components/ui/svgs/socketio";
import { RestAPI } from "@/components/ui/svgs/restapi";
import { MySQL } from "@/components/ui/svgs/mysql";
import { TensorFlow } from "@/components/ui/svgs/tensorflow";
import { PyTorch } from "@/components/ui/svgs/pytorch";
import { ScikitLearn } from "@/components/ui/svgs/scikit";
import { NumPy } from "@/components/ui/svgs/numpy";
import { Pandas } from "@/components/ui/svgs/pandas";
import { OpenCV } from "@/components/ui/svgs/opencv";
import { Git } from "@/components/ui/svgs/git";
import { GitHub } from "@/components/ui/svgs/github";
import { TailwindCSS } from "@/components/ui/svgs/tailwindcss";

export const DATA = {
  name: "Nikhil Mishra",
  initials: "NM",
  url: "https://nikhil-mishra.vercel.app",
  location: "Nashik, Maharashtra",
  locationLink: "https://www.google.com/maps/place/sanfrancisco",
  description:
    "Software Developer. I love building and shipping apps people use, across web, mobile, and AI/ML.",
  summary:
    "I'm a full stack and mobile developer who loves building products people actually use. I [shipped a live astrology consultation app on Google Play](PLAY_STORE_URL), handling authentication, wallet, chat, and call flows with a team of developers. I also [built a helmet detection system with deep learning](GITHUB_URL) for road safety, and earned IIT Bombay certifications in Python and Machine Learning as I go deeper into AI/ML. My proudest achievement is [winning 1st Rank and a Gold Medal at the Technocase Hackathon](/#hackathons). Right now, I'm building [Talklio](GITHUB_URL), a real-time messaging and calling app with React Native, TypeScript, and Socket.io.",
  avatarUrl: "/me.jpeg",
  skills: [
    // Languages
    { name: "JavaScript", icon: JavaScript },
    { name: "Typescript", icon: Typescript },
    { name: "Python", icon: Python },
    { name: "PHP", icon: PHP },
    { name: "SQL", icon: SQL },
    { name: "C", icon: C },
    { name: "C++", icon: Cpp },
    { name: "HTML5", icon: HTML5 },
    { name: "CSS3", icon: CSS3 },

    // Frontend and Mobile
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "React Native", icon: ReactLight },
    { name: "Expo", icon: Expo },
    { name: "jQuery", icon: JQuery },
    { name: "Bootstrap", icon: Bootstrap },
    { name: "Tailwind CSS", icon: TailwindCSS },

    // Backend and Databases
    { name: "Node.js", icon: Nodejs },
    { name: "Socket.io", icon: SocketIO },
    { name: "REST APIs", icon: RestAPI },
    { name: "MySQL", icon: MySQL },
    { name: "Postgres", icon: Postgresql },

    // AI/ML and Computer Vision
    { name: "TensorFlow", icon: TensorFlow },
    { name: "PyTorch", icon: PyTorch },
    { name: "Scikit-learn", icon: ScikitLearn },
    { name: "NumPy", icon: NumPy },
    { name: "Pandas", icon: Pandas },
    { name: "OpenCV", icon: OpenCV },

    // Tools
    { name: "Git", icon: Git },
    { name: "GitHub", icon: GitHub },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "mishran.2003@example.com",
    tel: "+91 7972458025",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/outbreak778",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/nikhil-mishra-outbreak",
        icon: Icons.linkedin,
        navbar: true,
      },
      Leetcode: {
        name: "Leetcode",
        url: "https://leetcode.com/u/Outbreak_Code01",
        icon: Icons.Leetcode,
        navbar: true,
      },
      // Youtube: {
      //   name: "Youtube",
      //   url: "https://dub.sh/dillion-youtube",
      //   icon: Icons.youtube,
      //   navbar: true,
      // },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Andesoft Consulting Pvt Ltd",
      href: "https://andesoftconsulting.com/",
      badges: [],
      location: "LOCATION",
      title: "Full Stack Developer Intern",
      logoUrl: "/andesoft.png",
      start: "June 2026",
      end: "September 2026",
      description:
        "Contributed to production application features serving 500+ users, turning development requirements into working solutions. Built REST APIs for user management, content workflows, and core application functionality, handling roughly 5,000 requests per day. Resolved 20+ QA issues to improve reliability and user experience. Optimized frontend components and rendering performance, cutting page load time from about 3 seconds to 400 milliseconds. Worked with a team of 10+ developers through code reviews, debugging, and daily stand-ups.",
    },
    {
      company: "Thejaastro",
      href: "https://thejaastro.com/",
      badges: [],
      location: "Remote",
      title: "Frontend Developer (Freelance)",
      logoUrl: "/thejaastro.png",
      start: "November 2025",
      end: "April 2026",
      description:
        "Shipped a live astrology consultation app on Google Play with 100+ downloads, working with a team of 3+ developers over 5 months. Architected React Native flows for authentication, wallet, chat, calls, and session management. Secured user workflows with JWT authentication and protected navigation. Optimized UI responsiveness and loading states, reducing screen load time from 6 seconds to 700 milliseconds.",
    },
  ],
  education: [
    {
      school: "Sandip University, Nashik",
      href: "https://www.sandipuniversity.edu.in",
      degree: "Master in Computer Application (MCA), CGPA: 9/10",
      logoUrl: "/sandip.png",
      start: "2024",
      end: "2026",
    },
    {
      school: "Commerce Management and Computer Science, Nashik",
      href: "https://cmcscollege.ac.in",
      degree: "Bachelor in Computer Application (BCA), CGPA: 7.6/10",
      logoUrl: "/cmcs.png",
      start: "2021",
      end: "2024",
    },
    {
      school: "Boy's Town Public High School, Nashik",
      href: "https://fta.edu.in",
      degree: "Class XII (Higher Secondary Certificate), HSC Board, 75.6%",
      logoUrl: "/boystown.png",
      start: "2019",
      end: "2021",
    },
  ],
  projects: [
    {
      title: "Talklio",
      href: "https://github.com/outbreak778/Talklio",
      dates: "July 2026 - Present",
      active: true,
      description:
        "A real-time messaging and calling app where I'm building the calling functionality in-house instead of relying on third-party calling APIs. Covers authentication, contacts, chat history, messaging, and call signaling, with native-feel animations and gestures.",
      technologies: [
        "React Native",
        "Expo",
        "Typescript",
        "Socket.io",
        "Node.js",
        "Zustand",
        "Expo Router",
        "Reanimated",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/outbreak778/Talklio",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "https://res.cloudinary.com/dbyqlpgav/video/upload/v1796314269/Video_Project_5_1_e3zmm1.mp4",
    },
    {
      title: "Fetchout API",
      href: "https://github.com/OutBreak778/fetchout-api",
      dates: "July 2025 - Sep 2025",
      active: true,
      description:
        "An online platform to create, manage, and test APIs in one place. It lets developers build and send requests, organize endpoints into a clean workspace, and inspect responses without leaving the browser. Built to replace juggling separate tools for designing, documenting and testing APIs.",
      technologies: [
        "React.js",
        "Node.js",
        "Typescript",
        "TailwindCSS",
        "MongoDB",
        "Prisma",
        "Framer motion",
        "Shadcn UI",
      ],
      links: [
        {
          type: "Website",
          href: "https://fetchout-api.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/OutBreak778/fetchout-api",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "https://res.cloudinary.com/dbyqlpgav/image/upload/v1796313131/Screenshot_2026-12-03_211937_eeh6i5.png",
      video: "https://res.cloudinary.com/dbyqlpgav/video/upload/Screen_Recording_2026-12-03_204932_psyxhv.mp4",
    },
    {
      title: "Resonance",
      href: "https://github.com/OutBreak778/resonance",
      dates: "March 2026 - May 2026",
      active: true,
      description:
        "An AI voice platform built as a clone of ElevenLabs, turning written text into natural-sounding speech. Users enter text, choose a voice, and generate audio they can play back and download, all through a clean, responsive web interface. I built it to explore how modern text-to-speech products work end to end.",
      technologies: [
        "Next.js",
        "Typescript",
        "TailwindCSS",
        "PostgreSQL",
        "Prisma",
        "Shadcn UI",
        "Framer motion",
        "Gemini API"
      ],
      links: [
        {
          type: "Website",
          href: "https://resonance-livid.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/OutBreak778/resonance",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "https://res.cloudinary.com/dbyqlpgav/image/upload/v1796313131/Screenshot_2026-12-03_211656_zbzadl.png",
      video: "https://res.cloudinary.com/dbyqlpgav/video/upload/Screen_Recording_2026-12-03_211420_qyp5rn.mp4",
    },
    {
      title: "Helmet Detection System",
      href: "https://github.com/outbreak778/helmet-detection-model",
      dates: "Feb 2025 - May 2025",
      active: true,
      description:
        "A deep learning system for road safety monitoring that detects motorcycles, whether riders are wearing helmets, and license plates. Built with transfer learning on a pretrained Faster R-CNN model, trained on a custom Roboflow-labeled dataset.",
      technologies: [
        "Python",
        "PyTorch",
        "Faster R-CNN",
        "Torchvision",
        "OpenCV",
        "Roboflow",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/OutBreak778/helmet-detection-model",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "https://res.cloudinary.com/dbyqlpgav/image/upload/v1796313860/images_lqwutj.jpg",
      video: "",
    }
  ],
  hackathons: [
  {
    title: "Technocase Hackathon",
    dates: "Jan 2024",
    location: "Nashik, Maharashtra",
    description:
      "Participated in the Technocase Hackathon, organized by IICMR, and secured 1st place (Gold Medal). Collaborated with a team to analyze the problem statement, brainstorm ideas, and develop an effective solution.",
    image:
      "https://res.cloudinary.com/dbyqlpgav/image/upload/v1796315444/iicmr_hqwmrh.png",
    win: "1st Place Winner – Gold Medal",
    links: [],
  },
  // {
  //   title: "Smart India Hackathon (SIH)",
  //   dates: "Add actual year",
  //   location: "India",
  //   description:
  //     "Worked on AI-Based Real-Time Monitoring of Training Centres for Attendance and Infrastructure Compliance. Collaborated with a team, cleared the initial selection round, and gained experience in AI-based problem-solving.",
  //   image:
  //     "https://res.cloudinary.com/dbyqlpgav/image/upload/v1796315926/SIH-Logo_k7c0iu.png",
  //   links: [
  //     {
  //       title: "Source",
  //       icon: <Icons.globe className="h-4 w-4" />,
  //       href: "https://sih.gov.in",
  //     },
  //   ],
  // },
  {
    title: "Python Programming",
    dates: "Aug 2025",
    location: "IIT Bombay – FOSSEE",
    description:
      "Completed Python programming training and achieved an A grade through the FOSSEE initiative.",
          image:
      "https://res.cloudinary.com/dbyqlpgav/image/upload/v1796316245/fossee-logo_rsrkd0.png",
    win: "A Grade",
    links: [
      {
        title: "Source",
        icon: <Icons.globe className="h-4 w-4" />,
        href: "https://fossee.in/",
      },
    ],
  },
  {
    title: "Machine Learning with Python",
    dates: "Apr 2025",
    location: "Infosys Springboard",
    description:
      "Completed certification covering Python-based machine learning concepts and practical applications.",
          image:
      "https://res.cloudinary.com/dbyqlpgav/image/upload/v1796316307/infosys-springboard_zngfkw.png",
    links: [
      {
        title: "Source",
        icon: <Icons.globe className="h-4 w-4" />,
        href: "https://infyspringboard.onwingspan.com",
      },
    ],
  }
],
} as const;
