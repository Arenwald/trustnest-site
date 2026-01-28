export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  try {
    const {
      name,
      email,
      company,
      country,
      product,
      quantity,
      message,
    } = req.body || {};

    // Basic validation
    if (!name || !email || !message) {
      return res.status(400).json({
        ok: false,
        error: "Please provide name, email, and message.",
      });
    }

    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    if (!RESEND_API_KEY) {
      return res.status(500).json({ ok: false, error: "Missing RESEND_API_KEY" });
    }

    const subject = `TrustNest Quote Request — ${name}${company ? ` (${company})` : ""}`;

    const textBody =
`New quote request from TrustNest website

Name: ${name}
Email: ${email}
Company: ${company || "-"}
Country/Region: ${country || "-"}
Product interest: ${product || "-"}
Quantity: ${quantity || "-"}
Message:
${message}
`;

    // Send email via Resend
    const resendResp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // IMPORTANT: Resend requires a verified "from" domain/email
        from: "TrustNest Website <no-reply@yourdomain.com>",
        to: ["trustnest2022@outlook.com", "sq.mm@163.com"],
        reply_to: email,
        subject,
        text: textBody,
      }),
    });

    if (!resendResp.ok) {
      const errText = await resendResp.text();
      return res.status(502).json({ ok: false, error: "Email provider error", detail: errText });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ ok: false, error: "Server error" });
  }
}
