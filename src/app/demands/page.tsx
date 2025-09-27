import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { DemandsList } from "@/components/demands/DemandsList";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function DemandsPage() {
    return (
        <ProtectedRoute>
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold font-headline">Minhas Demandas</h1>
                        <p className="text-muted-foreground mt-1">
                            Acompanhe o andamento de suas solicitações.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href="/demands/new">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Nova Demanda
                        </Link>
                    </Button>
                </div>
                <DemandsList scope="user" />
            </div>
        </ProtectedRoute>
    );
}
