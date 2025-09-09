import { useReadContract } from 'wagmi';
import { useAccount } from 'wagmi';
import { TOKEN_CONTRACT_ADDRESS, ERC20_ABI } from '../config/contract';

export default function useTokenBalance() {
  const { address } = useAccount();
  
  const { data: tokenBalance } = useReadContract({
    address: TOKEN_CONTRACT_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: { enabled: !!address }
  });

  return {
    tokenBalance: tokenBalance || 0n
  };
}