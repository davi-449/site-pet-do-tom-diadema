import React from 'react';
import { Phone, MapPin, Mail, Clock, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';

const Contact = () => {
  return (
    <div className="flex flex-col w-full py-16 md:py-24">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold mb-4">Fale Conosco</h1>
          <p className="text-lg text-muted-foreground">
            Estamos aqui para tirar suas dúvidas e agendar o melhor horário para seu pet.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="flex flex-col gap-8">
            <div className="bg-muted/30 p-8 rounded-3xl border">
              <h2 className="text-2xl font-bold mb-6">Informações de Contato</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold">Telefone</p>
                    <p className="text-muted-foreground">(11) 4054-4115</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold">WhatsApp</p>
                    <p className="text-muted-foreground">(11) 4054-4115</p>
                    <Button asChild variant="link" className="p-0 h-auto text-primary">
                      <a href="https://wa.me/551140544115" target="_blank" rel="noopener noreferrer">
                        Conversar agora
                      </a>
                    </Button>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold">Endereço</p>
                    <p className="text-muted-foreground">
                      R. Gaspar Ricardo, 230 - Centro<br />
                      Diadema - SP, 09910-040
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold">Horário de Funcionamento</p>
                    <p className="text-muted-foreground">
                      Segunda a Sexta: 08:00 às 18:00<br />
                      Sábado: 08:00 às 14:00
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-secondary/10 border border-secondary/20">
              <h3 className="text-xl font-bold mb-4">Agende via WhatsApp</h3>
              <p className="text-muted-foreground mb-6">
                A forma mais rápida de marcar um horário para seu amigo é através do nosso WhatsApp. Nossa equipe está pronta para te atender!
              </p>
              <Button asChild variant="secondary" className="w-full">
                <a href="https://wa.me/551140544115" target="_blank" rel="noopener noreferrer">
                  Abrir WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Map/Location */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold">Nossa Localização</h2>
            <div className="h-[500px] bg-muted rounded-3xl overflow-hidden border relative">
               {/* Map Placeholder */}
               <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-blue-50/50">
                  <MapPin className="h-16 w-12 text-primary mb-4" />
                  <p className="font-bold text-lg mb-2">Visite o Pet do Tom</p>
                  <p className="text-muted-foreground mb-8">Estamos localizados no Centro de Diadema, com fácil acesso.</p>
                  <Button asChild variant="outline" size="lg" className="bg-white">
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=-23.692118,-46.63125"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Como Chegar
                    </a>
                  </Button>
                  <img 
                    src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1200&auto=format&fit=crop" 
                    alt="Mapa Diadema" 
                    className="mt-12 w-full h-64 object-cover rounded-2xl opacity-40 grayscale"
                  />
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
