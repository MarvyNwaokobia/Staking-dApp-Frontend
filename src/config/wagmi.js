import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { sepolia } from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'Staking dApp',
  projectId: '6f1000390de3676b8c5f51a64021ed79',
  chains: [sepolia],
  ssr: false,
});