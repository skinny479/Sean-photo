const PACKAGES = ["Mini Session", "Full Session", "Event Coverage", "Wedding", "Not sure yet"];
const LIMITS = { name: 80, email: 120, date: 10, details: 1000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function page(message, status) {
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>SeanSnaps Studio</title></head>
<body style="font-family:system-ui,sans-serif;max-width:560px;margin:4rem auto;padding:0 1rem">
<p>${message}</p><p><a href="/">Back to the site</a></p></body></html>`;
  return new Response(html, { status, headers: { "content-type": "text/html; charset=utf-8" } });
}

export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
    }

    let form;
    try {
      form = await request.formData();
    } catch {
      return page("Sorry, the form could not be read. Please try again.", 400);
    }

    // Honeypot: the hidden "website" field should stay empty. Pretend success for bots.
    if (form.get("website")) {
      return page("Thanks! Your request was sent.", 200);
    }

    const f = {};
    for (const key of ["name", "email", "package", "date", "details"]) {
      // Strip CR/LF so values cannot inject mail headers.
      f[key] = String(form.get(key) ?? "").replace(/[\r\n]+/g, " ").trim();
    }

    if (!f.name || f.name.length > LIMITS.name) return page("Please enter your name.", 400);
    if (!EMAIL_RE.test(f.email) || f.email.length > LIMITS.email) return page("Please enter a valid email address.", 400);
    if (!PACKAGES.includes(f.package)) return page("Please choose a package.", 400);
    if (f.date && !/^\d{4}-\d{2}-\d{2}$/.test(f.date)) return page("Please enter a valid date.", 400);
    if (f.date.length > LIMITS.date) return page("Please enter a valid date.", 400);
    if (f.details.length > LIMITS.details) return page("Details must be 1000 characters or fewer.", 400);

    const body = [
      `Name: ${f.name}`,
      `Email: ${f.email}`,
      `Package: ${f.package}`,
      `Preferred date: ${f.date || "not given"}`,
      "",
      "Details:",
      form.get("details") ? String(form.get("details")).slice(0, LIMITS.details) : "(none)",
    ].join("\n");

    try {
      await env.EMAIL.send({
        to: env.TO_ADDRESS,
        from: { email: env.FROM_ADDRESS, name: "SeanSnaps Booking" },
        replyTo: f.email,
        subject: `Booking request: ${f.package} from ${f.name}`,
        text: body,
      });
    } catch (err) {
      console.error("Booking email failed:", err?.code, err?.message);
      return page("Sorry, your request could not be sent. Please email seandr2004@icloud.com directly.", 502);
    }

    return page("Thanks! Your request was sent. Sean will reply within 48 hours.", 200);
  },
};
