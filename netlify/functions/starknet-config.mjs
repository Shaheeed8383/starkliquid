const DEFAULT_RPC={mainnet:'https://api.zan.top/public/starknet-mainnet',sepolia:'https://api.zan.top/public/starknet-sepolia'};

export function starknetConfig(env=process.env){
  const raw=String(env.STARK_NETWORK||'sepolia').trim().toLowerCase();
  const network=['mainnet','sepolia','devnet'].includes(raw)?raw:'sepolia';
  const fallback=DEFAULT_RPC[network]||'';
  return {
    network,
    rpc:env.STARK_RPC||fallback,
    publicRpc:env.STARK_PUBLIC_RPC||fallback,
    address:env.STARK_ACCOUNT_ADDRESS||'',
    key:env.STARK_PRIVATE_KEY||'',
    contract:env.STARK_ANCHOR_CONTRACT||'',
    explorer:network==='sepolia'?'https://sepolia.voyager.online':network==='mainnet'?'https://voyager.online':''
  };
}
