// Geri Bildirim Formu

const localStorageKey = "feedback-form-state";
const form = document.querySelector(".feedback-form");
const emailInput = form.elements.email;
const messageInput = form.elements.message;

// Sayfa yüklendiğinde localStorage'dan veri almak için
populateFormFromStorage();

// Input olaylarını dinlemek için (delegasyon)
form.addEventListener("input", onFormInput);

// Submit olayını dinlemek için
form.addEventListener("submit", onFormSubmit);

// Form Girişi fonksiyonu
function onFormInput() {
  const formData = {
    email: emailInput.value.trim(),
    message: messageInput.value.trim(),
  };

  // Boş değerleri kaydetme
  if (formData.email === "") delete formData.email;
  if (formData.message === "") delete formData.message;

  localStorage.setItem(localStorageKey, JSON.stringify(formData));
}

// Form Gönderildiğinde
function onFormSubmit(event) {
  event.preventDefault();

  // Formun tamamı doldurulmuş mu?
  if (!emailInput.value.trim() || !messageInput.value.trim()) {
    alert("Please fill in all fields!");
    return;
  }

  // Konsolda yazdırmak için
  console.log({
    email: emailInput.value.trim(),
    message: messageInput.value.trim(),
  });

  // LocalStorage ve formu temizlemek için
  localStorage.removeItem(localStorageKey);
  form.reset();
}

// Depolamadan formu doldurmak için
function populateFormFromStorage() {
  const savedData = localStorage.getItem(localStorageKey);
  if (savedData) {
    const { email = "", message = "" } = JSON.parse(savedData);
    emailInput.value = email;
    messageInput.value = message;
  }
}
