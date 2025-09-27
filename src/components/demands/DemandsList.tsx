"use client";

import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/contexts/AuthContext";
import type { Demand } from "@/lib/types";
import { DemandCard } from "./DemandCard";
import { Skeleton } from "../ui/skeleton";
import { Inbox } from "lucide-react";

export function DemandsList({ scope }: { scope: 'user' | 'all' }) {
  const { user } = useAuth();
  const [demands, setDemands] = useState<Demand[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user && scope === 'user') {
        setLoading(false);
        return;
    }
    if (scope === 'all' && user?.role !== 'lideranca') {
        setLoading(false);
        return;
    }

    let q = query(collection(db, "demands"), orderBy("createdAt", "desc"));

    if (scope === 'user' && user) {
      q = query(q, where("userId", "==", user.uid));
    }

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const demandsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Demand));
      setDemands(demandsData);
      setLoading(false);
    }, (error) => {
        console.error("Error fetching demands: ", error);
        setLoading(false);
    });

    return () => unsubscribe();
  }, [user, scope]);

  if (loading) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
                <div key={i} className="flex flex-col space-y-3">
                    <Skeleton className="h-[225px] w-full rounded-xl" />
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                    </div>
                </div>
            ))}
        </div>
    )
  }

  if (demands.length === 0) {
    return (
      <div className="text-center py-16 border-2 border-dashed rounded-lg">
        <Inbox className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-medium">Nenhuma demanda encontrada</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {scope === 'user' ? "Você ainda não registrou nenhuma demanda." : "Nenhuma demanda foi registrada ainda."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {demands.map(demand => (
        <DemandCard key={demand.id} demand={demand} />
      ))}
    </div>
  );
}
