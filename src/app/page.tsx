import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Lightbulb, MessageSquareHeart, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  const step1Image = PlaceHolderImages.find(p => p.id === 'demand-step-1');
  const step2Image = PlaceHolderImages.find(p => p.id === 'demand-step-2');
  const step3Image = PlaceHolderImages.find(p => p.id === 'demand-step-3');

  const features = [
    {
      icon: <Lightbulb className="w-8 h-8 text-accent" />,
      title: 'Reporte um Problema',
      description: 'Viu um buraco na rua ou uma luz queimada? Tire uma foto e descreva o problema em segundos.',
    },
    {
      icon: <Search className="w-8 h-8 text-accent" />,
      title: 'Acompanhe em Tempo Real',
      description: 'Receba um número de protocolo e acompanhe o status da sua demanda, da abertura à solução.',
    },
    {
      icon: <MessageSquareHeart className="w-8 h-8 text-accent" />,
      title: 'Participe da Mudança',
      description: 'Sua voz é fundamental para construirmos um bairro melhor para todos. Participe ativamente.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 p-4 max-w-4xl mx-auto">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            Juntos, transformamos nosso bairro.
          </h1>
          <p className="mt-4 md:mt-6 text-lg md:text-xl max-w-2xl mx-auto">
            BairroConectado é a ponte direta entre você e a liderança comunitária. Suas demandas, vistas e resolvidas.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/demands/new">
                Registrar Demanda
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/demands">Ver Demandas</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="features" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Como funciona?</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Em três passos simples, sua voz se transforma em ação.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-accent/10 p-4 rounded-full w-fit">
                    {feature.icon}
                  </div>
                  <CardTitle className="font-headline text-2xl mt-4">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Sua participação faz a diferença.</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Pronto para começar a construir um bairro melhor? Crie sua conta e envie sua primeira demanda hoje mesmo.
            </p>
            <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/register">
                Criar minha conta
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
