import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 p-6 md:p-20">
      <div className="max-w-2xl mx-auto space-y-12">
        
        {/* Hero Section */}
        <header className="space-y-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">Andrew Kostick</h1>
            <p className="text-zinc-500 dark:text-zinc-400 text-lg">
              Software Engineer specializing in Distributed Systems & Backend Architecture.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">GitHub</Button>
            <Button variant="outline" size="sm">LinkedIn</Button>
            <Button size="sm">Download CV</Button>
          </div>
        </header>

        {/* Projects Section */}
        <section className="space-y-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Selected Work</h2>
          
          <div className="grid gap-6">
            
            {/* Project 1 */}
            <div className="group space-y-2">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-xl group-hover:text-blue-600 transition-colors">
                  AuraMesh
                </h3>
                <span className="text-xs font-mono text-zinc-400 underline">v1.2.0</span>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                A high-throughput service mesh built to handle millions of concurrent RPC calls. 
                Optimized for low-latency communication between Java microservices using a custom implementation of the Raft consensus algorithm.
              </p>
              <div className="flex gap-2">
                <span className="text-[10px] px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800">Java</span>
                <span className="text-[10px] px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800">Spring Boot</span>
                <span className="text-[10px] px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800">gRPC</span>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group space-y-2">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-xl group-hover:text-blue-600 transition-colors">
                  VortexDB
                </h3>
                <span className="text-xs font-mono text-zinc-400 underline">WIP</span>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                An experimental, append-only key-value store written in C. Features a custom LRU caching layer and a write-ahead log (WAL) to ensure data integrity during sudden system failures.
              </p>
              <div className="flex gap-2">
                <span className="text-[10px] px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800">C</span>
                <span className="text-[10px] px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800">Linux API</span>
                <span className="text-[10px] px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800">Systems</span>
              </div>
            </div>

            {/* Project 3 */}
            <div className="group space-y-2">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-xl group-hover:text-blue-600 transition-colors">
                  SpectraLens
                </h3>
                <span className="text-xs font-mono text-zinc-400 underline">Live</span>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                A real-time analytics dashboard that visualizes network traffic anomalies using machine learning. Processes 50k+ events per second via a distributed Kafka pipeline.
              </p>
              <div className="flex gap-2">
                <span className="text-[10px] px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800">Python</span>
                <span className="text-[10px] px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800">Kafka</span>
                <span className="text-[10px] px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800">React</span>
              </div>
            </div>

          </div>
        </section>

        {/* Footer */}
        <footer className="pt-10 border-t border-zinc-100 dark:border-zinc-900 flex justify-between items-center">
          <p className="text-xs text-zinc-400">© 2026 Andrew Kostick</p>
          <div className="font-mono text-[10px] text-zinc-400">
            (Press <kbd className="bg-zinc-100 dark:bg-zinc-800 px-1 rounded">d</kbd> for dark mode)
          </div>
        </footer>

      </div>
    </div>
  )
}