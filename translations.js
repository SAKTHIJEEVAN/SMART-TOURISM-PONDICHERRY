const translations = {
  en: {
    title: "Smart Tourism Companion",
    homeNav: "Home",
    mapNav: "Map",
    weatherNav: "Weather",
    translateNav: "Translate",
    loginNav: "Login",
    pageTitle: "Smart Tourism Companion",
    welcomeText: "Welcome to Pondicherry!",
    mapBtn: "Transport & Map",
    crowdBtn: "Crowd Alerts",
    eventsTitle: "Events & Activities"
  },
  ta: {
    title: "ஸ்மார்ட் சுற்றுலா துணை",
    homeNav: "முகப்பு",
    mapNav: "வரைபடம்",
    weatherNav: "வானிலை",
    translateNav: "அனுவாதம்",
    loginNav: "உள்நுழைவு",
    pageTitle: "ஸ்மார்ட் சுற்றுலா துணை",
    welcomeText: "[translate:புதுச்சேரிக்கு வரவேற்கிறோம்!]",
    mapBtn: "போக்குவரத்து & வரைபடம்",
    crowdBtn: "கூட்ட நெரிசல் எச்சரிக்கை",
    eventsTitle: "நிகழ்ச்சிகள் மற்றும் செயல்பாடுகள்"
  },
  fr: {
    title: "Compagnon Touristique Intelligent",
    homeNav: "Accueil",
    mapNav: "Carte",
    weatherNav: "Météo",
    translateNav: "Traduire",
    loginNav: "Connexion",
    pageTitle: "Compagnon Touristique Intelligent",
    welcomeText: "Bienvenue à Pondichéry!",
    mapBtn: "Transport et Carte",
    crowdBtn: "Alertes de Foule",
    eventsTitle: "Événements & Activités"
  }
};

function setLanguage(lang) {
  localStorage.setItem('lang', lang);

  const t = translations[lang] || translations.en;

  // Titles and navigation
  document.title = t.title;
  updateInnerText('title', t.title);
  updateInnerText('homeNav', t.homeNav);
  updateInnerText('mapNav', t.mapNav);
  updateInnerText('weatherNav', t.weatherNav);
  updateInnerText('translateNav', t.translateNav);
  updateInnerText('loginNav', t.loginNav);

  // Page content
  updateInnerText('pageTitle', t.pageTitle);
  updateInnerText('welcomeText', t.welcomeText);
  updateInnerText('mapBtn', t.mapBtn);
  updateInnerText('crowdBtn', t.crowdBtn);
  updateInnerText('eventsTitle', t.eventsTitle);
  
  // Sync dropdown
  const select = document.getElementById('languageSelect');
  if(select) select.value = lang;
}

function updateInnerText(id, text) {
  const el = document.getElementById(id);
  if(el) el.innerText = text;
}

document.addEventListener('DOMContentLoaded', () => {
  const lang = localStorage.getItem('lang') || 'en';
  setLanguage(lang);
});
n