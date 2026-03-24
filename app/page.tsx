import ICForm from "./ic-form"
import CompanyForm from "./company-form"

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">

      {/* Header */}
      <header className="px-12 pt-10 pb-0 max-md:px-6">
        <span className="text-[20px] font-medium tracking-[0.08em]">
          The Practice
        </span>
      </header>

      {/* Hero */}
      <section className="px-12 pt-20 pb-20 max-md:px-6 max-md:pt-12 max-md:pb-12">
        <div className="max-w-[640px]">
          <h1 className="text-[48px] max-md:text-[32px] font-medium leading-[1.15] mb-8">
            The most capable contractors no longer need a single employer to reach their potential. They need a firm.
          </h1>
          <p className="text-[18px] max-md:text-base leading-relaxed text-black/75">
            The Practice represents elite independent contributors — sourcing engagements,
            managing coordination, protecting against disputes, and ensuring payment within
            terms. For companies, it offers vetted capability without the overhead of a hire.
          </p>
        </div>
      </section>

      {/* IC Section */}
      <div className="border-t border-black">
        <section className="px-12 pt-20 pb-20 max-md:px-6 max-md:pt-12 max-md:pb-12">
          <div className="max-w-[640px]">
            <h2 className="text-[28px] max-md:text-[22px] font-medium mb-6">
              Apply for representation
            </h2>
            <p className="text-base leading-relaxed mb-10 text-black/75">
              Representation is offered selectively, not as an open marketplace. Accepted
              contractors receive curated engagements matched to their profile, AI-assisted
              project coordination, and back-office handled end to end — from contract to payment.
            </p>
            <ICForm />
          </div>
        </section>
      </div>

      {/* Company Section */}
      <div className="border-t border-black">
        <section className="px-12 pt-20 pb-20 max-md:px-6 max-md:pt-12 max-md:pb-12">
          <div className="max-w-[640px]">
            <h2 className="text-[28px] max-md:text-[22px] font-medium mb-6">
              Request an introduction
            </h2>
            <p className="text-base leading-relaxed mb-10 text-black/75">
              Access to vetted independent contractors who have chosen to work this way.
              No recruiting overhead, no headcount commitment. Capability matched to the
              engagement, available when the need exists.
            </p>
            <CompanyForm />
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-black px-12 py-10 max-md:px-6">
        <p className="text-[13px] text-black/40">thepractice.inc</p>
      </footer>

    </main>
  )
}
