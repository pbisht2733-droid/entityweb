import Link from "next/link";
import Navbar from "../../../components/Navbar";
import { survivors } from "../../../data/survivors";

export default async function SurvivorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
 const { id } = await params;
const character = survivors.find((item) => String(item.id) === String(id));

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-8 gap-6">
        <Link
          href="/"
          className="text-sm text-zinc-400 hover:text-white underline"
        >
          ← Back to all survivors
        </Link>

        {character ? (
          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl max-w-md w-full text-center space-y-4">
            <h1 className="text-2xl font-bold">{character.name}</h1>
            <p className="text-zinc-400">{character.subtitle}</p>
            <p className="text-sm text-zinc-300 leading-relaxed">{character.bio}</p>
            <div className="flex justify-center gap-3 pt-2">
              <span className="px-3 py-1 rounded-full bg-zinc-800 text-sm">
                {character.perk1}
              </span>
              <span className="px-3 py-1 rounded-full bg-zinc-800 text-sm">
                {character.perk2}
              </span>
            </div>
          </div>
        ) : (
          <p className="text-red-500">Survivor not found.</p>
        )}
      </main>
    </>
  );
}