import { useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Brain, FileText, CreditCard, TrendingUp, ExternalLink, Download } from 'lucide-react';

const products = [
  {
    id: 'fundo-exodus',
    icon: TrendingUp,
    title: 'Fundo Exodus',
    subtitle: 'Fundo quant com gestão sistemática',
    description: 'Fundo quant operado por pipeline proprietário (Exodus Fabric): orquestração de risco em tempo real, modelos de machine learning (Kronos) e execução via IBKR. Painel de gestão com NAV, posições e métricas de risco ao vivo. Conta paper/educacional, com disclaimers — sem oferta de valores mobiliários.',
    image: '/panel-exodus.png',
    features: [
      'NAV e posições ao vivo no painel de gestão',
      'Risco sistematizado: alavancagem e cushion monitorados',
      'Modelos de ML validados com gates estatísticos',
      'Execução automatizada via IBKR',
    ],
    cta: 'Acessar o Painel',
    link: 'https://moises.verticalagent.com.br',
    video: 'U6EyGzJo1YQ', // Operational Demo
    badge: 'Ao Vivo',
    color: 'indigo',
  },
  {
    id: 'brdc-bank',
    icon: CreditCard,
    title: 'BRDc Bank',
    subtitle: 'Banking digital com Solana (BedRock Off Shore Bank)',
    description: 'Aplicativo mobile de banking digital: wallet Solana, PIX, cartão de crédito, cripto e acesso ao Fundo Exodus — tudo em um só lugar. Backend em produção com modo demo (PIX/banking simulados) e API segura com pinning de certificado.',
    image: '/credmais-app.jpg', // TODO: trocar por screenshot real do app
    features: [
      'Wallet Solana integrada',
      'PIX e cartão de crédito',
      'Acesso ao Fundo Exodus no app',
      'Android — em breve na Play Store',
    ],
    cta: 'Baixar APK (Android)',
    link: '/downloads/brdc-bank-latest.apk',
    video: '22tBiG9ouo0', // BRDc Explorer
    badge: 'APK Disponível',
    color: 'blue',
  },
  {
    id: 'tokenize',
    icon: Brain,
    title: 'Tokenize',
    subtitle: 'Tokenização de ativos reais em Solana',
    description: 'Plataforma de tokenização de ativos do mundo real (RWA) sobre a rede Solana, com emissão, registro e gestão de tokens lastreados. Infraestrutura própria em produção na VerticalAgent.',
    image: '/agentes-verticais.jpg', // TODO: trocar por screenshot real da plataforma
    features: [
      'Emissão e gestão de tokens RWA',
      'Rede Solana — baixo custo e alta velocidade',
      'Painel administrativo próprio',
      'Integração com carteiras',
    ],
    cta: 'Conhecer a Plataforma',
    link: 'https://tokenize.verticalagent.com.br',
    video: '6v1fqFgr_bA', // BRDc Token
    badge: 'Em Produção',
    color: 'emerald',
  },
  {
    id: 'lindilaudo',
    icon: FileText,
    title: 'LindiLAudo',
    subtitle: 'IA para Laudos Médicos',
    description: 'Sistema inteligente de análise e geração de laudos médicos. Reduz o tempo de elaboração em até 70% enquanto mantém a precisão clínica. Compatível com DICOM e integrado aos principais PACS do mercado.',
    image: '/lindilaudo.jpg',
    features: [
      'Reconhecimento de padrões radiológicos',
      'Sugestão de diagnósticos diferenciais',
      'Integração DICOM/PACS',
      'Conformidade com regulamentações',
    ],
    cta: 'Solicitar Demo',
    link: '#contato',
    badge: 'Healthcare',
    color: 'blue',
  },
];

export function Produtos() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="produtos"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-4">
              Produtos e Soluções
            </span>
          </div>
          <h2 className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-100 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Tecnologias de ponta para seu negócio
          </h2>
          <p className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-200 text-lg text-slate-600">
            Do fundo quant ao banco digital — produtos em produção operando com precisão e escala.
          </p>
        </div>

        {/* Main Products */}
        <div className="space-y-12 mb-20">
          {products.map((product, index) => (
            <Card
              key={product.id}
              className={`reveal opacity-0 translate-y-6 transition-all duration-700 overflow-hidden border-0 shadow-xl shadow-slate-200/50`}
              style={{ transitionDelay: `${(index + 3) * 100}ms` }}
            >
              <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Image */}
                <div className={`relative h-64 lg:h-auto ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img
                    src={product.image}
                    alt={product.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900/60 to-transparent lg:bg-gradient-to-t" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      product.color === 'emerald' 
                        ? 'bg-emerald-500 text-white' 
                        : product.color === 'indigo'
                        ? 'bg-indigo-500 text-white'
                        : 'bg-blue-500 text-white'
                    }`}>
                      {product.badge}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className={`p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      product.color === 'emerald'
                        ? 'bg-emerald-100'
                        : product.color === 'indigo'
                        ? 'bg-indigo-100'
                        : 'bg-blue-100'
                    }`}>
                      <product.icon className={`w-6 h-6 ${
                        product.color === 'emerald'
                          ? 'text-emerald-600'
                          : product.color === 'indigo'
                          ? 'text-indigo-600'
                          : 'text-blue-600'
                      }`} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">{product.title}</h3>
                      <p className="text-sm text-slate-500">{product.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {product.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm text-slate-600">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                          product.color === 'emerald'
                            ? 'bg-emerald-100'
                            : product.color === 'indigo'
                            ? 'bg-indigo-100'
                            : 'bg-blue-100'
                        }`}>
                          <div className={`w-2 h-2 rounded-full ${
                            product.color === 'emerald'
                              ? 'bg-emerald-500'
                              : product.color === 'indigo'
                              ? 'bg-indigo-500'
                              : 'bg-blue-500'
                          }`} />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-4">
                    <Button
                      className={`group ${
                        product.color === 'emerald'
                          ? 'bg-emerald-600 hover:bg-emerald-700'
                          : product.color === 'indigo'
                          ? 'bg-indigo-600 hover:bg-indigo-700'
                          : 'bg-blue-600 hover:bg-blue-700'
                      } text-white`}
                      onClick={() => {
                        if (product.link.startsWith('http') || product.link.endsWith('.apk')) {
                          window.open(product.link, '_blank', 'noopener,noreferrer');
                        } else {
                          document.querySelector(product.link)?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                    >
                      {product.id === 'brdc-bank' && <Download className="mr-2 w-4 h-4" />}
                      {product.cta}
                      {product.link.startsWith('http')
                        ? <ExternalLink className="ml-2 w-4 h-4" />
                        : <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                    </Button>
                    {product.id === 'brdc-bank' && (
                      <span className="text-sm text-slate-500">Em breve na Play Store</span>
                    )}
                    {product.id === 'fundo-exodus' && (
                      <span className="text-xs text-slate-500">Acesso com credenciais</span>
                    )}
                  </div>

                  {product.video && (
                    <div className="mt-8">
                      <p className="text-sm font-semibold text-slate-700 mb-3">🎬 Demo em vídeo</p>
                      <div className="relative w-full overflow-hidden rounded-xl shadow-md" style={{ paddingBottom: '56.25%' }}>
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${product.video}`}
                          title={`Demo ${product.title}`}
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          className="absolute inset-0 w-full h-full border-0"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <style>{`
        .reveal.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}
