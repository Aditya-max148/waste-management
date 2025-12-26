import { useEffect, useRef } from "react";

declare global {
  interface Window {
    google: any;
    googleTranslateInit: () => void;
  }
}

const GoogleTranslate = () => {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    window.googleTranslateInit = () => {
      if (!document.getElementById("google_translate_element")) return;

      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          autoDisplay: false,
        },
        "google_translate_element"
      );
    };

    const script = document.createElement("script");
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateInit";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const setLanguage = (lang: string) => {
    const tryChange = () => {
      const select = document.querySelector(
        ".goog-te-combo"
      ) as HTMLSelectElement | null;

      if (!select) {
        setTimeout(tryChange, 300);
        return;
      }

      select.value = lang;

      // 🔥 These 3 lines are CRITICAL
      select.dispatchEvent(new Event("change"));
      select.dispatchEvent(new Event("blur"));
    };

    tryChange();
  };

  return (
    <>
      {/* Google hidden container */}
      <div
        id="google_translate_element"
        style={{ display: "none" }}
      />

      {/* Custom Language UI */}
      <select
        defaultValue=""
        onChange={(e) => setLanguage(e.target.value)}
        className="
          bg-transparent
          border border-green-300
          rounded-lg
          px-3 py-1.5
          text-sm
          text-gray-700
          hover:border-green-500
          focus:outline-none
          focus:ring-2 focus:ring-green-500
          cursor-pointer
        "
      >
        <option value="" disabled>
          🌍 Language
        </option>
        <option value="en">English</option>
        <option value="hi">हिंदी</option>
        <option value="mr">मराठी</option>
      </select>
    </>
  );
};

export default GoogleTranslate;
