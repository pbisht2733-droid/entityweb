"use client";
import Link from "next/link"
import Image from "next/image";
import { useState } from "react";

  export default function SurvivorCard({
  id,
  name,
  subtitle,
  perk1,
  perk2,
  imageUrl,
  onDelete,
}: {
  id: number;
  name: string;
  subtitle: string;
  perk1: string;
  perk2: string;
  imageUrl: string;
  onDelete: (id: number) => void;
}) {
  const [isReady, setIsReady] = useState(false);

  const initials = name
  .trim()
  .split(/\s+/)
  .slice(0, 2)
  .map((part) => part[0]?.toUpperCase() ?? "")
  .join("");

  return (
    <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl w-full max-w-sm text-center shadow-xl">
      <div className="relative w-24 h-24 mx-auto mb-4">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            width={96}
            height={96}
            className={`w-full h-full rounded-full object-cover border-2 shadow-md ${
              isReady
                ? "border-emerald-500 shadow-emerald-900"
                : "border-red-600 shadow-red-950"
            }`}
          />
        ) : (
          <div
            className={`w-full h-full rounded-full flex items-center justify-center bg-zinc-800 text-zinc-100 text-2xl font-bold border-2 shadow-md ${
              isReady
                ? "border-emerald-500 shadow-emerald-900"
                : "border-red-600 shadow-red-950"
            }`}
          >
            {initials || "?"}
          </div>
        )}
        </div>
      

      {/* Notice how we use curly braces {name} to inject the variables! */}
      <h1 className="text-2xl font-bold tracking-wide">{name}</h1>
      <p className="text-zinc-400 text-sm mt-1 lowercase">{subtitle}</p>

      <div className="flex justify-center gap-2 mt-5 mb-6">
        <span className="bg-zinc-800 text-xs px-3 py-1.5 rounded-full border border-zinc-700 text-zinc-300">
          {perk1}
        </span>
        <span className="bg-zinc-800 text-xs px-3 py-1.5 rounded-full border border-zinc-700 text-zinc-300">
          {perk2}
        </span>
        <Link
  href={`/survivor/${id}`}
  className="inline-block mt-3 text-sm text-red-500 hover:text-red-400 underline"
>
  
  View Profile
</Link>
        
      </div>
      <button
  onClick={() => onDelete(id)}
  className="block mx-auto mt-3 text-xs text-zinc-500 hover:text-red-500 cursor-pointer"
>
  Delete
</button>

      <button
        onClick={() => setIsReady(!isReady)}
        className={`w-full py-2.5 text-white font-semibold rounded-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg ${
          isReady
            ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-900/50"
            : "bg-red-600 hover:bg-red-700 shadow-red-950"
        }`}
      >
        {isReady ? "Unready" : "Ready Up"}
      </button>
    </div>
    

    
  );
}
