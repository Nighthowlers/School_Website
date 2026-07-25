import React from 'react'

function App() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-alabaster p-4 text-center">
      <header className="max-w-2xl animate-slide-up rounded-2xl border border-sage-light bg-white p-8 shadow-md">
        <h1 className="mb-4 font-display text-4xl font-bold text-forest-primary">
          Excellence International School
        </h1>
        <p className="mb-6 font-sans text-charcoal/80">
          Redesign workspace is successfully initialized. Welcome to the new high-performance, accessible React 19 website!
        </p>
        <div className="inline-flex items-center gap-2 rounded-full bg-gold-light px-4 py-1.5 text-sm font-semibold text-gold-accent">
          <span className="h-2 w-2 rounded-full bg-gold-accent animate-pulse"></span>
          Environment Ready
        </div>
      </header>
    </div>
  )
}

export default App
