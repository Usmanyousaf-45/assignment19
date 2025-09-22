// src/app/page.tsx
export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white px-6">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-5xl font-extrabold drop-shadow-lg">🚀 Usman Yousaf</h1>
        <p className="text-xl mt-3 font-light">AI Student | Future Expert</p>
      </header>

      {/* About Section */}
      <section className="max-w-3xl bg-white/10 p-8 rounded-2xl shadow-xl text-center mb-10">
        <h2 className="text-3xl font-bold mb-4">👨‍💻 About Me</h2>
        <p className="text-lg">
          Hi! I am <span className="font-semibold">Usman Yousaf</span>, a passionate student of Artificial Intelligence.  
          My goal is to become an **AI Expert** and create projects that can inspire and help people.  
          I believe in <span className="italic">hard work, consistency, and learning every day</span>. ✨
        </p>
      </section>

      {/* Skills Section */}
      <section className="max-w-4xl bg-white/10 p-8 rounded-2xl shadow-xl text-center mb-10">
        <h2 className="text-3xl font-bold mb-4">💡 My Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-lg font-medium">
          <p className="bg-white/20 py-3 rounded-xl">Python</p>
          <p className="bg-white/20 py-3 rounded-xl">JavaScript</p>
          <p className="bg-white/20 py-3 rounded-xl">TypeScript</p>
          <p className="bg-white/20 py-3 rounded-xl">Next.js</p>
          <p className="bg-white/20 py-3 rounded-xl">Machine Learning</p>
          <p className="bg-white/20 py-3 rounded-xl">Deep Learning</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-10 text-center">
        <p className="text-sm">© {new Date().getFullYear()} | Built with ❤️ by Usman Yousaf</p>
      </footer>
    </main>
  );
}
