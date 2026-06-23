const field1 = document.getElementById("anredeAuswahl");
const field2 = document.getElementById("vorname");
const field3 = document.getElementById("nachname");
const field4 = document.getElementById("emailAboAE");
const field5 = document.getElementById("emailAboBE");
const btn = document.getElementById("abobutton");

btn.addEventListener("click", function () {
  const fields = [field1, field2, field3, field4, field5];

  // Prüfe, ob alle Felder ausgefüllt sind
  const allFilled = fields.every(field => {
    const value = field.value.trim();
    return value !== "";
  });

  // Prüfe, ob die E-Mail-Adressen identisch sind
  const emailsMatch = field4.value.trim() === field5.value.trim();

  const messages = {
    de: {
      error: "Bitte alle Felder ausfüllen",
      emailerror: "E-Mail-Adressen stimmen nicht überein",
      success: "Newsletter abonniert",
    },
    en: {
      error: "Please fill out all fields",
      emailerror: "Email addresses do not match",
      success: "Subscribed to the newsletter",
    },
  };

  if (!allFilled) {
    alert(`${messages.de.error}\n\n${messages.en.error}`);
  } else if (!emailsMatch) {
    alert(`${messages.de.emailerror}\n\n${messages.en.emailerror}`);
  } else {
    alert(`${messages.de.success}\n\n${messages.en.success}`);
  }
});   