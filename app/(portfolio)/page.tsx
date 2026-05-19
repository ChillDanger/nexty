import PortfolioContent from "@/components/PortfolioContent";

export default function Home() {
  return (
    <main className="min-h-screen">
      <PortfolioContent />

      <div
        className="flex flex-col flex-1 items-center justify-center 
    bg-zinc-50 font-sans dark:bg-black"
      >
        <h1
          className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 
                    hover:text-cyan-600 dark:hover:text-cyan-400 
                    transition-colors duration-300"
        >
          Daniel Alswanger
        </h1>
        <h2>Hosting:AWS</h2>
        <h3>Backend:Sanity</h3>
        <h4>Frontend:tailwind css</h4>
      </div>
    </main>
  );
}
