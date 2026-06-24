export default function Footer() {
  return (
    <footer className="bg-cobalt text-cream mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-8 text-sm">
        <p className="font-heading text-base mb-1">Small businesses. Mighty bites.</p>
        <p>&copy; {new Date().getFullYear()} The Big Bite. Brighton, UK.</p>
      </div>
    </footer>
  );
}
