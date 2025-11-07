export default function Footer() {
  return (
    <footer className="bg-[#030303] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-sm text-gray-400">© 2025 Mindora. All rights reserved.</p>
          </div>
          <a
            href="https://internetfilter.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-400 hover:text-orange-500 transition-colors duration-300"
          >
            Powered by internetfilter.org
          </a>
        </div>
      </div>
    </footer>
  )
}
