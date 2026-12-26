"use client";
import {useState, useEffect} from "react";
import SurvivorCard from "../components/survivorcard";
import Navbar from "../components/Navbar";
import { survivors } from "../data/survivors";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [survivorList, setSurvivorList] = useState(survivors);
  const [hasLoaded, setHasLoaded] = useState(false);
  //Runs once when the page loads: grabs saved survivors from chrome 
 useEffect(() => {
  const saved = localStorage.getItem("entityweb-survivors");
  if (saved) {
    setSurvivorList(JSON.parse(saved));
  }
  setHasLoaded(true);
}, []);

// Runs every time survivorList changes: saves the updated list
useEffect(() => {
  localStorage.setItem("entityweb-survivors", JSON.stringify(survivorList));
}, [survivorList]);
  const [name,setName] = useState("");
  const [subtitle,setSubtitle]=useState("");
  const [perk1, setPerk1]=useState("");
  const [perk2, setPerk2]=useState("");

  const filteredSurvivors = survivorList.filter((character) =>
    character.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    character.perk1.toLowerCase().includes(searchTerm.toLowerCase()) ||
    character.perk2.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddSurvivor = (e: React.FormEvent) => {
  e.preventDefault();
  if (!name.trim()) return;

  const newSurvivor = {
    id: Date.now(),
    name: name.trim(),
    subtitle: subtitle.trim() || "custom survivor",
    perk1: perk1.trim() || "None",
    perk2: perk2.trim() || "None",
    imageUrl: "/avatar.png",
    bio: "Added from the EntityWeb roster.",
  };

  setSurvivorList([...survivorList, newSurvivor]);
  setName("");
  setSubtitle("");
  setPerk1("");
  setPerk2("");
};
const handleDeleteSurvivor = (idToDelete: number) => {
  setSurvivorList(survivorList.filter((item) => item.id !== idToDelete));
};
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-zinc-950 text-white flex flex-col md:flex-row items-start justify-center p-8 gap-8 flex-wrap">
        <input
        type="text"
        placeholder="Search Survivor or perk...."
        value={searchTerm}
        onChange={(e)=> setSearchTerm(e.target.value)}
        className="w-full max-w-md px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-red-600"
        />
        <form
  onSubmit={handleAddSurvivor}
  className="w-full max-w-md bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-3"
>
  <h2 className="text-sm font-semibold text-zinc-200">Add a Survivor</h2>
  <input
    type="text"
    placeholder="Name (e.g. Nea Karlsson)"
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-700 text-sm text-white"
  />
  <input
    type="text"
    placeholder="Subtitle (e.g. balanced landing)"
    value={subtitle}
    onChange={(e) => setSubtitle(e.target.value)}
    className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-700 text-sm text-white"
  />
  <div className="flex gap-2">
    <input
      type="text"
      placeholder="Perk 1"
      value={perk1}
      onChange={(e) => setPerk1(e.target.value)}
      className="w-1/2 px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-700 text-sm text-white"
    />
    <input
      type="text"
      placeholder="Perk 2"
      value={perk2}
      onChange={(e) => setPerk2(e.target.value)}
      className="w-1/2 px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-700 text-sm text-white"
    />
  </div>
  <button
    type="submit"
    className="w-full py-2 rounded-lg bg-red-600 hover:bg-red-500 text-sm font-medium text-white cursor-pointer"
  >
    Add Survivor
  </button>
</form>
        {/* Cards Container */}
        <div className="flex flex-col md:flex-row items-start justify-center gap-8 flex-wrap w-full">
          {filteredSurvivors.map((character) => (
            <SurvivorCard
  key={character.id}
  id={character.id}
  name={character.name}
  subtitle={character.subtitle}
  perk1={character.perk1}
  perk2={character.perk2}
  imageUrl={character.imageUrl}
  onDelete={handleDeleteSurvivor}
  
/>
          ))}
        </div>

      </main>
    </>
  );
}