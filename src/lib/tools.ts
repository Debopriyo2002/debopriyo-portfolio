/** What each project was built with. */
export const projects: Record<string, string[]> = {
  AgentLink: ["TypeScript", "React", "Next.js", "Node.js", "Git", "Vercel"],
  Argus: ["Python", "JavaScript", "React", "Flask", "pandas", "NetworkX", "Git"],
  Roomies: ["JavaScript", "Node.js", "Bootstrap", "Firebase", "Git"],
};

/** Tools used outside the three projects above. */
const elsewhere: Record<string, string> = {
  Kotlin: "my SmartInternz shopping app",
  MySQL: "my hotel management system",
};

export const tools = [
  "TypeScript",
  "JavaScript",
  "Python",
  "Java",
  "Kotlin",
  "C",
  "C++",
  "PHP",
  "React",
  "Next.js",
  "Node.js",
  "Flask",
  "Redux",
  "Bootstrap",
  "CodeIgniter",
  "MySQL",
  "SQL Server",
  "MongoDB",
  "Firebase",
  "pandas",
  "NumPy",
  "NetworkX",
  "Git",
  "Vercel",
  "Netlify",
  "Android Studio",
  "Figma",
  "Tableau",
];

export function whereUsed(tool: string) {
  const places = Object.keys(projects).filter((name) => projects[name].includes(tool));
  if (elsewhere[tool]) places.push(elsewhere[tool]);
  if (places.length === 0) return `${tool}: part of my toolkit`;
  return `${tool}: used in ${new Intl.ListFormat("en-GB").format(places)}`;
}
