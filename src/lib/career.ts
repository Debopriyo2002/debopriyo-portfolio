import type { IconName } from "@/components/Icon";

export const years = [2021, 2022, 2023, 2024, 2025, 2026, 2027];

export type Stop = {
  id: string;
  kind: "Study" | "Work" | "Next";
  /** Position and length on the 2021 to 2027 axis, in percent. */
  from: number;
  width: number;
  year: string;
  /** Text inside the bar, when there is room for it. */
  short: string;
  title: string;
  /** Short name for the list, full name for the card. */
  place: string;
  org: string;
  date: string;
  text: string;
  tags: string[];
  icon: IconName;
};

export const stops: Stop[] = [
  {
    id: "bca",
    kind: "Study",
    from: 5.95,
    width: 42.86,
    year: "2021",
    short: "BCA",
    title: "BCA",
    place: "Christ (Deemed to be University)",
    org: "Christ (Deemed to be University), Delhi NCR",
    date: "June 2021 to May 2024",
    text: "Graduated with first class. I built Roomies while I was here.",
    tags: ["JavaScript", "Node.js", "Firebase"],
    icon: "cap",
  },
  {
    id: "pantech",
    kind: "Work",
    from: 19.05,
    width: 1.3,
    year: "2022",
    short: "",
    title: "Python developer",
    place: "Pantech",
    org: "Pantech",
    date: "May 2022",
    text: "A short role working in Python.",
    tags: ["Python"],
    icon: "code",
  },
  {
    id: "smartinternz",
    kind: "Work",
    from: 22.62,
    width: 3.57,
    year: "2022",
    short: "",
    title: "Android developer",
    place: "SmartInternz",
    org: "SmartInternz",
    date: "August to October 2022",
    text: "Built a shopping app in Kotlin, from product listings to checkout.",
    tags: ["Kotlin"],
    icon: "phone",
  },
  {
    id: "groveus",
    kind: "Work",
    from: 42.86,
    width: 4.76,
    year: "2024",
    short: "",
    title: "Web developer intern",
    place: "Groveus Informatics",
    org: "Groveus Informatics Pvt Ltd",
    date: "January to April 2024",
    text: "Developed websites and SQL databases for clients, including Anytime Packers and Movers and State Cargo, and did all of their SEO.",
    tags: ["Websites", "SQL", "SEO"],
    icon: "laptop",
  },
  {
    id: "mca",
    kind: "Study",
    from: 66.67,
    width: 27.38,
    year: "2025",
    short: "MCA",
    title: "MCA",
    place: "PES University",
    org: "PES University, Bangalore",
    date: "September 2025 to July 2027",
    text: "I built Argus and AgentLink during this course.",
    tags: ["TypeScript", "React", "Python"],
    icon: "cap",
  },
  {
    id: "gronit",
    kind: "Work",
    from: 67.86,
    width: 17.3,
    year: "2025",
    short: "GronIT",
    title: "Machine learning member",
    place: "GronIT club, PES University",
    org: "GronIT, PES University",
    date: "October 2025 to now",
    text: "Part of the club’s machine learning group, alongside my MCA.",
    tags: ["Machine learning"],
    icon: "people",
  },
  {
    id: "open",
    kind: "Next",
    from: 85.71,
    width: 8.34,
    year: "Now",
    short: "Open",
    title: "Open to collab",
    place: "Projects and teams",
    org: "New projects and teams",
    date: "Right now",
    text: "Have something in mind? Tell me about it in the form below.",
    tags: [],
    icon: "spark",
  },
];
