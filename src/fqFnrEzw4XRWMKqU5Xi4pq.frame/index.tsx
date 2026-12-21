import React from 'react'

import { LegalLayout } from '../shared/rovaanta/LegalLayout'
import { COMPANY, type Navigate } from '../shared/rovaanta/site'

type Props = Partial<typeof args> & { section?: string; onNavigate?: Navigate }

export default function Terms(props: Props) {
  const { effective, version, section, onNavigate } = { ...args, ...props }
  return (
    <LegalLayout
      page="terms"
      title="Terms & Conditions"
      intro="These terms explain the rules for using Rovaanta. We kept them as short and clear as we could. Please read them before you start a trial or subscription."
      effective={effective}
      version={version}
      accent="#FF0038"
      accentTint="#ffe9ee"
      contactEmail="legal@rovaanta.net"
      section={section}
      onNavigate={onNavigate}
      sections={[
        {
          id: 'agreement',
          title: 'About this agreement',
          body: (
            <>
              <p>
                These terms are an agreement between you (or the company you represent) and <strong>{COMPANY.legal}</strong>, {COMPANY.reg.toLowerCase()}, with its office at {COMPANY.hq.lines.slice(1).join(', ')}.
              </p>
              <p>By creating an account, starting a trial or using the service, you accept these terms. If you do not agree, please do not use Rovaanta.</p>
            </>
          ),
        },
        {
          id: 'service',
          title: 'The service',
          body: (
            <>
              <p>Rovaanta is a web application for managing business documents. It includes:</p>
              <ul>
                <li>A document registry, document categories and processing records</li>
                <li>Extracted information fields and verification workflows</li>
                <li>Workflow tracking, analytics, search and activity history</li>
              </ul>
              <p>Features marked as roadmap or proposed, such as automatic document reading, are not part of the service until we announce them as available.</p>
            </>
          ),
        },
        {
          id: 'accounts',
          title: 'Accounts and roles',
          body: (
            <>
              <p>You must give accurate details when you sign up and keep your password safe. You are responsible for everything that happens under your account.</p>
              <p>Workspace administrators decide who gets access and which role each user has: Administrator, Processing Officer, Document Controller or Reviewer.</p>
            </>
          ),
        },
        {
          id: 'trial',
          title: 'Free trial',
          body: (
            <>
              <p>Team and Department plans include a 14 day free trial. No credit card is needed to start.</p>
              <p>When the trial ends, your workspace pauses until you pick a plan. We keep your data for 30 days, then delete it unless you subscribe.</p>
            </>
          ),
        },
        {
          id: 'payment',
          title: 'Plans, billing and payment',
          body: (
            <>
              <ul>
                <li>Plans are billed monthly or yearly, in advance, in US dollars unless agreed otherwise.</li>
                <li>We accept Visa, Mastercard, American Express, PayPal, bank transfer, and invoice for annual plans.</li>
                <li>If you go over your monthly document limit, we will ask you to move up a plan. We never charge overage without telling you first.</li>
                <li>Prices may change with 30 days notice. Changes apply from your next billing period.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'your-data',
          title: 'Your content',
          body: (
            <>
              <p>You own the documents and data you upload. You give us permission to store and process them only to provide the service to you.</p>
              <p>You confirm you have the right to upload each document, and that it does not break any law or anyone else's rights.</p>
            </>
          ),
        },
        {
          id: 'acceptable-use',
          title: 'Acceptable use',
          body: (
            <ul>
              <li>Do not try to break, overload or get around the security of the service.</li>
              <li>Do not upload malware or content you are not allowed to share.</li>
              <li>Do not resell or copy the service without our written consent.</li>
            </ul>
          ),
        },
        {
          id: 'availability',
          title: 'Availability and support',
          body: (
            <p>
              We aim for 99.9% monthly uptime. Planned maintenance is announced at least 48 hours ahead. Support is available Monday to Friday, 8:00 to 18:00 GMT, at {COMPANY.support}. Enterprise plans include a written service level agreement.
            </p>
          ),
        },
        {
          id: 'liability',
          title: 'Liability',
          body: (
            <p>
              We provide the service with reasonable care and skill. To the extent the law allows, our total liability in any 12 month period is limited to the fees you paid us in that period. We are not liable for indirect losses such as lost profit. Nothing here limits liability that cannot be limited by law.
            </p>
          ),
        },
        {
          id: 'ending',
          title: 'Ending the agreement',
          body: (
            <p>
              You can cancel at any time from your account settings. Annual plans run until the end of the paid year. We may suspend accounts that break these terms. After cancellation you can export your data for 30 days.
            </p>
          ),
        },
        {
          id: 'law',
          title: 'Governing law',
          body: <p>These terms are governed by the laws of England and Wales. The courts of England and Wales have exclusive jurisdiction.</p>,
        },
      ]}
    />
  )
}

export const args = {
  effective: '1 March 2026',
  version: '2.1',
}

export const argTypes = {
  effective: { control: 'text' },
  version: { control: 'text' },
}
