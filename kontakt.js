const field1 = document.getElementById("anredeAuswahl");
const field2 = document.getElementById("vorname");
const field3 = document.getElementById("nachname");
const field4 = document.getElementById("email");
const field5 = document.getElementById("themaAuswahl");
const field6 = document.getElementById("areaAnfrage");
const inputBS = document.getElementById("datenBestaetigung");
const btn = document.getElementById("kontaktbutton");

btn.addEventListener("click", function () {
  const fields = [field1, field2, field3, field4, field5, field6];

  // Prüfe, ob alle Felder ausgefüllt sind
  const allFilled = fields.every(field => {
    const value = field.value.trim();
    return value !== "";
  });

  // Prüfe, ob Checkbox angeklickt wurde
  const checkboxChecked = inputBS.checked;

  const messages = {
    de: {
      error: "Bitte alle Felder ausfüllen",
      success: "Ihre Anfrage wurde versendet",
    },
    en: {
      error: "Please fill out all fields",
      success: "Your request has been sent",
    },
  };

  if (allFilled && checkboxChecked) {
    alert(`${messages.de.success}\n\n${messages.en.success}`);
  } else {
    alert(`${messages.de.error}\n\n${messages.en.error}`);
  }
});   