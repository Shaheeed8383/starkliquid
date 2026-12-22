import test from 'node:test';
import assert from 'node:assert/strict';
import { starknetConfig } from '../netlify/functions/starknet-config.mjs';

test('Sepolia remains the safe default and uses its own explorer and RPC',()=>{
  const c=starknetConfig({});
  assert.equal(c.network,'sepolia');
  assert.equal(c.rpc,'https://api.zan.top/public/starknet-sepolia');
  assert.equal(c.explorer,'https://sepolia.voyager.online');
});

test('mainnet uses configured RPC and account values with Voyager mainnet',()=>{
  const c=starknetConfig({STARK_NETWORK:'mainnet',STARK_RPC:'https://rpc.example',STARK_PUBLIC_RPC:'https://read.example',STARK_ACCOUNT_ADDRESS:'0xabc',STARK_ANCHOR_CONTRACT:'0xdef'});
  assert.equal(c.network,'mainnet');
  assert.equal(c.rpc,'https://rpc.example');
  assert.equal(c.publicRpc,'https://read.example');
  assert.equal(c.address,'0xabc');
  assert.equal(c.contract,'0xdef');
  assert.equal(c.explorer,'https://voyager.online');
});

test('invalid network values fail closed to Sepolia',()=>{
  assert.equal(starknetConfig({STARK_NETWORK:'mainent'}).network,'sepolia');
});
