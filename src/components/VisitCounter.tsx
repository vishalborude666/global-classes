import { useVisitCounter } from "@/hooks/useVisitCounter";
import { Eye } from "lucide-react";

const VisitCounter = () => {
  const visitCount = useVisitCounter();

  return (
    <div className="fixed bottom-4 left-4 z-30">
      <div className="bg-card/90 backdrop-blur-sm border border-border rounded-lg px-3 py-2 shadow-soft">
        <div className="flex items-center gap-2 text-sm">
          <Eye className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">Visitors:</span>
          <span className="font-semibold text-foreground">{visitCount.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default VisitCounter;