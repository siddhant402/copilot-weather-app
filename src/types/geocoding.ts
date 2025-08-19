export interface LocationResult {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    country: string;
    admin1?: string;
    timezone: string;
}

export interface GeocodingResponse {
    results?: LocationResult[];
    generationtime_ms: number;
}
