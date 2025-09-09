import { Card } from "@/components/ui/card";
import { formatEther } from "viem";

export default function StatsCard({ totalStaked, currentRewardRate }) {
  return (
    <Card className="p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4">Protocol Statistics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Total Value Locked</p>
          <p className="text-3xl font-bold text-primary">
            {totalStaked ? Number(formatEther(totalStaked)).toFixed(2) : '0.00'} MOCK
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Current APR</p>
          <p className="text-3xl font-bold text-green-600">
            {currentRewardRate.toFixed(2)}%
          </p>
        </div>
      </div>
    </Card>
  );
}