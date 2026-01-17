import Link from "next/link"

export default function RegistrationClosed() {
  const cardInsetShadows =
    "inset -49.2px 49.2px 49.2px 0 rgba(255,255,255,0.10), inset 49.2px -49.2px 49.2px 3px rgba(165,165,165,0.10)"
  const headingTextShadow = "0 0 3.39px #C76BFF, 0 0 100px #C76BFF"
  const bgImage = "/tm.jpg"

  return (
    <div
      className="relative min-h-screen w-full flex items-center justify-center px-4 py-6"
      style={{
        backgroundImage: `url('${bgImage}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 bg-black/45" />

      <div className="relative mx-auto w-full flex items-center justify-center">
        <div
          className="w-full max-w-[500px] rounded-3xl border border-white/25 bg-purple-900/40 backdrop-blur-md shadow-2xl"
          style={{ boxShadow: cardInsetShadows }}
        >
          <div className="p-8 sm:p-10 md:p-12 text-center">
            {/* Closed Icon */}
            <div className="mx-auto mb-6 w-20 h-20 rounded-full bg-purple-500/20 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-purple-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>

            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
              style={{ color: "#C76BFF", textShadow: headingTextShadow }}
            >
              Registration Closed
            </h1>

            <p className="text-purple-200/80 text-base sm:text-lg mb-8 leading-relaxed">
              Thank you for your interest! The registration period for Recruitment 2026 has ended.
              Stay tuned for future opportunities.
            </p>

            <Link
              href="/"
              className="inline-block rounded-full border-2 border-purple-400 bg-white text-purple-700 font-semibold px-8 py-3 hover:bg-purple-100 transition-colors"
              style={{ boxShadow: "0 8px 20px rgba(0,0,0,0.25)" }}
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}