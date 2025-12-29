export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white py-10 border-t border-emerald-100 text-center">
      <div className="max-w-7xl mx-auto px-4">
        <span className="text-xl font-bold serif tracking-wider text-emerald-950">
          AUREUS LOGIC<span className="gold-text">_</span>
        </span>
        <p className="text-emerald-600 text-xs mt-4">
          A Product of Capital Markets Academy. &copy; {currentYear}.
          <br />
          Trading involves substantial risk of loss. Software is for educational
          purposes only.
        </p>
      </div>
    </footer>
  );
}