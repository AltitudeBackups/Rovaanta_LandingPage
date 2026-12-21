import React from 'react'

import { LegalLayout } from '../shared/rovaanta/LegalLayout'
import { COMPANY, type Navigate } from '../shared/rovaanta/site'

type Props = Partial<typeof args> & { section?: string; onNavigate?: Navigate }

export default function Privacy(props: Props) {
  const { effective, version, section, onNavigate } = { ...args, ...props }
  return (
    <LegalLayout
      page="privacy"
      title="Privacy Policy"
      intro="This policy explains what personal data Rovaanta collects, why we collect it, and the choices you have. We follow the UK GDPR and the EU GDPR."
      effective={effective}
      version={version}
      accent="#0000FF"
      accentTint="#ececff"
      contactEmail={COMPANY.privacy}
      section={section}
      onNavigate={onNavigate}
      sections={[
        {
          id: 'who-we-are',
          title: 'Who we are',
          body: (
            <p>
              <strong>{COMPANY.legal}</strong> runs rovaanta.net and the Rovaanta app. For data on our website and sales contacts, we are the data controller. For documents our customers upload, we act as a data processor on their behalf.
            </p>
          ),
        },
        {
          id: 'data-we-collect',
          title: 'Data we collect',
          body: (
            <ul>
              <li><strong>Contact details</strong> you give us in forms: name, work email, company and message.</li>
              <li><strong>Account data</strong>: name, email, role and login history.</li>
              <li><strong>Workspace content</strong>: documents, metadata and extracted fields uploaded by customers.</li>
              <li><strong>Usage data</strong>: pages visited and features used, only with your consent.</li>
              <li><strong>Billing data</strong>: handled by our payment provider. We never store full card numbers.</li>
            </ul>
          ),
        },
        {
          id: 'why',
          title: 'Why we use it',
          body: (
            <ul>
              <li>To provide and support the service (contract).</li>
              <li>To reply to demo and support requests (legitimate interest).</li>
              <li>To keep the service secure and prevent abuse (legitimate interest).</li>
              <li>To send product updates you signed up for (consent, you can opt out any time).</li>
              <li>To meet tax and legal duties (legal obligation).</li>
            </ul>
          ),
        },
        {
          id: 'sharing',
          title: 'Who we share it with',
          body: (
            <p>
              We share data only with service providers who help us run Rovaanta, such as cloud hosting, email delivery and payments. Each one signs a data processing agreement. We never sell personal data.
            </p>
          ),
        },
        {
          id: 'storage',
          title: 'Where it is stored and how long',
          body: (
            <>
              <p>Customers choose UK, EU or US hosting. Data moved outside the UK or EU is protected by standard contractual clauses.</p>
              <p>We keep account data while your account is active, and for 30 days after it closes. Sales contact data is kept for up to 24 months after our last contact.</p>
            </>
          ),
        },
        {
          id: 'security',
          title: 'How we protect it',
          body: (
            <ul>
              <li>Encryption in transit (TLS 1.3) and at rest (AES-256)</li>
              <li>Role based access and full activity history</li>
              <li>Regular backups and security testing</li>
              <li>Staff access only when needed, and always logged</li>
            </ul>
          ),
        },
        {
          id: 'cookies',
          title: 'Cookies',
          body: (
            <>
              <p>Essential cookies keep the site working and remember your consent choice. Analytics and marketing cookies are only set if you accept them in the cookie banner.</p>
              <p>
                You can change your choice at any time.{' '}
                <button onClick={() => window.dispatchEvent(new Event('rv-open-cookies'))} className="font-semibold text-rv-blue underline">
                  Open cookie settings
                </button>
              </p>
            </>
          ),
        },
        {
          id: 'rights',
          title: 'Your rights',
          body: (
            <>
              <p>You can ask to access, correct, delete, restrict or move your personal data, and you can object to processing. Email {COMPANY.privacy} and we will reply within 30 days.</p>
              <p>If you are unhappy with our answer, you can complain to the UK Information Commissioner's Office (ico.org.uk) or your local data protection authority.</p>
            </>
          ),
        },
        {
          id: 'changes',
          title: 'Changes to this policy',
          body: <p>If we make important changes, we will tell account holders by email at least 30 days before they apply.</p>,
        },
      ]}
    />
  )
}

export const args = {
  effective: '1 March 2026',
  version: '3.0',
}

export const argTypes = {
  effective: { control: 'text' },
  version: { control: 'text' },
}
