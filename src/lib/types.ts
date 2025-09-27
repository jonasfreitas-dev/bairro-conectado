import type { Timestamp } from "firebase/firestore";

export interface Demand {
  id: string;
  userId: string;
  userDisplayName: string;
  title: string;
  description: string;
  category: 'Iluminação Pública' | 'Buracos na Via' | 'Limpeza de Rua' | 'Sinalização' | 'Segurança' | 'Outros';
  location: string;
  photoURLs: string[];
  protocolNumber: string;
  status: 'Aberto' | 'Em Andamento' | 'Resolvido' | 'Rejeitado';
  createdAt: Timestamp;
  updatedAt?: Timestamp;
  comments: Comment[];
}

export interface Comment {
  id: string;
  userId: string;
  userDisplayName: string;
  text: string;
  createdAt: Timestamp;
}
