// tests/ad.test.ts
import { getAds } from '../src/services/adService';

test('should return ads array', async () => {
  const ads = await getAds();
  expect(Array.isArray(ads)).toBe(true);
});
