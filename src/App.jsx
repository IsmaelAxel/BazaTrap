function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center">

      <h1 className="font-anton text-7xl text-white md:text-9xl">
        BAZA<span className="text-primary">TRAP</span>
      </h1>

      <p className="mt-4 font-inter text-lg text-gray-300">
        Tu bazar online
      </p>

      <button
        className="
          mt-8
          rounded-lg
          bg-primary
          px-8
          py-3
          font-semibold
          text-white
          transition-all
          duration-300
          hover:scale-105
          hover:bg-primary-hover
        "
      >
        Ver productos
      </button>

    </main>
  )
}

export default App