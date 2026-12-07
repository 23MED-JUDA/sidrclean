/*
 * SIDRCLEAN API adapter.
 * Current version is frontend-only. Do not treat browser storage as a real booking database.
 * When PHP backend is ready, set API_BASE and implement the matching endpoints.
 */
const SIDRCLEAN_API = {
  API_BASE: "", // Example later: "/api"
  async createBooking(payload) {
    if (!this.API_BASE) {
      // Demo-only behavior: return a preview response without persisting personal data.
      return { demo: true, reference: "DEMO-" + Date.now().toString().slice(-7), message: "Backend is not connected." };
    }
    const response = await fetch(`${this.API_BASE}/bookings`, {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error("Unable to submit booking.");
    return response.json();
  }
};