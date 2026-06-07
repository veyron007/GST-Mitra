const languageNames = {
  en: 'English',
  hi: 'Hindi',
  gar: 'Garhwali',
  kum: 'Kumaoni'
};

const localizedFallbacks = {
  en: 'I can help with GST registration, invoices, input tax credit, return filing, due-date reminders, and training modules.',
  hi: 'मैं GST पंजीकरण, इनवॉइस, इनपुट टैक्स क्रेडिट, रिटर्न फाइलिंग, नियत तारीख रिमाइंडर और प्रशिक्षण मॉड्यूल में मदद कर सकता हूँ।',
  gar: 'मैं GST पंजीकरण, इनवॉइस, ITC, रिटर्न फाइलिंग अर ट्रेनिंग मॉड्यूल मा मदद कर सकदूं।',
  kum: 'मैं GST पंजीकरण, इनवॉइस, ITC, रिटर्न फाइलिंग और ट्रेनिंग मॉड्यूल में मदद कर सकूं।'
};

async function translateToEnglish(message, language) {
  if (language === 'en') return message;

  // Google Translate API stub:
  // const [translation] = await translateClient.translate(message, 'en');
  // return translation;
  return `[${languageNames[language] || language} translated stub] ${message}`;
}

async function translateFromEnglish(message, language) {
  if (language === 'en') return message;

  // Google Translate API stub:
  // const [translation] = await translateClient.translate(message, language);
  // return translation;
  return localizedFallbacks[language] || message;
}

function localKnowledgeBaseReply(normalizedMessage) {
  if (/registration|register|gstin/i.test(normalizedMessage)) {
    return 'GST registration usually depends on turnover, supply type, e-commerce activity, and state-specific rules. Keep PAN, address proof, bank details, and business documents ready.';
  }

  if (/invoice|bill|hsn|sac/i.test(normalizedMessage)) {
    return 'A compliant GST invoice should include GSTIN, invoice number and date, recipient details, HSN/SAC where applicable, taxable value, tax rate, and CGST/SGST/IGST breakup.';
  }

  if (/return|gstr|file|due|late/i.test(normalizedMessage)) {
    return 'Before filing, reconcile sales, purchase invoices, e-way bills, and input tax credit. Late filing can attract fees and interest, so verify due dates on the official GST portal.';
  }

  if (/itc|credit|input/i.test(normalizedMessage)) {
    return 'Input tax credit should be matched with eligible purchase invoices and reflected in supplier filings. Keep supporting invoices and reconcile mismatches early.';
  }

  return null;
}

export async function askChatbot({ message, language = 'en' }) {
  const normalizedMessage = await translateToEnglish(message, language);
  let response = localKnowledgeBaseReply(normalizedMessage);

  if (!response) {
    response = 'I found a related GST learning path for you. Start with the basics module, then review return filing and invoice reconciliation. For legal decisions, verify with the official GST portal or a qualified tax professional.';
  }

  // External chat API integration stub:
  // const apiResponse = await fetch(process.env.CHAT_API_URL, {
  //   method: 'POST',
  //   headers: { Authorization: `Bearer ${process.env.CHAT_API_KEY}`, 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ message: normalizedMessage, locale: language })
  // });
  // response = (await apiResponse.json()).answer;

  return {
    reply: await translateFromEnglish(response, language),
    sourceLanguage: language,
    confidence: response ? 0.86 : 0.72,
    suggestedActions: ['View GST Basics module', 'Check FAQ', 'Set filing reminder']
  };
}
