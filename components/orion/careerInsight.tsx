import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function CareerInsight({ data }: any) {
  return (
    <Card title="Career Insight">
      <Badge color="blue">AI Analysis</Badge>

      <p className="text-zinc-300 text-sm mt-2">
        {data.summary}
      </p>

      <p className="text-blue-400 font-medium mt-2">
        Next: {data.nextAction}
      </p>
    </Card>
  );
}
