export default function WhatsApp() {
  return (
    <a
      href="https://wa.me/2348162930106?text=Hello%20Solidwall%20Construction%2C%20I%27d%20like%20to%20enquire%20about%20your%20services."
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform whatsapp-pulse"
      aria-label="Contact us on WhatsApp"
    >
      <i className="fab fa-whatsapp text-3xl"></i>
    </a>
  );
}
