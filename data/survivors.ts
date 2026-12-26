export interface Survivor {
  id: number;
  name: string;
  subtitle: string;
  perk1: string;
  perk2: string;
  imageUrl: string;
  bio: string;
}

export const survivors: Survivor[] = [
  {
    id: 1,
    name: "Dwight Fairfield",
    subtitle: "bond & prove thyself",
    perk1: "Sprint Burst",
    perk2: "Adrenaline",
    imageUrl: "/dwight.png",
    bio: "A nervous leader who keeps the team together and speeds up generator repairs when everyone sticks close.",
  },
  {
    id: 2,
    name: "Meg Thomas",
    subtitle: "quick & quiet",
    perk1: "Dead Hard",
    perk2: "Iron Will",
    imageUrl: "/meg.png",
    bio: "A former track star built for chases, vaulting cleanly and outrunning threats with raw momentum.",
  },
  {
    id: 3,
    name: "Claudette Morel",
    subtitle: "empathy & botany knowledge",
    perk1: "Self-Care",
    perk2: "We'll Make It",
    imageUrl: "/claudette.png",
    bio: "A quiet botanist who spots injured teammates early and keeps the squad alive through fast heals.",
  },
];