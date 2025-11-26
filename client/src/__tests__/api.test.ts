import { describe, it, expect, beforeEach, vi } from 'vitest';
import { farmsAPI, fieldsAPI, satelliteAPI, ndviAPI, weatherAPI } from '@/lib/api';

// Mock fetch globally
global.fetch = vi.fn();

describe('API Service - Unit Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('farmsAPI', () => {
    it('getAll should fetch all farms', async () => {
      const mockFarms = [
        { id: 1, name: 'مزرعة الأمل', owner_name: 'أحمد' },
        { id: 2, name: 'مزرعة النور', owner_name: 'محمد' },
      ];

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockFarms,
      });

      const result = await farmsAPI.getAll();
      
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/farms/'),
        expect.objectContaining({
          headers: expect.objectContaining({
            'Content-Type': 'application/json',
          }),
        })
      );
      expect(result).toEqual(mockFarms);
    });

    it('create should post new farm', async () => {
      const newFarm = { name: 'مزرعة جديدة', owner_name: 'علي' };
      const mockResponse = { id: 3, ...newFarm };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await farmsAPI.create(newFarm);
      
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/farms/'),
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(newFarm),
        })
      );
      expect(result).toEqual(mockResponse);
    });

    it('should throw ApiError on failed request', async () => {
      (global.fetch as any).mockResolvedValueOnce({
        ok: false,
        status: 404,
        json: async () => ({ detail: 'Not found' }),
      });

      await expect(farmsAPI.getAll()).rejects.toThrow('Not found');
    });
  });

  describe('fieldsAPI', () => {
    it('getAll should fetch all fields', async () => {
      const mockFields = [
        { id: 1, name: 'حقل 1', area_ha: 10.5 },
        { id: 2, name: 'حقل 2', area_ha: 15.2 },
      ];

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockFields,
      });

      const result = await fieldsAPI.getAll();
      
      expect(result).toEqual(mockFields);
    });

    it('getAll should filter by farm_id when provided', async () => {
      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      });

      await fieldsAPI.getAll(5);
      
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('?farm_id=5'),
        expect.any(Object)
      );
    });

    it('getById should fetch specific field', async () => {
      const mockField = { id: 1, name: 'حقل 1', area_ha: 10.5 };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockField,
      });

      const result = await fieldsAPI.getById(1);
      
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/fields/1'),
        expect.any(Object)
      );
      expect(result).toEqual(mockField);
    });
  });

  describe('satelliteAPI', () => {
    it('fetch should request satellite images', async () => {
      const mockResponse = { task_id: 'abc123', status: 'pending' };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await satelliteAPI.fetch(1);
      
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/satellite/images/fetch'),
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify({ field_id: 1 }),
        })
      );
      expect(result).toEqual(mockResponse);
    });

    it('getImages should fetch images for field', async () => {
      const mockImages = [
        { id: 1, captured_at: '2024-01-01', cloud_percent: 5 },
      ];

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockImages,
      });

      const result = await satelliteAPI.getImages(1);
      
      expect(result).toEqual(mockImages);
    });
  });

  describe('ndviAPI', () => {
    it('process should request NDVI processing', async () => {
      const mockResponse = { task_id: 'xyz789', status: 'processing' };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await ndviAPI.process(1);
      
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/satellite/ndvi/process'),
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify({ image_id: 1 }),
        })
      );
      expect(result).toEqual(mockResponse);
    });

    it('getResults should fetch NDVI results', async () => {
      const mockResults = [
        { id: 1, mean_ndvi: 0.65, min_ndvi: 0.2, max_ndvi: 0.9 },
      ];

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResults,
      });

      const result = await ndviAPI.getResults(1);
      
      expect(result).toEqual(mockResults);
    });

    it('getTileUrl should return correct tile URL', () => {
      const url = ndviAPI.getTileUrl(1, 10, 512, 256);
      expect(url).toContain('/satellite/ndvi/tiles/1/10/512/256.png');
    });

    it('getLegendUrl should return legend URL', () => {
      const url = ndviAPI.getLegendUrl();
      expect(url).toContain('/satellite/ndvi/legend.png');
    });
  });

  describe('weatherAPI', () => {
    it('getCurrent should fetch current weather', async () => {
      const mockWeather = {
        temperature: 25,
        humidity: 60,
        wind_speed: 10,
        precipitation: 0,
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockWeather,
      });

      const result = await weatherAPI.getCurrent(24.7, 46.6);
      
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('lat=24.7&lon=46.6'),
        expect.any(Object)
      );
      expect(result).toEqual(mockWeather);
    });
  });

  describe('Error Handling', () => {
    it('should handle network errors', async () => {
      (global.fetch as any).mockRejectedValueOnce(new Error('Network error'));

      await expect(farmsAPI.getAll()).rejects.toThrow('فشل الاتصال بالخادم');
    });

    it('should handle server errors with custom messages', async () => {
      (global.fetch as any).mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => ({ detail: 'خطأ في الخادم' }),
      });

      await expect(farmsAPI.getAll()).rejects.toThrow('خطأ في الخادم');
    });

    it('should handle malformed error responses', async () => {
      (global.fetch as any).mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => { throw new Error('Invalid JSON'); },
      });

      await expect(farmsAPI.getAll()).rejects.toThrow('حدث خطأ في الخادم');
    });
  });
});
