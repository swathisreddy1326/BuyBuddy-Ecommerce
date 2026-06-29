function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center">

        <div>
          <h2 className="text-2xl font-bold text-orange-500">
            BuyBuddy
          </h2>

          <p className="text-gray-400 mt-2">
            Premium E-Commerce Platform.
          </p>
        </div>

        <div className="flex gap-8 text-gray-400 mt-6 md:mt-0">
          <a href="#" className="hover:text-orange-500">
            About Us
          </a>

          <a href="#" className="hover:text-orange-500">
            Return Policy
          </a>

          <a href="#" className="hover:text-orange-500">
            Contact
          </a>
        </div>

        <div className="text-gray-500 mt-6 md:mt-0">
          © 2026 BuyBuddy
        </div>

      </div>
    </footer>
  );
}

export default Footer;