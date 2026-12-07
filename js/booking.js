document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("booking-form");
  if (!form) return;
  const steps = [...form.querySelectorAll(".form-step")];
  const alertBox = document.getElementById("form-alert");
  let current = 0;
  const params = new URLSearchParams(location.search);
  const requestedService = params.get("service");
  const serviceSelect = form.elements.service;
  if (requestedService && [...serviceSelect.options].some(o => o.value === requestedService)) serviceSelect.value = requestedService;

  function showStep(index) {
    current = index;
    steps.forEach((step, i) => step.classList.toggle("active", i === index));
    alertBox.textContent = "";
    alertBox.className = "form-alert";
    form.scrollIntoView({behavior:"smooth",block:"start"});
  }
  function validCurrentStep() {
    const fields = [...steps[current].querySelectorAll("input,select,textarea")].filter(el => el.type !== "checkbox");
    for (const field of fields) {
      if (!field.checkValidity()) {
        field.reportValidity();
        return false;
      }
    }
    return true;
  }
  form.querySelectorAll(".next-step").forEach(btn => btn.addEventListener("click", () => {
    if (validCurrentStep()) showStep(Math.min(current + 1, steps.length - 1));
  }));
  form.querySelectorAll(".prev-step").forEach(btn => btn.addEventListener("click", () => showStep(Math.max(current - 1, 0))));

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const phone = form.elements.phone.value.trim().replace(/[()\s-]/g, "");
    if (!/^(?:\+?9665\d{8}|05\d{8})$/.test(phone)) {
      alertBox.textContent = document.documentElement.lang === "en" ? "Enter a valid Saudi mobile number (05XXXXXXXX or +9665XXXXXXXX)." : "من فضلك أدخل رقم جوال سعودي صحيح (05XXXXXXXX أو +9665XXXXXXXX).";
      return;
    }
    const payload = Object.fromEntries(new FormData(form).entries());
    payload.phone = phone;
    try {
      const result = await SIDRCLEAN_API.createBooking(payload);
      alertBox.className = "form-alert success";
      alertBox.textContent = result.demo
        ? (document.documentElement.lang === "en" ? `Demo request prepared (${result.reference}). It has NOT been sent or saved. Connect the backend before launch.` : `تم تجهيز طلب تجريبي بالرقم ${result.reference}. لم يتم إرساله أو حفظه. يجب ربط الخادم قبل الإطلاق.`)
        : (document.documentElement.lang === "en" ? `Your request was submitted. Reference: ${result.reference || "received"}` : `تم إرسال طلبك. رقم الطلب: ${result.reference || "تم الاستلام"}`);
      if (!result.demo) form.reset();
    } catch (error) {
      alertBox.textContent = document.documentElement.lang === "en" ? "Something went wrong. Please try again later." : "حدث خطأ أثناء إرسال الطلب. حاول مرة أخرى لاحقًا.";
    }
  });
});