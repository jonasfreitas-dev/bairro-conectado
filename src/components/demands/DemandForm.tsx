"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Loader2, Upload } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { collection, addDoc, serverTimestamp, getDocs } from 'firebase/firestore';
import { db, storage } from '@/lib/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { generateDemandProtocol } from '@/ai/flows/generate-demand-protocol';
import { Card, CardContent } from '../ui/card';

const formSchema = z.object({
  title: z.string().min(5, { message: 'O título deve ter no mínimo 5 caracteres.' }).max(100, { message: 'O título deve ter no máximo 100 caracteres.' }),
  description: z.string().min(20, { message: 'A descrição deve ter no mínimo 20 caracteres.' }),
  category: z.enum(['Iluminação Pública', 'Buracos na Via', 'Limpeza de Rua', 'Sinalização', 'Segurança', 'Outros']),
  location: z.string().min(5, { message: 'A localização é obrigatória.' }),
  photos: z.custom<FileList>().optional(),
});

const categories: z.infer<typeof formSchema>['category'][] = ['Iluminação Pública', 'Buracos na Via', 'Limpeza de Rua', 'Sinalização', 'Segurança', 'Outros'];

export default function DemandForm() {
  const { toast } = useToast();
  const router = useRouter();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [fileNames, setFileNames] = useState<string[]>([]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        title: '',
        description: '',
        location: '',
    },
  });

  const photoRef = form.register("photos");

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
        toast({ variant: 'destructive', title: 'Erro', description: 'Você precisa estar logado para criar uma demanda.' });
        return;
    }

    setIsLoading(true);
    try {
        const newDocRef = collection(db, 'demands');
        const demandId = (await addDoc(newDocRef, {})).id; // Placeholder to get an ID

        // Upload photos
        let photoURLs: string[] = [];
        if (values.photos && values.photos.length > 0) {
            for (const file of Array.from(values.photos)) {
                const storageRef = ref(storage, `demands/${demandId}/${file.name}`);
                await uploadBytes(storageRef, file);
                const url = await getDownloadURL(storageRef);
                photoURLs.push(url);
            }
        }
        
        // Generate protocol number
        const demandsSnapshot = await getDocs(collection(db, 'demands'));
        const existingProtocols = demandsSnapshot.docs.map(doc => doc.data().protocolNumber).filter(Boolean);
        const { protocolNumber } = await generateDemandProtocol({ demandId, existingProtocols });

        // Create demand doc
        const demandData = {
            userId: user.uid,
            userDisplayName: user.displayName || 'Anônimo',
            title: values.title,
            description: values.description,
            category: values.category,
            location: values.location,
            photoURLs,
            protocolNumber,
            status: 'Aberto' as const,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
            comments: [],
        };
        
        await addDoc(collection(db, 'demands'), demandData);

        toast({ title: 'Sucesso!', description: 'Sua demanda foi registrada com o protocolo ' + protocolNumber });
        router.push('/demands');
    } catch (error) {
        console.error(error);
        toast({ variant: 'destructive', title: 'Erro', description: 'Não foi possível registrar sua demanda. Tente novamente.' });
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <Card>
        <CardContent className="pt-6">
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Título da Demanda</FormLabel>
                        <FormControl>
                            <Input placeholder="Ex: Lâmpada de poste queimada" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Categoria</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione uma categoria" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                
                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Descrição Detalhada</FormLabel>
                        <FormControl>
                            <Textarea placeholder="Descreva o problema com o máximo de detalhes possível, incluindo pontos de referência." rows={5} {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Localização</FormLabel>
                        <FormControl>
                            <Input placeholder="Ex: Em frente ao número 123 da Rua Principal" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="photos"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Fotos (Opcional)</FormLabel>
                        <FormControl>
                            <div className="relative">
                                <Input 
                                    type="file" 
                                    multiple 
                                    className="opacity-0 absolute inset-0 w-full h-full cursor-pointer" 
                                    accept="image/*"
                                    {...photoRef}
                                    onChange={(e) => {
                                        field.onChange(e.target.files);
                                        if (e.target.files) {
                                            setFileNames(Array.from(e.target.files).map(f => f.name));
                                        }
                                    }}
                                />
                                <div className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:bg-accent/10 transition-colors">
                                    <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        {fileNames.length > 0 ? fileNames.join(', ') : 'Clique ou arraste para enviar fotos'}
                                    </p>
                                </div>
                            </div>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />

                <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Enviar Demanda
                </Button>
            </form>
            </Form>
        </CardContent>
    </Card>
  );
}
