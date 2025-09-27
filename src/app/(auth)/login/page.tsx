import LoginForm from '@/components/auth/LoginForm';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';

export default function LoginPage() {
    const bgImage = PlaceHolderImages.find(p => p.id === 'login-background');
    return (
        <div className="w-full lg:grid lg:min-h-[calc(100vh-4rem)] lg:grid-cols-2 xl:min-h-[calc(100vh-4rem)]">
          <div className="flex items-center justify-center py-12">
            <div className="mx-auto grid w-[350px] gap-6">
              <div className="grid gap-2 text-center">
                <h1 className="text-3xl font-bold font-headline">Entrar</h1>
                <p className="text-balance text-muted-foreground">
                  Insira seu e-mail abaixo para acessar sua conta
                </p>
              </div>
              <LoginForm />
              <div className="mt-4 text-center text-sm">
                Não tem uma conta?{' '}
                <Link href="/register" className="underline text-primary">
                  Cadastre-se
                </Link>
              </div>
            </div>
          </div>
          <div className="hidden bg-muted lg:block relative">
            {bgImage && (
                <Image
                    src={bgImage.imageUrl}
                    alt={bgImage.description}
                    data-ai-hint={bgImage.imageHint}
                    width="1920"
                    height="1080"
                    className="h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                />
            )}
            <div className="absolute inset-0 bg-primary/20"></div>
          </div>
        </div>
      )
}
