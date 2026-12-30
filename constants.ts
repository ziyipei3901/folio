// Copyright Ayush Singh 2021,2022. All Rights Reserved.
// Project: folio
// Author contact: https://www.linkedin.com/in/alphaayush/
// This file is licensed under the MIT License.
// License text available at https://opensource.org/licenses/MIT

export const METADATA = {
  title: "Ziyi Pei | Personal Portfolio",
  description:
    "Explore Ziyi Pei's education, professional experience, projects, and interests in business, data analytics, and artificial intelligence.",
  siteUrl: "https://ziyipei-01.netlify.app/",
};

export const MENULINKS = [
  { name: "Home", ref: "home" },
  { name: "About Me", ref: "about" },
  { name: "Education", ref: "education" },
  { name: "Experience", ref: "timeline" },
  { name: "Projects", ref: "works" },
  { name: "Skills", ref: "skills" },
  { name: "Contact", ref: "contact" },
];

export const TYPED_STRINGS = [
  "I explore business and technology",
  "I research emerging industries",
  "I turn data into insights",
  "I experiment with creative AI",
];

export const EMAIL = "ziyipei_01@outlook.com";

 export const SOCIAL_LINKS = {
  github: "https://github.com/ziyipei3901",
};

export interface IProject {
  name: string;
  description: string;
  gradient: [string, string];
  tech: string[];
  demoUrl?: string;
  sourceUrl?: string;
}

export const PROJECTS: IProject[] = [
    {
    name: "Daily Habit Tracker",
    description: "Built an interactive habit-tracking web application from scratch, featuring daily progress tracking, habit management and persistent local storage.",
    gradient: ["#D6EFFF", "#A6DBFF"],
    tech: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    demoUrl: "https://ziyi-habit-tracker.netlify.app/",
    sourceUrl: "https://github.com/ziyipei3901/habit-tracker",
  },
  {
    name: "E-Commerce Delivery Risk Analysis",
    description: "Analysing delivery delays using supply chain data and exploring predictive models for high-risk orders.",
    gradient: ["#D5EFFF", "#A6DBFF"],
    tech: ["SAS", "Data Analysis", "Supply Chain"],
  },
  {
    name: "Requirements Manasgement System",
    description: "Designing a requirements management system with prioritisation, iteration planning and dashboard features.",
    gradient: ["#E1EEFF", "#B9CEFF"],
    tech: ["Systems Analysis", "UML", "System Design"],
  },
  {
    name: "Cross-Platform Marketing AI Agent",
    description: "Exploring AI-assisted marketing strategies across Taobao, Xiaohongshu and Douyin.",
    gradient: ["#D9F6F6", "#ABE3EA"],
    tech: ["AI Agents", "Marketing Analytics"],
  },
  {
    name: "Personal Portfolio Website",
    description: "Customising an open-source portfolio with responsive layouts, animations and personal content.",
    gradient: ["#D9F4FF", "#A1D7FE"],
    tech: ["React", "Next.js", "GitHub", "SCSS"],
  },
];

export const SKILLS = {
  data: [
    "SQL",
    "Microsoft Excel",
    "Python (Foundations)",
    "SAS (Coursework)",
  ],
  business: [
    "Industry Research",
    "Financial Analysis",
    "Systems Analysis",
    "UML",
  ],
  digital: [
    "Git & GitHub (Learning)",
    "HTML & CSS (Learning)",
    "React & Next.js (Learning)",
    "Figma (Prototyping)",
  ],
  languages: [
    "Mandarin Chinese",
    "English (IELTS 7.0)",
  ],
};

export enum Branch {
  LEFT = "leftSide",
  RIGHT = "rightSide",
}

export enum NodeTypes {
  CONVERGE = "converge",
  DIVERGE = "diverge",
  CHECKPOINT = "checkpoint",
}

export enum ItemSize {
  SMALL = "small",
  LARGE = "large",
}

export const TIMELINE: Array<TimelineNodeV2> = [
  {
    type: NodeTypes.CHECKPOINT,
    title: "2026",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Investment Intern",
    subtitle: "Shum Yip Capital · Oct 2026 – Jan 2027",
    details: [
      "Industry research and preliminary investment assessments.",
      "Financial analysis, due diligence support and report preparation.",
    ],
    size: ItemSize.SMALL,
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2025",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Product Operations Intern",
    subtitle: "Yasheng Weige · May 2025 – Jul 2025",
    details: [
      "Managed daily operations for over 150 products.",
      "Analysed sales, conversions and profit using Excel and Amazon Seller Central.",
    ],
    size: ItemSize.SMALL,
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
];

export type TimelineNodeV2 = CheckpointNode | BranchNode;

export interface CheckpointNode {
  type: NodeTypes.CHECKPOINT;
  title: string;
  subtitle?: string;
  details?: string[];
  size: ItemSize;
  image?: string;
  slideImage?: string;
  shouldDrawLine: boolean;
  alignment: Branch;
}

export interface BranchNode {
  type: NodeTypes.CONVERGE | NodeTypes.DIVERGE;
}

export const GTAG = "UA-163844688-1";
