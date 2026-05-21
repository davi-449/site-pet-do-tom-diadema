import React from 'react';
import { Star, ArrowRight, ShieldCheck, Heart, Clock, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative bg-primary/5 py-16 md:py-24">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-1 text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-5 w-5 ${i < 4 ? 'fill-current' : 'fill-none'}`} />
              ))}
              <span className="ml-2 text-sm font-semibold text-foreground">
                4.4 (742 reviews)
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground">
              O Cuidado que seu <span className="text-primary">Melhor Amigo</span> Merece em Diadema
            </h1>
            <p className="text-lg text-muted-foreground max-w-[600px]">
              Banho, tosa, consultas veterinárias e os melhores produtos para garantir a felicidade e saúde do seu pet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button asChild size="lg" variant="secondary" className="text-lg px-8">
                <a href="https://wa.me/551140544115" target="_blank" rel="noopener noreferrer">
                  Agendar no WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8">
                <Link to="/servicos">Ver Serviços</Link>
              </Button>
            </div>
          </div>
          <div className="relative aspect-square md:aspect-video rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=1200&auto=format&fit=crop"
              alt="Cachorro feliz recebendo carinho"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Services Summary Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Nossos Serviços</h2>
            <p className="text-muted-foreground">
              Oferecemos uma gama completa de cuidados para que seu pet se sinta em casa.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Banho e Tosa',
                desc: 'Higiene completa com produtos de alta qualidade e profissionais carinhosos.',
                icon: Heart,
              },
              {
                title: 'Atendimento Veterinário',
                desc: 'Consultas e orientações para manter a saúde do seu amigo sempre em dia.',
                icon: ShieldCheck,
              },
              {
                title: 'Pet Shop',
                desc: 'Rações premium, acessórios e brinquedos selecionados para todas as raças.',
                icon: Star,
              },
            ].map((service, i) => (
              <div key={i} className="p-8 border rounded-2xl bg-card hover:shadow-lg transition-shadow">
                <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.desc}</p>
                <Link to="/servicos" className="text-primary font-medium flex items-center gap-2 hover:underline">
                  Saiba mais <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-20 bg-muted/50">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1200&auto=format&fit=crop"
              alt="Equipe do Pet Shop"
              className="object-cover w-full h-full"
            />
          </div>
          <div className="order-1 md:order-2 flex flex-col gap-6">
            <h2 className="text-3xl font-bold">Por que escolher o Pet do Tom?</h2>
            <div className="space-y-4">
              {[
                { title: 'Profissionais Qualificados', desc: 'Nossa equipe ama o que faz e cuida de cada pet como se fosse seu.' },
                { title: 'Ambiente Seguro', desc: 'Instalações limpas e seguras para o conforto do seu melhor amigo.' },
                { title: 'Atendimento Ágil', desc: 'Respeitamos seu tempo com agendamentos pontuais via WhatsApp.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 mt-1">
                    <Clock className="h-3 w-3" />
                  </div>
                  <div>
                    <h4 className="font-bold">{item.title}</h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl font-bold">Onde Estamos</h2>
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-primary shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-lg">R. Gaspar Ricardo, 230 - Centro</p>
                  <p className="text-muted-foreground">Diadema - SP, 09910-040</p>
                </div>
              </div>
              <p className="text-muted-foreground">
                Localizados no coração de Diadema, oferecemos fácil acesso e estacionamento para sua conveniência.
              </p>
              <Button asChild variant="outline" className="w-fit">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=-23.692118,-46.63125"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver no Google Maps
                </a>
              </Button>
            </div>
            <div className="h-[400px] bg-muted rounded-3xl overflow-hidden relative border shadow-inner">
               {/* Placeholder for Map - In a real scenario, an iframe or static map image would go here */}
               <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-blue-50">
                  <MapPin className="h-12 w-12 text-primary mb-4" />
                  <p className="font-bold mb-2">Mapa Interativo</p>
                  <p className="text-sm text-muted-foreground mb-6">Clique no botão ao lado para abrir a localização exata no seu navegador.</p>
                  <img 
                    src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=800&auto=format&fit=crop" 
                    alt="Mapa de Diadema" 
                    className="w-full h-48 object-cover rounded-xl opacity-50 grayscale"
                  />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary text-secondary-foreground">
        <div className="container text-center flex flex-col items-center gap-8">
          <h2 className="text-3xl md:text-4xl font-bold">Traga seu pet para uma experiência incrível!</h2>
          <p className="text-lg opacity-90 max-w-2xl">
            Clique no botão abaixo e agende agora mesmo o banho e tosa ou uma consulta para seu melhor amigo.
          </p>
          <Button asChild size="lg" className="bg-white text-secondary hover:bg-white/90 text-lg px-12">
            <a href="https://wa.me/551140544115" target="_blank" rel="noopener noreferrer">
              Falar com a gente agora
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
