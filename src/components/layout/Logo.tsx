import Link from 'next/link';
import { MessageSquareHeart } from 'lucide-react';

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="BairroConectado Home">
      <MessageSquareHeart className="h-7 w-7 text-primary" />
      <span className="font-headline text-2xl font-bold text-gray-800">BairroConectado</span>
    </Link>
  );
}
