import ProtectedRoute from "@/components/auth/ProtectedRoute";
import DemandForm from "@/components/demands/DemandForm";

export default function NewDemandPage() {
    return (
        <ProtectedRoute>
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-2xl mx-auto">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold font-headline">Registrar Nova Demanda</h1>
                        <p className="text-muted-foreground mt-1">
                            Descreva o problema que você encontrou no bairro.
                        </p>
                    </div>
                    <DemandForm />
                </div>
            </div>
        </ProtectedRoute>
    )
}
