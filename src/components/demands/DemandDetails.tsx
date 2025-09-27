"use client";

import { useEffect, useState } from "react";
import { doc, onSnapshot, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/contexts/AuthContext";
import type { Demand } from "@/lib/types";
import { Loader2, User, Calendar, MapPin, Tag, Shield } from "lucide-react";
import { Skeleton } from "../ui/skeleton";
import { DemandStatusBadge } from "./DemandStatusBadge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";
import Image from "next/image";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Button } from "../ui/button";
import { useToast } from "@/hooks/use-toast";
import CommentSection from "./CommentSection";

export default function DemandDetails({ demandId }: { demandId: string }) {
    const { user } = useAuth();
    const [demand, setDemand] = useState<Demand | null>(null);
    const [loading, setLoading] = useState(true);
    const [statusUpdateLoading, setStatusUpdateLoading] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        const docRef = doc(db, "demands", demandId);
        const unsubscribe = onSnapshot(docRef, (doc) => {
            if (doc.exists()) {
                setDemand({ id: doc.id, ...doc.data() } as Demand);
            } else {
                console.error("No such document!");
            }
            setLoading(false);
        }, (error) => {
            console.error("Error fetching demand details: ", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [demandId]);
    
    const handleStatusChange = async (newStatus: Demand['status']) => {
        if (!demand) return;
        setStatusUpdateLoading(true);
        const docRef = doc(db, "demands", demandId);
        try {
            await updateDoc(docRef, { status: newStatus, updatedAt: new Date() });
            toast({ title: "Status atualizado", description: `A demanda agora está como "${newStatus}".` });
        } catch (error) {
            toast({ variant: 'destructive', title: "Erro", description: "Não foi possível atualizar o status." });
        } finally {
            setStatusUpdateLoading(false);
        }
    }

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto">
                <Skeleton className="h-10 w-3/4 mb-4" />
                <Skeleton className="h-6 w-1/2 mb-8" />
                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <Skeleton className="h-80 w-full rounded-lg" />
                    </div>
                    <div className="space-y-4">
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-20 w-full" />
                    </div>
                </div>
            </div>
        );
    }

    if (!demand) {
        return <div className="text-center">Demanda não encontrada.</div>;
    }

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-6">
                <div className="flex items-center gap-4 mb-2">
                    <DemandStatusBadge status={demand.status} className="text-sm px-3 py-1" />
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <Shield className="w-4 h-4" /> Protocolo: {demand.protocolNumber}
                    </p>
                </div>
                <h1 className="font-headline text-4xl font-bold">{demand.title}</h1>
            </div>

            <div className="grid md:grid-cols-5 gap-8 lg:gap-12">
                <div className="md:col-span-3">
                     {demand.photoURLs && demand.photoURLs.length > 0 ? (
                        <Carousel className="w-full">
                            <CarouselContent>
                                {demand.photoURLs.map((url, index) => (
                                <CarouselItem key={index}>
                                    <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                                        <Image src={url} alt={`Foto da demanda ${index + 1}`} fill className="object-cover"/>
                                    </div>
                                </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious className="ml-16" />
                            <CarouselNext className="mr-16" />
                        </Carousel>
                     ) : (
                        <div className="aspect-video w-full bg-muted rounded-lg flex items-center justify-center text-muted-foreground">
                            Nenhuma foto enviada
                        </div>
                     )}
                     <div className="mt-6">
                        <h2 className="font-headline text-2xl font-semibold mb-2">Descrição</h2>
                        <p className="text-muted-foreground whitespace-pre-wrap">{demand.description}</p>
                     </div>
                </div>
                <div className="md:col-span-2 space-y-4">
                    <div className="p-4 border rounded-lg bg-card">
                        <h3 className="font-semibold mb-3 font-headline text-lg">Detalhes</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex items-start gap-3"><User className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" /><span><strong>Autor:</strong> {demand.userDisplayName}</span></div>
                            <div className="flex items-start gap-3"><Calendar className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" /><span><strong>Data:</strong> {format(demand.createdAt.toDate(), "dd 'de' MMMM, yyyy 'às' HH:mm", { locale: ptBR })}</span></div>
                            <div className="flex items-start gap-3"><MapPin className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" /><span><strong>Local:</strong> {demand.location}</span></div>
                            <div className="flex items-start gap-3"><Tag className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" /><span><strong>Categoria:</strong> {demand.category}</span></div>
                        </div>
                    </div>
                    {user?.role === 'lideranca' && (
                         <div className="p-4 border rounded-lg bg-card">
                            <h3 className="font-semibold mb-3 font-headline text-lg">Atualizar Status</h3>
                            <div className="flex gap-2 items-center">
                                <Select onValueChange={(val) => handleStatusChange(val as Demand['status'])} defaultValue={demand.status}>
                                    <SelectTrigger disabled={statusUpdateLoading}>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Aberto">Aberto</SelectItem>
                                        <SelectItem value="Em Andamento">Em Andamento</SelectItem>
                                        <SelectItem value="Resolvido">Resolvido</SelectItem>
                                        <SelectItem value="Rejeitado">Rejeitado</SelectItem>
                                    </SelectContent>
                                </Select>
                                {statusUpdateLoading && <Loader2 className="w-5 h-5 animate-spin" />}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            
            <div className="mt-12">
                <CommentSection demandId={demandId} comments={demand.comments} />
            </div>
        </div>
    );
}
