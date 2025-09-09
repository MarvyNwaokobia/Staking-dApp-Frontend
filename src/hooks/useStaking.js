import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { useAccount } from 'wagmi';
import { parseEther } from 'viem';
import { STAKING_CONTRACT_ADDRESS, TOKEN_CONTRACT_ADDRESS, STAKING_ABI, ERC20_ABI } from '../config/contract';

export default function useStaking() {
  const { address } = useAccount();
  
  // Read functions
  const { data: userDetails, refetch: refetchUser } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: 'getUserDetails',
    args: address ? [address] : undefined,
    query: { enabled: !!address }
  });

  const { data: totalStaked } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: 'totalStaked'
  });

  const { data: currentRewardRate } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: 'currentRewardRate'
  });

  const { data: allowance, refetch: refetchAllowance } = useReadContract({
    address: TOKEN_CONTRACT_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'allowance',
    args: address ? [address, STAKING_CONTRACT_ADDRESS] : undefined,
    query: { enabled: !!address }
  });

  // Write functions
  const { writeContract, data: hash } = useWriteContract();
  const { isLoading } = useWaitForTransactionReceipt({ 
    hash,
    onSuccess: () => {
      refetchUser();
      refetchAllowance();
    }
  });

  const stake = (amount) => {
    writeContract({
      address: STAKING_CONTRACT_ADDRESS,
      abi: STAKING_ABI,
      functionName: 'stake',
      args: [parseEther(amount.toString())]
    });
  };

  const withdraw = (amount) => {
    writeContract({
      address: STAKING_CONTRACT_ADDRESS,
      abi: STAKING_ABI,
      functionName: 'withdraw',
      args: [parseEther(amount.toString())]
    });
  };

  const claimRewards = () => {
    writeContract({
      address: STAKING_CONTRACT_ADDRESS,
      abi: STAKING_ABI,
      functionName: 'claimRewards'
    });
  };

  const emergencyWithdraw = () => {
    writeContract({
      address: STAKING_CONTRACT_ADDRESS,
      abi: STAKING_ABI,
      functionName: 'emergencyWithdraw'
    });
  };

  const approveTokens = (amount) => {
    writeContract({
      address: TOKEN_CONTRACT_ADDRESS,
      abi: ERC20_ABI,
      functionName: 'approve',
      args: [STAKING_CONTRACT_ADDRESS, parseEther(amount.toString())]
    });
  };

  return {
    userDetails,
    totalStaked,
    currentRewardRate: currentRewardRate ? Number(currentRewardRate) / 100 : 0,
    allowance,
    stake,
    withdraw,
    claimRewards,
    emergencyWithdraw,
    approveTokens,
    isLoading
  };
}