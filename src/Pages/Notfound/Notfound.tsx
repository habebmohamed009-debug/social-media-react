
export default function Notfound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F0F2F5] font-sans antialiased selection:bg-[#1877F2]/20">
      {/* Top Navigation Bar */}
     

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-110 w-full text-center">
          {/* Broken Link / Unavailable Content Illustration */}
          <svg
            className="w-28 h-28 mx-auto mb-4"
            viewBox="0 0 112 112"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="56" cy="56" r="52" className="fill-[#E7F3FF]" />
            <rect
              x="30"
              y="24"
              width="52"
              height="64"
              rx="8"
              className="fill-white stroke-[#CED0D4]"
              strokeWidth="2"
            />
            <rect
              x="38"
              y="34"
              width="24"
              height="5"
              rx="2.5"
              className="fill-[#BCC0C4]"
            />
            <rect
              x="38"
              y="43"
              width="36"
              height="4"
              rx="2"
              className="fill-[#E4E6EB]"
            />
            <circle cx="74" cy="74" r="18" className="fill-[#1877F2]" />
            <path
              d="M70.5 77.5L68.5 79.5C66.8431 81.1569 66.8431 83.8431 68.5 85.5C70.1569 87.1569 72.8431 87.1569 74.5 85.5L76.5 83.5M77.5 70.5L79.5 68.5C81.1569 66.8431 81.1569 64.1569 79.5 62.5C77.8431 60.8431 75.1569 60.8431 73.5 62.5L71.5 64.5"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M68 68L70.5 70.5M77.5 77.5L80 80"
              stroke="white"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          {/* Error Heading & Description */}
          <h1 className="text-[20px] font-bold text-[#050505] leading-6 mb-2">
            This content isn&apos;t available right now
          </h1>
          <p className="text-[15px] text-[#65676B] leading-5 mb-6">
            When this happens, it&apos;s usually because the owner only shared it
            with a small group of people, changed who can see it or it&apos;s been
            deleted.
          </p>

          {/* Primary & Secondary Actions */}
          <div className="flex flex-col items-center gap-3">
            <a
              href="/"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-md bg-[#1877F2] hover:bg-[#166FE5] active:scale-[0.99] text-white text-[15px] font-semibold transition-all shadow-xs"
            >
              Go to News Feed
            </a>

            <button
              type="button"
              onClick={() => window.history.back()}
              className="text-[15px] font-semibold text-[#1877F2] hover:underline cursor-pointer"
            >
              Go Back
            </button>

            <a
              href="/help"
              className="text-[15px] font-semibold text-[#1877F2] hover:underline"
            >
              Visit Help Center
            </a>
          </div>
        </div>
      </main>

      {/* Subtle Footer */}
      <footer className="py-4 px-4 text-center text-xs text-[#8A8D91]">
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 mb-1">
          <a href="/privacy" className="hover:underline">
            Privacy
          </a>
          <span>·</span>
          <a href="/terms" className="hover:underline">
            Terms
          </a>
          <span>·</span>
          <a href="/cookies" className="hover:underline">
            Cookies
          </a>
          <span>·</span>
          <a href="/help" className="hover:underline">
            Help
          </a>
        </div>
        <p>Social © {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}
