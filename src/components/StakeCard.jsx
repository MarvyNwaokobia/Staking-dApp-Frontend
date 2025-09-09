import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { formatEther, parseEther } from "viem";

export default function StakeCard({ 
  type, 
  userDetails, 
  tokenBalance, 
  allowance,
  onStake, 
  onWithdraw, 
  onClaimRewards, 
  onEmergencyWithdraw,
  onApprove,
  isLoading 
}) {
  const [amount, setAmount] = useState("");

  const formatTime = (seconds) => {
    const totalSeconds = Number(seconds);
    if (totalSeconds <= 0) return "Unlocked";
    
    const days = Math.floor(totalSeconds / (24 * 60 * 60));
    const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  if (type === "stake") {
    const needsApproval = amount && allowance && parseEther(amount) > allowance;
    const balance = tokenBalance ? formatEther(tokenBalance) : "0";

    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Stake Tokens</h3>
        <div className="space-y-4">
          <div>
            <Input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              step="0.01"
              min="0"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Available: {Number(balance).toFixed(4)} MOCK
            </p>
          </div>
          <Button 
            onClick={() => needsApproval ? onApprove(amount) : onStake(amount)}
            disabled={!amount || isLoading || Number(amount) <= 0}
            className="w-full"
          >
            {isLoading ? "Processing..." : needsApproval ? "Approve Tokens" : "Stake Tokens"}
          </Button>
        </div>
      </Card>
    );
  }

  if (type === "position") {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Your Position</h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Staked:</span>
            <span className="font-medium">
              {formatEther(userDetails.stakedAmount)} MOCK
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Rewards:</span>
            <span className="font-medium text-green-600">
              {formatEther(userDetails.pendingRewards)} MOCK
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Unlock Time:</span>
            <span className="font-medium">
              {formatTime(userDetails.timeUntilUnlock)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Status:</span>
            <Badge variant={userDetails.canWithdraw ? "default" : "secondary"}>
              {userDetails.canWithdraw ? "Unlocked" : "Locked"}
            </Badge>
          </div>
        </div>
      </Card>
    );
  }

  if (type === "withdraw") {
    const staked = formatEther(userDetails.stakedAmount);

    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Withdraw</h3>
        <div className="space-y-4">
          <div>
            <Input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              max={staked}
              disabled={!userDetails.canWithdraw}
            />
          </div>
          <Button
            onClick={() => onWithdraw(amount)}
            disabled={!amount || !userDetails.canWithdraw || isLoading}
            className="w-full"
          >
            {isLoading ? "Processing..." : "Withdraw"}
          </Button>
          <div className="border-t pt-4">
            <Button
              onClick={onEmergencyWithdraw}
              disabled={Number(staked) <= 0 || isLoading}
              variant="destructive"
              size="sm"
              className="w-full"
            >
              Emergency Withdraw (10% penalty)
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  if (type === "rewards") {
    const rewards = formatEther(userDetails.pendingRewards);

    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Rewards</h3>
        <div className="space-y-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Pending</p>
            <p className="text-2xl font-bold text-green-600">
              {Number(rewards).toFixed(6)} MOCK
            </p>
          </div>
          <Button
            onClick={onClaimRewards}
            disabled={Number(rewards) <= 0 || isLoading}
            className="w-full"
          >
            {isLoading ? "Processing..." : "Claim Rewards"}
          </Button>
        </div>
      </Card>
    );
  }
}