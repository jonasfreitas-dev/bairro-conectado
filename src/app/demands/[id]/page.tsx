import ProtectedRoute from "@/components/auth/ProtectedRoute";
import DemandDetails from "@/components/demands/DemandDetails";

export default function DemandDetailPage({ params }: { params: { id: string } }) {
    return (
        <ProtectedRoute>
            <div className="container mx-auto px-4 py-8">
               <DemandDetails demandId={params.id} />
            </div>
        </ProtectedRoute>
    );
}
