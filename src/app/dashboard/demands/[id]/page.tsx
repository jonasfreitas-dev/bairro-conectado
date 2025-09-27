import DemandDetails from "@/components/demands/DemandDetails";

export default function DashboardDemandDetailPage({ params }: { params: { id: string } }) {
    return (
        <div className="container mx-auto px-4 py-8">
            <DemandDetails demandId={params.id} />
        </div>
    );
}
