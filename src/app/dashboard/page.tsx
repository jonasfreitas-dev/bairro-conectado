import { DemandsList } from "@/components/demands/DemandsList";

export default function DashboardPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold font-headline">Dashboard de Liderança</h1>
                <p className="text-muted-foreground mt-1">
                    Gerencie todas as demandas da comunidade.
                </p>
            </div>
            <DemandsList scope="all" />
        </div>
    );
}
