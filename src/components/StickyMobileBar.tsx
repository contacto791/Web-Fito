export function StickyMobileBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 p-3 space-y-2 bg-gradient-to-t from-white via-white to-transparent">
      <a
        href="tel:+56983619405"
        className="block bg-accent hover:bg-accent-hover text-accent-foreground text-center font-bold py-3 rounded-full shadow-lg"
      >
        ☎ +56 9 8361 9405
      </a>
      <a
        href="https://wa.me/56983619405"
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-primary hover:bg-primary-dark text-white text-center font-bold py-3 rounded-full shadow-lg"
      >
        💬 WhatsApp
      </a>
    </div>
  );
}
