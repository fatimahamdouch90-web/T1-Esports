export default function PageWrapper({ children }) {
    return (
      <div className="bg-black text-white font-orbitron overflow-hidden">
        {children}
      </div>
    );
  }