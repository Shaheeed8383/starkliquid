import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { RpcProvider, Account } from 'starknet';
import artifact from '../netlify/functions/lib/anchor-class.mjs';
import { starknetConfig } from '../netlify/functions/starknet-config.mjs';

const cfg=starknetConfig();
if(cfg.network!=='mainnet')throw new Error('Set STARK_NETWORK=mainnet before using this script.');
if(!cfg.rpc||!cfg.address||!process.env.STARK_PRIVATE_KEY)throw new Error('STARK_RPC, STARK_ACCOUNT_ADDRESS and STARK_PRIVATE_KEY are required.');
if(cfg.contract)throw new Error('STARK_ANCHOR_CONTRACT is already set. Remove it only if you intentionally plan to deploy a replacement.');

console.log(`Mainnet deploy plan: ${cfg.network}`);
console.log(`RPC: ${cfg.rpc}`);
console.log(`Account: ${cfg.address}`);
console.log(`Contract artifact: Sierra ${artifact.classes[0].sierraVersion}`);
console.log('No transaction has been sent.');
if(!process.argv.includes('--broadcast')){
  console.log('Dry run only. Add --broadcast later to request the explicit confirmation prompt.');
  process.exit(0);
}

const rl=createInterface({input:stdin,output:stdout});
const confirm=await rl.question('Type DEPLOY TO MAINNET to declare and deploy this contract: ');
rl.close();
if(confirm!=='DEPLOY TO MAINNET')throw new Error('Confirmation did not match; no transaction was sent.');

const provider=new RpcProvider({nodeUrl:cfg.rpc});
const account=new Account({provider,address:cfg.address,signer:process.env.STARK_PRIVATE_KEY});
const cls=artifact.classes[0];
const declaration=await account.declareIfNot({contract:cls.sierra,casm:cls.casm},{tip:0});
if(declaration.transaction_hash)await provider.waitForTransaction(declaration.transaction_hash);
const deployed=await account.deployContract({classHash:declaration.class_hash,constructorCalldata:[cfg.address]},{tip:0});
await provider.waitForTransaction(deployed.transaction_hash);
console.log(`Contract: ${deployed.contract_address}`);
console.log(`Deployment transaction: ${deployed.transaction_hash}`);
console.log(`Set STARK_ANCHOR_CONTRACT=${deployed.contract_address} in the Cloudflare Worker environment after verifying this deployment.`);
