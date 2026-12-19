export async function sendContact(values, { signal } = {}) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    console.error('VITE_WEB3FORMS_ACCESS_KEY is not set. Contact form cannot send.');
    return { ok: false };
  }

  const body = {
    access_key: accessKey,
    subject: `Portfolio message: ${String(values.need).replace(/[\r\n]+/g, ' - ')} - ${String(values.name)}`,
    from_name: 'Portfolio Contact',
    name: String(values.name),
    email: String(values.email),
    replyto: String(values.email),
    need: String(values.need),
    message: String(values.message),
    botcheck: values.botcheck === 'on',
  };

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(body),
      signal,
    });

    const json = await response.json();

    if (!response.ok) {
      throw new Error(json.message || 'API request failed');
    }

    return { ok: json.success === true };
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error;
    }
    console.error('Contact send error:', error);
    throw error;
  }
}