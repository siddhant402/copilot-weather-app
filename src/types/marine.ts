export interface MarineWeather {
    latitude: number;
    longitude: number;
    timezone: string;
    timezone_abbreviation: string;
    current_units: {
        time: string;
        interval: string;
        wave_height: string;
        sea_surface_temperature: string;
    };
    current: {
        time: string;
        interval: number;
        wave_height: number;
        sea_surface_temperature: number;
    };
}
