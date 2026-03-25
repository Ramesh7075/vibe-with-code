import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8 relative bg-black text-cyan uppercase">
      <div className="scanlines" />
      <div className="static-noise" />
      
      <header className="mb-8 text-center z-10 screen-tear">
        <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tighter text-cyan glitch-text" data-text="SYS.SNAKE_PROTOCOL">
          SYS.SNAKE_PROTOCOL
        </h1>
        <p className="text-magenta font-sans text-2xl mt-4 tracking-widest">
          STATUS: CORRUPTED // OVERRIDE ENGAGED
        </p>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-start w-full max-w-7xl z-10">
        
        <aside className="hidden lg:flex flex-col gap-8 screen-tear" style={{ animationDelay: '1s' }}>
          <div className="brutal-border p-6">
            <h3 className="text-magenta font-display text-sm mb-6">
              &gt; INPUT_MATRIX
            </h3>
            <ul className="space-y-4 text-2xl text-cyan font-sans">
              <li className="flex justify-between border-b-4 border-magenta border-dotted pb-2">
                <span>VECTOR</span>
                <span>[ARROWS]</span>
              </li>
              <li className="flex justify-between border-b-4 border-magenta border-dotted pb-2">
                <span>HALT</span>
                <span>[SPACE]</span>
              </li>
              <li className="flex justify-between border-b-4 border-magenta border-dotted pb-2">
                <span>REBOOT</span>
                <span>[R]</span>
              </li>
            </ul>
          </div>

          <div className="brutal-border-magenta p-6">
            <h3 className="text-cyan font-display text-sm mb-6">
              &gt; SYS_DIAGNOSTIC
            </h3>
            <div className="flex flex-col gap-4">
              <div className="h-6 w-full border-4 border-cyan p-1">
                <div className="h-full w-1/3 bg-magenta animate-pulse" />
              </div>
              <p className="text-xl text-cyan font-sans tracking-widest">
                WARN: MEMORY LEAK DETECTED
              </p>
            </div>
          </div>
        </aside>

        <section className="flex justify-center brutal-border p-2">
          <SnakeGame />
        </section>

        <aside className="flex flex-col items-center lg:items-end gap-8 screen-tear" style={{ animationDelay: '2s' }}>
          <MusicPlayer />
        </aside>

      </main>

      <footer className="mt-12 text-magenta font-sans text-2xl tracking-[0.5em] text-center z-10">
        END OF LINE_
      </footer>
    </div>
  );
}
