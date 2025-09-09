import Layout from "./components/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StakeCard from "./components/StakeCard";
import StatsCard from "./components/StatsCard";
import useStaking from "./hooks/useStaking";
import useTokenBalance from "./hooks/useTokenBalance";
import { useAccount } from "wagmi";

function App() {
  const { address, isConnected } = useAccount();
  const { 
    userDetails, 
    totalStaked, 
    currentRewardRate, 
    stake, 
    withdraw, 
    claimRewards, 
    emergencyWithdraw,
    approveTokens,
    allowance,
    isLoading 
  } = useStaking();
  
  const { tokenBalance } = useTokenBalance();

  if (!isConnected) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-2">
              Connect Your Wallet
            </h2>
            <p className="text-muted-foreground">
              Connect your wallet to start staking and earning rewards
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  const hasStake = userDetails && userDetails.stakedAmount > 0;

  return (
    <Layout>
      <div className="flex w-full flex-col gap-6">
        <StatsCard 
          totalStaked={totalStaked}
          currentRewardRate={currentRewardRate}
        />

        <Tabs defaultValue="stake" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="stake">Stake</TabsTrigger>
            <TabsTrigger value="manage">Manage</TabsTrigger>
          </TabsList>
          
          <TabsContent value="stake" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <StakeCard
                type="stake"
                tokenBalance={tokenBalance}
                allowance={allowance}
                onStake={stake}
                onApprove={approveTokens}
                isLoading={isLoading}
              />
            </div>
          </TabsContent>
          
          <TabsContent value="manage" className="space-y-4">
            {hasStake ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <StakeCard
                  type="position"
                  userDetails={userDetails}
                />
                <StakeCard
                  type="withdraw"
                  userDetails={userDetails}
                  onWithdraw={withdraw}
                  onEmergencyWithdraw={emergencyWithdraw}
                  isLoading={isLoading}
                />
                <StakeCard
                  type="rewards"
                  userDetails={userDetails}
                  onClaimRewards={claimRewards}
                  isLoading={isLoading}
                />
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">
                  No staking position found. Go to Stake tab to start earning rewards.
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}

export default App;