const Contact = () => {
  return (
    <section className="max-w-lg mx-auto">
      <h2 className="text-2xl font-bold text-center mb-6">Contact Me</h2>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-2 rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-2 rounded"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border p-2 rounded"
          rows={4}
        ></textarea>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Send
        </button>
      </form>
    </section>
  );
};

export default Contact;
