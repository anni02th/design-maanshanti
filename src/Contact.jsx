import { motion } from 'framer-motion';

function Contact() {
  return (
    <motion.section
      className="max-w-2xl mx-auto my-16 p-8 bg-white rounded-xl shadow-lg"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-3xl font-bold mb-4 text-pink-700">Contact</h2>
      <p className="text-lg text-gray-700 mb-4">
        Reach out to Maanshanti for support, questions, or to book a session.
      </p>
      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
        />
        <textarea
          placeholder="Your Message"
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
          rows={4}
        />
        <button
          type="submit"
          className="bg-pink-600 text-white rounded-lg px-6 py-2 font-semibold hover:bg-pink-700 transition"
        >
          Send Message
        </button>
      </form>
    </motion.section>
  );
}

export default Contact;