// API Service for Sahool Backend Communication

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'حدث خطأ في الخادم' }));
      throw new ApiError(response.status, error.detail || 'حدث خطأ غير متوقع');
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(0, 'فشل الاتصال بالخادم');
  }
}

// Farms API
export const farmsAPI = {
  getAll: () => fetchAPI<any[]>('/farms/'),
  create: (data: { name: string; owner_name?: string; location?: string }) =>
    fetchAPI<any>('/farms/', { method: 'POST', body: JSON.stringify(data) }),
};

// Fields API
export const fieldsAPI = {
  getAll: (farmId?: number) => {
    const params = farmId ? `?farm_id=${farmId}` : '';
    return fetchAPI<any[]>(`/fields/${params}`);
  },
  getById: (id: number) => fetchAPI<any>(`/fields/${id}`),
  create: (data: { name: string; boundary: any; area_ha?: number; farm_id?: number }) =>
    fetchAPI<any>('/fields/', { method: 'POST', body: JSON.stringify(data) }),
};

// Satellite Images API
export const satelliteAPI = {
  fetch: (fieldId: number) =>
    fetchAPI<any>('/satellite/images/fetch', {
      method: 'POST',
      body: JSON.stringify({ field_id: fieldId }),
    }),
  getImages: (fieldId: number) =>
    fetchAPI<any[]>(`/satellite/images/?field_id=${fieldId}`),
};

// NDVI API
export const ndviAPI = {
  process: (imageId: number) =>
    fetchAPI<any>('/satellite/ndvi/process', {
      method: 'POST',
      body: JSON.stringify({ image_id: imageId }),
    }),
  getResults: (fieldId: number) =>
    fetchAPI<any[]>(`/satellite/ndvi/?field_id=${fieldId}`),
  getResult: (resultId: number) =>
    fetchAPI<any>(`/satellite/ndvi/${resultId}`),
  getTimeline: (fieldId: number) =>
    fetchAPI<any[]>(`/satellite/ndvi/timeline?field_id=${fieldId}`),
  getTileUrl: (resultId: number, z: number, x: number, y: number) =>
    `${API_BASE_URL}/satellite/ndvi/tiles/${resultId}/${z}/${x}/${y}.png`,
  getLegendUrl: () => `${API_BASE_URL}/satellite/ndvi/legend.png`,
};

// Change Detection API
export const changeDetectionAPI = {
  process: (fieldId: number, oldNdviId: number, newNdviId: number) =>
    fetchAPI<any>('/satellite/change/process', {
      method: 'POST',
      body: JSON.stringify({ field_id: fieldId, old_ndvi_id: oldNdviId, new_ndvi_id: newNdviId }),
    }),
  getResults: (fieldId: number) =>
    fetchAPI<any[]>(`/satellite/change/?field_id=${fieldId}`),
};

// Alerts API
export const alertsAPI = {
  getAll: (fieldId: number) =>
    fetchAPI<any[]>(`/alerts/?field_id=${fieldId}`),
};

// Weather API
export const weatherAPI = {
  getCurrent: (lat: number, lon: number) =>
    fetchAPI<any>(`/weather/current?lat=${lat}&lon=${lon}`),
  getDaily: (lat: number, lon: number) =>
    fetchAPI<any>(`/weather/daily?lat=${lat}&lon=${lon}`),
  getHistory: (lat: number, lon: number, startDate: string, endDate: string) =>
    fetchAPI<any>(`/weather/history?lat=${lat}&lon=${lon}&start_date=${startDate}&end_date=${endDate}`),
};

// Reports API
export const reportsAPI = {
  getWeekly: (fieldId: number) =>
    fetchAPI<any>(`/reports/weekly?field_id=${fieldId}`),
};

export { ApiError };
