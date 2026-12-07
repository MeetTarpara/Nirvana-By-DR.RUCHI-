// ============================================================================
// Legal page content. These are TEMPLATES. Have them reviewed by a qualified
// professional before launch. Clinic details are pulled from siteConfig.js.
// Edit text here. Each page: { title, description, intro, sections[] }
// section: { heading, paragraphs?: string[], list?: string[] }
// ============================================================================
import { siteConfig, fullAddress } from './siteConfig';

const contactLine = `${siteConfig.name}, ${fullAddress()}. Phone: ${siteConfig.phone}. Email: ${siteConfig.email}.`;

export const legalPages = {
  'privacy-policy': {
    title: 'Privacy Policy',
    description: `How ${siteConfig.name} collects, uses and protects your personal information.`,
    intro: `${siteConfig.name} ("we", "us") respects your privacy. This policy explains what personal information we collect through this website, why we collect it and how we protect it. It is written in line with the principles of the Digital Personal Data Protection Act, 2023 (India).`,
    sections: [
      { heading: 'Information we collect', paragraphs: ['When you use the forms on this website we collect only what you choose to submit:'], list: ['Your name, phone number and email address', 'Appointment details such as consultation type, preferred date and time', 'The health concern or message you describe, and optionally your age', 'Feedback you choose to share about your experience'] },
      { heading: 'Why we collect it', list: ['To schedule, confirm and manage consultations', 'To respond to your queries and messages', 'To send appointment-related communication, such as confirmations and reminders', 'To improve our services and website'] },
      { heading: 'Consent', paragraphs: ['By submitting a form and ticking the consent box you agree to this Privacy Policy. You may withdraw your consent at any time by contacting us, after which we will stop using your information for the purposes above, subject to any legal requirements.'] },
      { heading: 'How your information is stored and shared', paragraphs: ['We do not sell or rent your personal information. Form submissions are delivered to the clinic by email through a third-party email service provider acting on our behalf. We may share information only when needed to provide the service you requested, or when required by law.', 'We take reasonable steps to keep your information secure, but no method of transmission over the internet is completely secure.'] },
      { heading: 'Patient confidentiality', paragraphs: ['Health information you share with us is treated as confidential and is used only for your care and the purposes described here. Please avoid sending sensitive medical documents through the website forms; share them at your consultation instead.'] },
      { heading: 'Cookies and analytics', paragraphs: ['This website does not use advertising cookies. If we add analytics tools in the future, they will be used only to understand how the site is used, and this policy will be updated.'] },
      { heading: 'Data retention', paragraphs: ['We keep enquiry and appointment information only for as long as it is needed for the purposes described or as required by law, after which it is deleted or anonymised.'] },
      { heading: 'Your rights', paragraphs: ['You may ask us to:'], list: ['Tell you what personal information we hold about you', 'Correct inaccurate or incomplete information', 'Delete your information, where we are not required to keep it', 'Withdraw your consent'] },
      { heading: 'Children', paragraphs: ['Where a patient is a minor, forms should be completed by a parent or legal guardian.'] },
      { heading: 'Changes to this policy', paragraphs: ['We may update this policy from time to time. The date at the top of the page shows when it was last updated.'] },
      { heading: 'Contact for privacy requests', paragraphs: [`To make a privacy request or ask a question, contact: ${contactLine}`] },
    ],
  },

  'terms-and-conditions': {
    title: 'Terms & Conditions',
    description: `Terms for using the ${siteConfig.name} website and booking consultations.`,
    intro: `Welcome to the website of ${siteConfig.name}. By using this website you agree to the following terms. Please read them carefully.`,
    sections: [
      { heading: 'Use of this website', paragraphs: ['This website provides general information about the clinic and lets you request appointments or contact us. You agree to use it lawfully and not to misuse, disrupt or attempt to gain unauthorised access to it.'] },
      { heading: 'Appointments', paragraphs: ['An appointment request made through the website is only a request. An appointment is confirmed only when the clinic confirms it by phone, WhatsApp or email. We may need to reschedule appointments due to unavoidable circumstances and will inform you as early as possible.'] },
      { heading: 'Not an emergency service', paragraphs: ['This website and the clinic\'s booking process are not intended for medical emergencies. In an emergency, call your local emergency services or go to the nearest hospital immediately.'] },
      { heading: 'Accuracy of information', paragraphs: ['You agree to provide accurate and complete information in the forms and during consultations. Incorrect information may affect the quality of care you receive.'] },
      { heading: 'Intellectual property', paragraphs: ['All text, images, logos and design on this website belong to the clinic or are used with permission. You may not copy, reproduce or distribute them without written permission.'] },
      { heading: 'Limitation of liability', paragraphs: ['Website content is provided for general information. To the extent permitted by law, the clinic is not liable for any loss arising from your reliance on website content, or from interruptions or errors in the website or in email delivery.'] },
      { heading: 'Third-party links', paragraphs: ['The site may link to third-party services such as Google Maps or WhatsApp. We are not responsible for their content or privacy practices.'] },
      { heading: 'Governing law', paragraphs: ['These terms are governed by the laws of India. Courts at Rajkot, Gujarat shall have jurisdiction over any dispute.'] },
      { heading: 'Changes to these terms', paragraphs: ['We may update these terms from time to time. Continued use of the website means you accept the updated terms.'] },
      { heading: 'Contact', paragraphs: [contactLine] },
    ],
  },

  'refund-policy': {
    title: 'Cancellation & Refund Policy',
    description: `Rescheduling, cancellation and consultation fee refund rules at ${siteConfig.name}.`,
    intro: 'This policy applies to consultation appointments only.',
    sections: [
      { heading: 'Rescheduling', paragraphs: ['You may reschedule an appointment free of charge by informing us at least 24 hours before the scheduled time [PLACEHOLDER: confirm window with the client]. Please contact us by phone, WhatsApp or email.'] },
      { heading: 'Cancellation', paragraphs: ['To cancel, please inform us at least 24 hours before your appointment time [PLACEHOLDER]. Late cancellations or missed appointments may not be eligible for a refund of any advance fee paid.'] },
      { heading: 'Refunds of consultation fees', list: ['If you cancel within the cancellation window, any advance consultation fee paid will be refunded [PLACEHOLDER: confirm rules]', 'If the clinic cancels or reschedules an appointment, you can choose a new time or receive a full refund of any advance fee paid', 'Refunds, where applicable, are made to the original mode of payment within 7 to 10 working days [PLACEHOLDER]', 'Fees for a consultation that has already taken place are not refundable'] },
      { heading: 'How to request a cancellation or refund', paragraphs: [`Contact us at ${siteConfig.phone} or ${siteConfig.email} with your name, appointment date and contact details.`] },
      { heading: 'Scope', paragraphs: ['This policy covers consultation fees only.'] },
    ],
  },

  'pricing-policy': {
    title: 'Pricing Policy',
    description: `How consultation fees are communicated at ${siteConfig.name}.`,
    intro: 'We believe in being clear about what you will pay for care.',
    sections: [
      { heading: 'Consultation fees', paragraphs: ['Consultation fees are communicated at the time of booking or at the clinic. [PLACEHOLDER: add fee amounts later]'] },
      { heading: 'Follow-up consultations', paragraphs: ['Follow-up fees may differ from the first consultation fee and will be shared with you in advance.'] },
      { heading: 'Online consultations', paragraphs: ['Online consultations may have a different fee, which will be confirmed when you book.'] },
      { heading: 'Taxes', paragraphs: ['Taxes, if applicable, will be included or shown separately as required by law.'] },
      { heading: 'Payment modes', paragraphs: ['Payments are accepted at the clinic through the following modes: [PLACEHOLDER: e.g. cash, UPI, cards]. Advance payment, if any, will be explained at the time of booking.'] },
      { heading: 'Changes in fees', paragraphs: ['Fees may change from time to time. The fee confirmed at the time of booking will apply to that appointment.'] },
      { heading: 'Questions', paragraphs: [`For questions about fees, contact ${siteConfig.phone} or ${siteConfig.email}.`] },
    ],
  },

  disclaimer: {
    title: 'Disclaimer',
    description: `Medical disclaimer for the ${siteConfig.name} website.`,
    intro: 'Please read this disclaimer before using the information on this website.',
    sections: [
      { heading: 'General information only', paragraphs: ['The content on this website, including blog posts, service descriptions and testimonials, is for general information and awareness only. It is not a substitute for professional medical advice, diagnosis or treatment.'] },
      { heading: 'No guarantee of outcomes', paragraphs: ['Individual results vary from person to person. Testimonials and blog content do not guarantee any particular outcome.'] },
      { heading: 'Emergencies', paragraphs: ['In a medical emergency, contact your local emergency services or go to the nearest hospital immediately. Do not rely on this website or on appointment requests for urgent care.'] },
      { heading: 'Existing medication', paragraphs: ['Do not stop or change any prescribed medicine without consulting your doctor.'] },
      { heading: 'Consult a professional', paragraphs: ['Always seek the advice of a qualified healthcare professional about any medical condition. Never disregard professional advice or delay seeking it because of something you read on this website.'] },
      { heading: 'External links', paragraphs: ['We are not responsible for the content of third-party websites linked from this site.'] },
      { heading: 'Contact', paragraphs: [contactLine] },
    ],
  },
};

export const legalLinks = [
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms-and-conditions', label: 'Terms & Conditions' },
  { to: '/refund-policy', label: 'Cancellation & Refund Policy' },
  { to: '/pricing-policy', label: 'Pricing Policy' },
  { to: '/disclaimer', label: 'Disclaimer' },
  { to: '/contact', label: 'Contact Us' },
];
