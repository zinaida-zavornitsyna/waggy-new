import { useState, useEffect } from "react";
import "./CookieBanner.scss";

function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="cookie-banner">
      <p className="cookie-banner__text">
        Мы используем файлы cookie для улучшения работы сайта. Оставаясь на
        сайте, вы соглашаетесь на обработку персональных данных.
      </p>
      <button className="cookie-banner__btn" onClick={handleAccept}>
        Принять
      </button>
    </div>
  );
}

export default CookieBanner;