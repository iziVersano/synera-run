// BEFORE
// import crypto from 'crypto';
// export function computeWeakEtag(payload: any) {
//   const json = JSON.stringify(payload);
//   const sha = crypto.createHash('sha1').update(json).digest('hex');
//   return `W/"${sha}"`;
// }

// AFTER
import { createHash } from 'crypto';

export function computeWeakEtag(payload: unknown) {
  const json = JSON.stringify(payload);
  const sha = createHash('sha1').update(json).digest('hex');
  return `W/"${sha}"`;
}
