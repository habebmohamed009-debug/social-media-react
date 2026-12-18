
export default function Authui() {
const stats = [
  { value: '1997', label: 'FOUNDED' },
  { value: '1,100+', label: 'EMPLOYEES' },
  { value: '300K+', label: 'TONS ANNUAL CAPACITY' },
  { value: '25+', label: 'EXPORT MARKETS' },
  { value: '5', label: 'CORE PRODUCTS' },
];
  return (
    <>
        <section >
            <div className="w-full max-w-135">
                {/* Main Brand Heading */}
                <h1 className="text-[42px] sm:text-[46px] font-extrabold tracking-tight text-[#052682] leading-none mb-4">
                SIDPEC Connect
                </h1>

                {/* Subtitle */}
                <p className="text-[20px] sm:text-[22px] font-normal text-[#1C1E21] leading-[1.35] mb-7">
                Connect with colleagues, teams, and company updates across SIDPEC.
                </p>

                {/* About Card */}
                <div className="bg-white rounded-2xl border border-[#E2E6F0] shadow-md p-6 sm:p-7">
                <span className="block text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#052682] mb-1.5">
                    ABOUT SIDPEC
                </span>

                <h2 className="text-[17px] font-bold text-[#111827] leading-snug mb-2.5">
                    Egypt&apos;s Pioneer in Petrochemical Manufacturing Since 1997
                </h2>

                <p className="text-[13.5px] text-[#4B5563] leading-[1.6] mb-5">
                    Sidi Kerir Petrochemicals Company (SIDPEC) is a leading
                    petrochemical producer in Egypt, established in 1997 in Alexandria.
                    We specialize in manufacturing high-quality ethylene, polyethylene
                    (Egyprene), and vital petrochemical products that serve local and
                    international industries. Guided by operational excellence and
                    sustainability, we remain committed to driving industrial growth.
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="bg-[#F4F7FC] border border-[#E3E9F4] rounded-xl px-3.5 py-2.5"
                    >
                        <div className="text-[17px] font-extrabold text-[#052682] leading-tight">
                        {stat.value}
                        </div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#4B5563] mt-0.5">
                        {stat.label}
                        </div>
                    </div>
                    ))}
                </div>
                </div>
            </div>
        </section>
    </>
  )
}
