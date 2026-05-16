export default function ProofQuote() {
  return (
    <div className="w-full">
      <div className="mx-auto max-w-4xl rounded-3xl overflow-hidden relative">
        <div className="aspect-[16/7] bg-[url('https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=1400&auto=format&fit=crop')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <blockquote className="absolute inset-0 flex items-end p-6 md:p-10">
          <p className="text-white text-xl md:text-2xl font-medium leading-relaxed max-w-3xl">
            “Deux minutes ont changé mon processus de candidature. Mon CV est passé les filtres et j’ai décroché trois entretiens.”
            <span className="block text-white/70 text-sm mt-2">— Amélie, Marketing Digital, Bruxelles</span>
          </p>
        </blockquote>
      </div>
    </div>
  );
}


