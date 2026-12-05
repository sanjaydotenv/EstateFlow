// src/components/layout/Navbar.jsx

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface">
      <nav className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-4 md:px-6 lg:px-12">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3">
          <span className="text-xl font-display font-semibold">EstateFlow</span>
        </a>

        {/* Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          <a href="/properties">Buy</a>
          <a href="/properties?intent=rent">Rent</a>
          <a href="/properties?type=new">New Developments</a>
          <a href="/#why-estateflow">About Us</a>
        </div>

        {/* CTA */}
        <div className="hidden lg:flex">
          <a
            href="/contact"
            className="rounded border border-border px-5 py-2.5"
          >
            List Your Property
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
