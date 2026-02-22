import { describe, it, expect } from 'vitest';
import { getRandomDogImage } from '../services/dogService';

describe('getRandomDogImage', () => {
    it('fetches a random dog image with success', () => {
        const mockApiResponse = {
            message: "https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg",
            status: "success"
        }
    })
})

it('throws when API returns 500', async () => {
  global.fetch = vi.fn().mockResolvedValue({
    ok: false,
    status: 500,
  } as any);

  await expect(getRandomDogImage()).rejects.toThrow(
    'Failed to fetch dog image: Dog API returned status 500'
  );
});