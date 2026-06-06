console.log("LANG.JS LOADED");

// Load saved language or default to English
let lang = localStorage.getItem("lang") || "en";

// Save selected language
function setLang(selectedLang) {
  console.log("LANG SET TO:", selectedLang);
  localStorage.setItem("lang", selectedLang);
  lang = selectedLang;
}
