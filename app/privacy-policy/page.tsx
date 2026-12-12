import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | SWASAM App",
  description:
    "Privacy Policy for SWASAM, the digital thrift and cooperative bank ledger system.",
};

const css = `
.pp-root {
  --bg: #050a14;
  --card: #0a1322;
  --card-glow: #0d1b30;
  --line: #15233a;
  --text: #d3dae6;
  --heading: #ffffff;
  --muted: #8d9bb2;
  --accent: #06c8e8;
  min-height: 100vh;
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font: 16px/1.75 Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  color-scheme: dark;
  -webkit-text-size-adjust: 100%;
}
.pp-root, .pp-root * { box-sizing: border-box; }
.pp-root .pp-wrap { max-width: 1120px; margin: 0 auto; padding: 64px 24px 80px; }
.pp-root .pp-back {
  display: inline-flex; align-items: center; gap: 8px;
  color: var(--accent); font-weight: 700; text-decoration: none; margin-bottom: 44px;
}
.pp-root .pp-back:hover, .pp-root .pp-back:focus-visible { text-decoration: underline; }
.pp-root a:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; border-radius: 3px; }
.pp-root .pp-card {
  background: linear-gradient(135deg, var(--card) 55%, var(--card-glow));
  border: 1px solid var(--line); border-radius: 28px;
  padding: 56px 60px; margin-bottom: 40px;
}
.pp-root .pp-badge {
  display: flex; align-items: center; gap: 12px; color: var(--accent);
  font-size: 0.9rem; font-weight: 700; letter-spacing: .03em; text-transform: uppercase;
}
.pp-root .pp-badge svg { width: 22px; height: 22px; flex: none; }
.pp-root h1 { color: var(--heading); font-size: clamp(2rem, 5vw, 3rem); font-weight: 700; line-height: 1.15; margin: 18px 0 14px; }
.pp-root h2 { color: var(--heading); font-size: 1.4rem; font-weight: 700; line-height: 1.75; margin: 0 0 14px; }
.pp-root .pp-meta { color: var(--muted); font-weight: 500; margin: 0; }
.pp-root p { margin: 0 0 16px; }
.pp-root p:last-child, .pp-root ul:last-child { margin-bottom: 0; }
.pp-root strong { color: var(--heading); font-weight: 700; }
.pp-root ul { margin: 0 0 16px; padding-left: 22px; list-style: disc; }
.pp-root li { margin-bottom: 8px; }
.pp-root li::marker { color: var(--accent); }
.pp-root a { color: var(--accent); overflow-wrap: anywhere; text-decoration: underline; }
.pp-root a.pp-back { text-decoration: none; overflow-wrap: normal; }
.pp-root a.pp-back:hover, .pp-root a.pp-back:focus-visible { text-decoration: underline; }
.pp-root address { font-style: normal; }
@media (max-width: 640px) {
  .pp-root .pp-wrap { padding: 28px 14px 48px; }
  .pp-root .pp-back { margin-bottom: 24px; }
  .pp-root .pp-card { padding: 28px 20px; border-radius: 20px; margin-bottom: 20px; }
  .pp-root h2 { font-size: 1.15rem; }
}
`;

export default function PrivacyPolicyPage() {
  return (
    <div className="pp-root">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="pp-wrap">
        <Link className="pp-back" href="/">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Landing Page
        </Link>

        <main>
          <header className="pp-card">
            <div className="pp-badge">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              Official Privacy Document
            </div>
            <h1>Privacy Policy</h1>
          </header>
          <section className="pp-card">
            <p>
              The{" "}
              <strong>
                SWASAM Community &amp; Cooperative Bank Ledger Platform
              </strong>{" "}
              (“SWASAM”, “we”, “us”) is committed to protecting the privacy,
              confidentiality, and security of the information you and your
              group entrust to us through the SWASAM app and website.
            </p>
            <p>
              SWASAM is a digital thrift and cooperative bank ledger system for
              Self-Help Groups (SHGs), thrift circles, community collectives,
              NGOs, and cooperative credit institutions. It replaces paper
              notebooks and manual cash books with member registries, thrift
              collections, loan and EMI tracking, cooperative bank
              reconciliation, audit reports, and year-end dividend calculations.
            </p>
            <p>
              This Privacy Policy explains how we collect, use, store, share,
              and safeguard information when you request a demo, register a
              group, or use SWASAM to run your circle’s meetings and accounts.
            </p>
          </section>
          <section className="pp-card">
            <h2>1. Information We Collect</h2>
            <p>
              We collect only what is needed to run your group’s ledger and to
              keep it secure.
            </p>
            <ul>
              <li>
                <strong>Leader and enquiry details:</strong> name, mobile
                number, group or society name, district or city, and the type of
                group (thrift circle, bank linkage, NGO or co-op) submitted
                through our demo and setup form.
              </li>
              <li>
                <strong>Account details:</strong> login credentials, one-time
                passwords (OTP), and the role assigned to you, such as
                President, Secretary, or Treasurer.
              </li>
              <li>
                <strong>Member registry:</strong> member names, contact details,
                ID or KYC reference, nominee details, passbook numbers, and
                attendance.
              </li>
              <li>
                <strong>Thrift and loan records:</strong> savings deposits,
                internal and bank-linked loans, interest rates, EMI schedules,
                fines, fee waivers, dividends, and exit settlements.
              </li>
              <li>
                <strong>Bank linkage details:</strong> cooperative bank name,
                account reference, IFSC, virtual passbook identifier, deposit
                references such as UTR numbers, and UPI or QR collection
                records.
              </li>
              <li>
                <strong>Governance records:</strong> meeting minutes,
                resolutions, and approval logs (including three-bearer
                sign-offs) with timestamps and user IDs.
              </li>
              <li>
                <strong>Device and usage data:</strong> device type, app
                version, IP address, and diagnostic logs used for security and
                performance.
              </li>
            </ul>
          </section>
          <section className="pp-card">
            <h2>2. How We Use Your Information</h2>
            <ul>
              <li>
                Maintain your group’s member ledgers, cash book, bank book, and
                passbooks.
              </li>
              <li>
                Calculate EMIs, reducing-balance interest, dividends, and
                early-exit settlements.
              </li>
              <li>
                Reconcile group cash against cooperative bank statements and
                flag mismatches.
              </li>
              <li>
                Generate audit statements, bank-linkage scorecards, and AGM
                reports.
              </li>
              <li>
                Verify actions through OTP and multi-bearer approvals, and keep
                tamper-proof audit trails.
              </li>
              <li>
                Send SMS or digital receipts, reminders for overdue EMIs, and
                service notices.
              </li>
              <li>
                Respond to demo requests, onboarding, and support queries.
              </li>
              <li>
                Detect fraud, secure accounts, and meet legal and regulatory
                obligations.
              </li>
            </ul>
          </section>
          <section className="pp-card">
            <h2>3. Group Data and Roles</h2>
            <p>
              Ledger data belongs to your group. Office-bearers who register a
              circle are responsible for entering accurate member information
              and for having the members’ permission to record their details in
              SWASAM. Members can see their own savings and loan statements, and
              what each office-bearer can view or change depends on their
              assigned role.
            </p>
          </section>
          <section className="pp-card">
            <h2>4. Financial Information and Payments</h2>
            <p>
              SWASAM is a record-keeping and reconciliation tool. It is not a
              bank, NBFC, or payment gateway, and it does not hold group money.
              Deposits, UPI payments, and bank transfers are made through your
              cooperative bank or payment provider, and SWASAM records the
              references so your books can be reconciled. We do not ask for or
              store card numbers, bank PINs, or banking passwords.
            </p>
          </section>
          <section className="pp-card">
            <h2>5. Promotional Communications</h2>
            <p>
              We may send announcements, feature updates, training or onboarding
              information, and details of our services. Where the law requires,
              you can opt out of promotional messages at any time. Essential
              service messages, such as OTPs, receipts, and security alerts,
              will still be sent.
            </p>
          </section>
          <section className="pp-card">
            <h2>6. Consent</h2>
            <p>
              By submitting the setup form, registering a group, or using
              SWASAM, you consent to the collection and processing of
              information as described in this Policy. Where you provide
              information about other people, such as members or nominees, you
              confirm that you are authorized to do so.
            </p>
          </section>
          <section className="pp-card">
            <h2>7. Data Security</h2>
            <p>
              We use reasonable administrative, technical, and organizational
              safeguards, including OTP-based verification, role-based access,
              three-bearer authorization for critical actions, and permanent
              timestamped audit logs. No electronic system is completely secure,
              and we cannot guarantee absolute security. Please keep your login
              and OTPs private and tell us promptly if you suspect misuse.
            </p>
          </section>
          <section className="pp-card">
            <h2>8. Data Sharing</h2>
            <p>
              We do not sell your personal or financial information. We share
              data only:
            </p>
            <ul>
              <li>
                With the cooperative bank, SHG federation, or auditor your group
                chooses to connect or export reports to, such as for
                bank-linkage or NABARD-style grading.
              </li>
              <li>
                With service providers who help us run SWASAM (such as hosting,
                SMS and OTP delivery, and analytics), under confidentiality
                obligations.
              </li>
              <li>With your consent.</li>
              <li>When required by law or a lawful government request.</li>
              <li>
                To protect the security, rights, or property of SWASAM, its
                users, or others, where permitted by law.
              </li>
            </ul>
          </section>
          <section className="pp-card">
            <h2>9. Data Retention</h2>
            <p>
              We keep group and member records for as long as your circle’s
              account is active and as long as necessary afterwards to provide
              services, meet audit, accounting, and legal requirements, resolve
              disputes, and maintain business records. Audit logs are kept to
              preserve the integrity of your books.
            </p>
          </section>
          <section className="pp-card">
            <h2>10. Your Rights</h2>
            <ul>
              <li>Access the personal information we hold about you.</li>
              <li>Correct inaccurate or incomplete information.</li>
              <li>Update your details.</li>
              <li>Request deletion where legally permissible.</li>
              <li>Withdraw consent where processing is based on consent.</li>
              <li>
                Nominate another person to exercise your rights, as provided
                under applicable law.
              </li>
            </ul>
          </section>
          <section className="pp-card">
            <h2>11. Data Deletion</h2>
            <p>
              To request deletion of your account or data, write to{" "}
              <a href="mailto:desk@swasam.coop">desk@swasam.coop</a> from your
              registered contact. Some information, such as financial entries,
              audit trails, and records needed for legal, accounting, or dispute
              purposes, may need to be retained and may be anonymized instead of
              deleted.
            </p>
          </section>
          <section className="pp-card">
            <h2>12. Children’s Information</h2>
            <p>
              SWASAM is meant for adult group members and office-bearers. We do
              not knowingly collect personal information from children under 18.
              Nominee details entered by a member are used only for the group’s
              records.
            </p>
          </section>
          <section className="pp-card">
            <h2>13. Applicable Law</h2>
            <p>
              We handle personal data in accordance with the Digital Personal
              Data Protection Act, 2023, the Information Technology Act, 2000,
              and other applicable laws of India.
            </p>
          </section>
          <section className="pp-card">
            <h2>14. Policy Updates</h2>
            <p>
              We may update this Privacy Policy from time to time. The revised
              version will be published on this page with a new effective date,
              and continued use of SWASAM after publication constitutes
              acceptance of the revised Policy.
            </p>
          </section>
          <section className="pp-card">
            <h2>15. Contact Us</h2>
            <address>
              SWASAM Community &amp; Cooperative Bank Ledger Platform
              <br />
              Cooperative &amp; Community Support Hub
              <br />
              [Registered address]
              <br />
              Email: <a href="mailto:desk@swasam.coop">desk@swasam.coop</a>
            </address>
          </section>
        </main>
      </div>
    </div>
  );
}