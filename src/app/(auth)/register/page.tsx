import RegisterForm from '@/components/auth/RegisterForm';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';

export default function RegisterPage() {
    const bgImage = PlaceHolderImages.find(p => p.id === 'login-background');
    return (
        <div className="w-full lg:grid lg:min-h-[calc(100vh-4rem)] lg:grid-cols-2 xl:min-h-[calc(100vh-4rem)]">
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
          <div className="flex items-center justify-center py-12">
            <div className="mx-auto grid w-[350px] gap-6">
              <div className="grid gap-2 text-center">
                <h1 className="text-3xl font-bold font-headline">Criar Conta</h1>
                <p className="text-balance text-muted-foreground">
                  Insira seus dados para criar uma nova conta
                </p>
              </div>
              <RegisterForm />
              <div className="mt-4 text-center text-sm">
                Já tem uma conta?{' '}
                <Link href="/login" className="underline text-primary">
                  Entrar
                </Link>
              </div>
            </div>
          </div>
        </div>
      )
}
