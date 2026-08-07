import { faq } from "@/data/faq";

export default function FAQBubbles() {
    return (
        <section className="mx-auto max-w-2xl px-4 py-24">
            <p className="text-sm font-medium text-savia-cyan mb-3 tracking-wide uppercase">
                Preguntas frecuentes
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-12">
                Lo que más nos preguntan
            </h2>

            <div className="space-y-6">
                {faq.map((item) => (
                    <div key={item.pregunta}>
                        {/* Burbuja "pregunta": alineada a la derecha, como si
                el visitante la escribiera */}
                        <div className="flex justify-end">
                            <div className="bg-savia-violet text-white rounded-2xl rounded-br-sm px-5 py-4 max-w-[80%] text-base hover:scale-[1.02] transition-transform">
                                {item.pregunta}
                            </div>
                        </div>

                        <div className="flex justify-start mt-2">
                            <div className="bg-surface border border-surface-border rounded-2xl rounded-bl-sm px-5 py-4 max-w-[80%] text-base text-foreground/80 hover:border-savia-cyan transition-colors">
                                {item.respuesta}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}