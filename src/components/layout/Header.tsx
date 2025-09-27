"use client";

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import Logo from './Logo';
import UserNav from '@/components/auth/UserNav';
import { Skeleton } from '../ui/skeleton';

export default function Header() {
  const { user, loading } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Logo />
        <nav className="hidden md:flex md:items-center md:gap-6 text-sm ml-6">
          <Link href="/demands" className="font-medium text-foreground/60 transition-colors hover:text-foreground/80">
            Minhas Demandas
          </Link>
          {user?.role === 'lideranca' && (
            <Link href="/dashboard" className="font-medium text-foreground/60 transition-colors hover:text-foreground/80">
              Dashboard
            </Link>
          )}
        </nav>
        <div className="flex flex-1 items-center justify-end gap-4">
          {loading ? (
             <div className="flex items-center space-x-4">
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-8 w-8 rounded-full" />
            </div>
          ) : user ? (
            <UserNav />
          ) : (
            <div className="flex gap-2">
              <Button asChild variant="ghost">
                <Link href="/login">Entrar</Link>
              </Button>
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/register">Cadastrar</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
