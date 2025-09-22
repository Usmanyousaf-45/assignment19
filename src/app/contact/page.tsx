export default function ContactPage() {
  return (
    <section className="py-16">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-indigo-600 mb-6 text-center">Get in Touch</h2>
        <p className="text-gray-700 text-center mb-8">
          If you’d like to collaborate, share ideas, or just say hello, feel free to reach out!
        </p>

        <form className="card space-y-4">
          <input className="w-full p-3 rounded-lg border border-gray-200" placeholder="Your name" />
          <input className="w-full p-3 rounded-lg border border-gray-200" placeholder="Your email" />
          <textarea className="w-full p-3 rounded-lg border border-gray-200" rows={5} placeholder="Message"></textarea>
          <button
            type="submit"
            className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-500 text-white font-medium"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
}
