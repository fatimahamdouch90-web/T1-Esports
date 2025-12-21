export default function Section({ children, dark = false }) {
    return (
      <section
        className={`py-32 px-6 ${
          dark ? "bg-[#050505]" : "bg-black"
        }`}
      >
        <div className="max-w-6xl mx-auto">{children}</div>
      </section>
    );
  }