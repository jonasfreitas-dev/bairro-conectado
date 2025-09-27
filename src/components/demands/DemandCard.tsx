"use client";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Demand } from "@/lib/types";
import { DemandStatusBadge } from "./DemandStatusBadge";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

interface DemandCardProps {
    demand: Demand;
}

export function DemandCard({ demand }: DemandCardProps) {
    const { user } = useAuth();
    const defaultImage = PlaceHolderImages.find(p => p.id === 'default-demand');
    const imageUrl = demand.photoURLs?.[0] || defaultImage?.imageUrl || "";

    const cardLink = user?.role === 'lideranca' ? `/dashboard/demands/${demand.id}` : `/demands/${demand.id}`;

    return (
        <Link href={cardLink}>
            <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300 group">
                <CardHeader>
                    <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                        <Image
                            src={imageUrl}
                            alt={demand.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            data-ai-hint="street view"
                        />
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-muted-foreground font-medium">{demand.category}</span>
                        <DemandStatusBadge status={demand.status} />
                    </div>
                    <CardTitle className="font-headline text-xl leading-tight mb-2 group-hover:text-primary transition-colors">
                        {demand.title}
                    </CardTitle>
                </CardContent>
                <CardFooter className="text-xs text-muted-foreground flex justify-between">
                    <span>Protocolo: {demand.protocolNumber}</span>
                    <span>
                        {demand.createdAt ? formatDistanceToNow(demand.createdAt.toDate(), { addSuffix: true, locale: ptBR }) : ''}
                    </span>
                </CardFooter>
            </Card>
        </Link>
    );
}
