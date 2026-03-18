import { motion } from "framer-motion";
import { ArrowRight, Zap, Shield, Gauge } from "lucide-react";
import pcWhite from "@/assets/pc-white.jpg";
import pcRed from "@/assets/pc-red.jpg";
import pcBlue from "@/assets/pc-blue.jpg";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Quero saber mais sobre a linha ";

const products = [
  {
    id: "talent",
    name: "Linha Talent",
    tagline: "Para quem está começando",
    description: "Workstations para profissionais da indústria criativa que buscam performance confiável.",
    image: pcWhite,
    badge: "Mais vendida",
    badgeColor: "#10b981",
    features: [
      { icon: Zap, text: "Ryzen 7 / Intel i7" },
      { icon: Shield, text: "32GB RAM DDR5" },
      { icon: Gauge, text: "RTX 4060/4070" },
    ],
    startPrice: "A partir de R$ 8.990",
  },
  {
    id: "prodigy",
    name: "Linha Prodigy",
    tagline: "O equilíbrio perfeito",
    description: "Para arquitetos e engenheiros que precisam de estabilidade em projetos complexos.",
    image: pcRed,
    badge: "Recomendada",
    badgeColor: "#ff6200",
    features: [
      { icon: Zap, text: "Ryzen 9 / Intel i9" },
      { icon: Shield, text: "64GB RAM DDR5" },
      { icon: Gauge, text: "RTX 4070/4080" },
    ],
    startPrice: "A partir de R$ 14.990",
  },
  {
    id: "virtuos",
    name: "Linha Virtuos",
    tagline: "Performance extrema",
    description: "Para equipes de IA e pesquisa que exigem máxima capacidade de processamento.",
    image: pcBlue,
    badge: "High-end",
    badgeColor: "#6366f1",
    features: [
      { icon: Zap, text: "Threadripper / Xeon" },
      { icon: Shield, text: "128GB+ RAM ECC" },
      { icon: Gauge, text: "RTX 4090 / A6000" },
    ],
    startPrice: "A partir de R$ 35.990",
  },
];

const ProductsShowcase = () => {
  return (
    <section className="relative py-20 lg:py-28 bg-[#0f0f0f] overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-[#ff6200]/5 blur-[200px] rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <p className="text-xs font-semibold text-[#ff6200] uppercase tracking-[0.2em] mb-3">
            Linhas de produto
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Encontre a workstation{" "}
            <span className="text-[#ff6200]">ideal</span>
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Três linhas projetadas para diferentes níveis de exigência. 
            Todas com montagem profissional e suporte especializado.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] overflow-hidden transition-all duration-500 hover:border-[#ff6200]/30 hover:bg-white/[0.04]">
                {/* Badge */}
                <div className="absolute top-4 left-4 z-20">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: product.badgeColor }}
                  >
                    {product.badge}
                  </span>
                </div>

                {/* Image Container */}
                <div className="relative h-56 lg:h-64 overflow-hidden bg-gradient-to-b from-white/[0.03] to-transparent">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain p-4"
                  />
                  {/* Hover glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#ff6200]/20 blur-[80px] rounded-full" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-xs text-[#ff6200] uppercase tracking-wider mb-1">
                    {product.tagline}
                  </p>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#ff6200] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-neutral-500 mb-5">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {product.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <feature.icon className="w-4 h-4 text-[#ff6200]" />
                        <span className="text-xs text-neutral-400">{feature.text}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price */}
                  <p className="text-sm font-semibold text-white mb-4">
                    {product.startPrice}
                  </p>

                  {/* CTA */}
                  <a
                    href={`${WHATSAPP_URL}${product.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-white/[0.1] text-white text-sm font-medium hover:bg-[#ff6200] hover:border-[#ff6200] transition-all duration-300 group/btn"
                  >
                    Conhecer linha
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-neutral-500 text-sm mb-4">
            Não sabe qual escolher? Nossa consultoria é gratuita.
          </p>
          <a
            href={WHATSAPP_URL + "workstations"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#ff6200] hover:text-[#ff8533] font-medium text-sm transition-colors"
          >
            Falar com especialista
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsShowcase;
