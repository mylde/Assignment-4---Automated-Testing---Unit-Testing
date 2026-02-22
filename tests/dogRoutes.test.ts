import { describe, expect, test, vi, it} from 'vitest';
import {getDogImage } from '../controllers/dogController';

describe('getDogImage', () => {
    it('fetches a random dog image with success', () => {
        const mockApiResponse = {
            success: true,
            data: {
            imageUrl: "https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg",           
            status: "success"
        }
    }
})
})