/*
 * SIDRCLEAN booking transport.
 *
 * There is no server and no database. A booking request is delivered to the
 * business over WhatsApp click-to-chat: the page opens a WhatsApp conversation
 * with the whole request already written out, and the customer presses "send"
 * inside WhatsApp. Nothing reaches the business until the customer sends it,
 * and the booking is confirmed only when the business replies.
 *
 * The recipient number lives in js/config.js (WHATSAPP_NUMBER) — one line.
 */
const SIDRCLEAN_WHATSAPP = String(window.SIDRCLEAN_WHATSAPP_NUMBER || "").replace(/\D/g, "");

const SIDRCLEAN_API = {
  WHATSAPP_NUMBER: SIDRCLEAN_WHATSAPP,

  /* Readable date for the message: 2026-12-24 -> 24/12/2026 (no locale
     guessing, so it can never come out in a Hijri calendar). */
  formatDate(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || "").trim());
    return match ? `${match[3]}/${match[2]}/${match[1]}` : String(value || "").trim();
  },

  /* Builds the WhatsApp message from the booking form.
     Values are already human-readable labels (the visible option text). */
  buildMessage(fields) {
    const en = fields.lang === "en";
    const labels = en
      ? { head: "New booking request — SIDRCLEAN", service: "Service", city: "City", district: "District",
          property: "Property type", date: "Date", time: "Time", details: "Additional details",
          name: "Name", phone: "Mobile", address: "Address" }
      : { head: "طلب حجز جديد — SIDRCLEAN", service: "الخدمة", city: "المدينة", district: "الحي",
          property: "نوع العقار", date: "التاريخ", time: "الوقت", details: "تفاصيل إضافية",
          name: "الاسم", phone: "الجوال", address: "العنوان" };

    const rows = [
      [labels.service, fields.service],
      [labels.city, fields.city],
      [labels.district, fields.district],
      [labels.property, fields.property],
      [labels.date, this.formatDate(fields.date)],
      [labels.time, fields.time],
      [labels.details, fields.details],
      [labels.name, fields.name],
      [labels.phone, fields.phone],
      [labels.address, fields.address]
    ];

    const lines = [`*${labels.head}*`];
    rows.forEach(([label, value]) => {
      const text = String(value == null ? "" : value).replace(/\s+/g, " ").trim();
      if (text) lines.push(`${label}: ${text}`);
    });
    return lines.join("\n");
  },

  /* wa.me link for a prepared message. */
  toWhatsAppUrl(text) {
    return `https://wa.me/${this.WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  },

  /* Opens the WhatsApp conversation in a new tab. Returns false when the
     browser blocks the popup, so the page can offer a plain link instead. */
  openWhatsApp(url) {
    /* "noopener" makes window.open() always return null, which would report a
       successful open as blocked. Open normally, then drop the opener link. */
    let win = null;
    try {
      win = window.open(url, "_blank");
    } catch (error) {
      win = null;
    }
    if (!win) return false;
    try { win.opener = null; } catch (error) { /* cross-origin: nothing to clear */ }
    return true;
  },

  /* Generic message used by the header, footer and contact-page links. */
  contactMessage(lang) {
    return lang === "en"
      ? "Hello SIDRCLEAN, I would like to ask about your cleaning services."
      : "مرحبًا SIDRCLEAN، أرغب في الاستفسار عن خدمات التنظيف.";
  }
};

window.SIDRCLEAN_API = SIDRCLEAN_API;
