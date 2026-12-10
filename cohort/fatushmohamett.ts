// Cohort member: Fatumo Mohamed Noor
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Fatumo Mohamed Noor",
  location: "Kenya",
  goals: [
    "Learn Full Stack Software Engineering",
    "Learn JavaScript and TypeScript",
    "Become a Software Developer"
  ],
  githubUrl: "https://github.com/fatushmohamett"
};

function introduce(member: CohortMember): string {
  return `My name is ${member.name}, I am from ${member.location}, and my goals are ${member.goals.join(", ")}.`;
}

console.log(introduce(member));

