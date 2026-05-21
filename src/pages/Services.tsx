import React from 'react';
import { Heart, ShieldCheck, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';

const Services = () => {
  const servicesList = [
    {
      title: 'Banho e Tosa',
      description: 'Cuidado completo para a higiene e estética do seu pet.',
      details: [
        'Banho com produtos específicos para cada tipo de pelagem',
        'Tosa higiênica e tosa da raça',
        'Corte de unhas e limpeza de ouvidos',
        'Hidratação profunda',
      ],
      icon: Heart,
      image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Atendimento Veterinário',
      description: 'Saúde e bem-estar em primeiro lugar.',
      details: [
        'Consultas de rotina e preventivas',
        'Aplicação de vacinas',
        'Orientações nutricionais',
        'Acompanhamento de saúde para filhotes e idosos',
      ],
      icon: ShieldCheck,
      image: 'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Pet Shop',
      description: 'Tudo o que seu melhor amigo precisa em um só lugar.',
      details: [
        'Rações premium e super premium',
        'Brinquedos educativos e diversão',
        'Caminhas, coleiras e acessórios',
        'Produtos de higiene e farmácia pet',
      ],
      icon: ShoppingBag,
      image: 'https://images.unsplash.com/photo-1591946614720-90a587da4a36?q=80&w=800&auto=format&fit=crop',
    },
  ];

  return (
    <div className="flex flex-col w-full py-16 md:py-24">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold mb-4">Nossos Serviços</h1>
          <p className="text-lg text-muted-foreground">
            Conheça em detalhes como podemos cuidar do seu pet com todo carinho e profissionalismo que ele merece.
          </p>
        </div>

        <div className="flex flex-col gap-20">
          {servicesList.map((service, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${
                index % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className={`${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                <div className="h-14 w-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <service.icon className="h-8 w-8" />
                </div>
                <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                <p className="text-lg text-muted-foreground mb-8">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.details.map((detail, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild variant="secondary" size="lg">
                  <a href="https://wa.me/551140544115" target="_blank" rel="noopener noreferrer">
                    Consultar Preços
                  </a>
                </Button>
              </div>
              <div className={`rounded-3xl overflow-hidden shadow-xl aspect-video md:aspect-square ${index % 2 !== 0 ? 'md:order-1' : ''}`}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
