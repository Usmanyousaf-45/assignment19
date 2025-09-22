export default function AboutPage() {
  return (
    <section className="py-16">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-indigo-600 mb-6">About Me</h2>
        <p className="text-gray-700 mb-8 leading-relaxed">
          My name is <span className="font-semibold">Usman Yousaf</span>. 
          I am currently studying <span className="text-purple-700 font-semibold">Artificial Intelligence</span> 
          and I have a strong passion for learning programming, building websites, 
          and exploring modern technologies like Machine Learning and AI-driven systems.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-xl font-semibold mb-2">🎯 Goal</h3>
            <p className="text-gray-600">To become a skilled AI Expert who can build intelligent solutions for real-world problems.</p>
          </div>
          <div className="card">
            <h3 className="text-xl font-semibold mb-2">📚 Skills</h3>
            <p className="text-gray-600">Programming, Web Development (Next.js, TypeScript, Tailwind), and AI concepts.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
