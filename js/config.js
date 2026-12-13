/*
 * SIDRCLEAN — site configuration.
 *
 * ======================= THE ONLY LINE TO CHANGE =======================
 * WhatsApp number that receives booking requests and contact messages.
 * International format, digits only: country code + number, no "+", no spaces.
 *   Saudi mobile example: 9665XXXXXXXX
 *
 * The value below is the SIDRCLEAN business WhatsApp number. Every WhatsApp
 * link on every page reads this constant, so this is the only place the number
 * is written: change it here and the whole site follows.
 * ======================================================================
 */
const WHATSAPP_NUMBER = "966595862052";

window.SIDRCLEAN_WHATSAPP_NUMBER = WHATSAPP_NUMBER;
