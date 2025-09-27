"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { doc, updateDoc, arrayUnion, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Comment } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const formSchema = z.object({
  text: z.string().min(1, { message: 'O comentário não pode estar vazio.' }).max(500, { message: 'O comentário não pode ter mais de 500 caracteres.' }),
});

interface CommentSectionProps {
    demandId: string;
    comments: Comment[];
}

export default function CommentSection({ demandId, comments }: CommentSectionProps) {
    const { toast } = useToast();
    const { user } = useAuth();
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: { text: '' },
    });

    const getInitials = (name: string | null) => {
        if (!name) return "U";
        return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    }

    async function onSubmit(values: z.infer<typeof formSchema>) {
        if (!user) {
            toast({ variant: 'destructive', title: 'Erro', description: 'Você precisa estar logado para comentar.' });
            return;
        }

        setIsLoading(true);
        try {
            const demandRef = doc(db, 'demands', demandId);
            const newComment: Comment = {
                id: new Date().toISOString(),
                userId: user.uid,
                userDisplayName: user.displayName || 'Anônimo',
                text: values.text,
                createdAt: Timestamp.now(),
            };

            await updateDoc(demandRef, {
                comments: arrayUnion(newComment)
            });
            form.reset();
        } catch (error) {
            console.error(error);
            toast({ variant: 'destructive', title: 'Erro', description: 'Não foi possível adicionar seu comentário. Tente novamente.' });
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="space-y-8">
            <div>
                <h2 className="font-headline text-2xl font-semibold mb-4">Comentários</h2>
                <div className="space-y-6">
                    {comments && comments.length > 0 ? (
                        [...comments].sort((a, b) => b.createdAt.toMillis() - a.createdAt.toMillis()).map(comment => (
                            <div key={comment.id} className="flex gap-4">
                                <Avatar>
                                    <AvatarFallback>{getInitials(comment.userDisplayName)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold">{comment.userDisplayName}</span>
                                        <span className="text-xs text-muted-foreground">
                                            {formatDistanceToNow(comment.createdAt.toDate(), { addSuffix: true, locale: ptBR })}
                                        </span>
                                    </div>
                                    <p className="text-muted-foreground mt-1">{comment.text}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-muted-foreground text-sm">Nenhum comentário ainda. Seja o primeiro a comentar!</p>
                    )}
                </div>
            </div>

            {user && (
                 <div>
                    <h3 className="font-headline text-xl font-semibold mb-4">Adicionar um comentário</h3>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="text"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormControl>
                                            <Textarea placeholder="Escreva seu comentário aqui..." {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" disabled={isLoading}>
                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Enviar Comentário
                            </Button>
                        </form>
                    </Form>
                 </div>
            )}
        </div>
    );
}
