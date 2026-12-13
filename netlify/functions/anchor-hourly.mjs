// Scheduled every hour: publishes finished batches of sealed receipts to Starknet.
import { runAnchor } from './api.mjs';

export default async () => {
  try {
    const r = await runAnchor();
    console.log(JSON.stringify(r));
  } catch (e) {
    console.error('anchoring failed', e);
  }
};

export const config = { schedule: '5 * * * *' };
