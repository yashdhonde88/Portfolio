const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

/**
 * Sends a contact-form notification email to EMAIL_TO via Resend REST API.
 */
export const sendContactEmail = async ({ name, email, subject, message }) => {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  const toEmail = process.env.EMAIL_TO?.trim()
  const fromEmail = process.env.EMAIL_FROM?.trim() || 'Portfolio Contact <onboarding@resend.dev>'

  if (!apiKey || !toEmail) {
    return { sent: false, reason: 'RESEND_API_KEY or EMAIL_TO not configured' }
  }

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeSubject = escapeHtml(subject)
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br />')

  const html = `
    <div style="background:#030014;color:#e5e7eb;font-family:Arial,sans-serif;padding:28px;border-radius:14px;border:1px solid #2A0E61;max-width:600px;margin:auto;">
      <h2 style="margin:0 0 8px;color:#ffffff;font-size:20px;">New Portfolio Message</h2>
      <p style="margin:0 0 20px;color:#b49bff;font-size:13px;">Someone contacted you via your Space MERN Portfolio.</p>
      <div style="background:#09031D;border:1px solid #2A0E61;border-radius:10px;padding:16px;margin-bottom:18px;">
        <p style="margin:0 0 8px;font-size:14px;"><strong style="color:#22d3ee;">Name:</strong> ${safeName}</p>
        <p style="margin:0 0 8px;font-size:14px;"><strong style="color:#22d3ee;">Email:</strong> <a href="mailto:${safeEmail}" style="color:#b49bff;">${safeEmail}</a></p>
        <p style="margin:0;font-size:14px;"><strong style="color:#22d3ee;">Subject:</strong> ${safeSubject}</p>
      </div>
      <div style="background:#09031D;border:1px solid #2A0E61;border-radius:10px;padding:16px;">
        <p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#9ca3af;">Message</p>
        <p style="margin:0;font-size:14px;line-height:1.6;color:#ffffff;">${safeMessage}</p>
      </div>
    </div>
  `

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        html,
        text: `New message from ${name} (${email})\nSubject: ${subject}\n\n${message}`,
      }),
    })

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      const reason = data?.message || `Resend API error (${response.status})`
      console.warn(`Resend email warning: ${reason}`)
      return { sent: false, reason }
    }

    console.log(`Resend notification email sent (id: ${data.id || 'ok'})`)
    return { sent: true, id: data.id }
  } catch (error) {
    console.warn(`Resend email warning: ${error.message}`)
    return { sent: false, reason: error.message }
  } finally {
    clearTimeout(timer)
  }
}
