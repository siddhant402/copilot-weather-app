"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import type { LocationResult } from "@/types/geocoding";
import type { MarineWeather } from "@/types/marine";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [locations, setLocations] = useState<LocationResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<LocationResult | null>(null);
  const [marineData, setMarineData] = useState<MarineWeather | null>(null);
  const [isLoadingMarine, setIsLoadingMarine] = useState(false);

  const searchLocations = async () => {
    if (!searchQuery.trim()) return;
    
    setIsLoading(true);
    setSelectedLocation(null);
    setMarineData(null);
    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          searchQuery
        )}&count=10&language=en&format=json`
      );
      const data = await response.json();
      setLocations(data.results || []);
    } catch (error) {
      console.error("Error fetching locations:", error);
      setLocations([]);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchMarineData = async (location: LocationResult) => {
    setIsLoadingMarine(true);
    try {
      const response = await fetch(
        `https://marine-api.open-meteo.com/v1/marine?latitude=${location.latitude}&longitude=${location.longitude}&current=wave_height,sea_surface_temperature`
      );
      const data = await response.json();
      setMarineData(data);
      setSelectedLocation(location);
    } catch (error) {
      console.error("Error fetching marine data:", error);
      setMarineData(null);
    } finally {
      setIsLoadingMarine(false);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <main className="max-w-2xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Marine Weather Search</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Input
                type="text"
                placeholder="Enter a coastal city name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && searchLocations()}
              />
            </div>
          </CardContent>
        </Card>

        {selectedLocation && (
          <Card>
            <CardHeader>
              <CardTitle>Marine Weather for {selectedLocation.name}</CardTitle>
            </CardHeader>
            <CardContent>
              {marineData && (
                marineData.current.wave_height === null && 
                marineData.current.sea_surface_temperature === null ? (
                  <div className="p-4 text-center">
                    <p className="text-muted-foreground">No marine weather data available for this location. Please try a coastal city.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      {marineData.current.wave_height !== null && (
                        <div className="p-4 rounded-lg border">
                          <h3 className="text-sm font-medium text-muted-foreground">Wave Height</h3>
                          <p className="text-2xl font-bold">{marineData.current.wave_height} {marineData.current_units.wave_height}</p>
                        </div>
                      )}
                      {marineData.current.sea_surface_temperature !== null && (
                        <div className="p-4 rounded-lg border">
                          <h3 className="text-sm font-medium text-muted-foreground">Sea Temperature</h3>
                          <p className="text-2xl font-bold">{marineData.current.sea_surface_temperature} {marineData.current_units.sea_surface_temperature}</p>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Last updated: {new Date(marineData.current.time).toLocaleString()}
                    </p>
                  </div>
                )
              )}
            </CardContent>
          </Card>
        )}

        {isLoading || isLoadingMarine ? (
          <Card>
            <CardContent className="p-4">
              <p>Loading...</p>
            </CardContent>
          </Card>
        ) : locations.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>Search Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {locations.map((location) => (
                  <div
                    key={`${location.latitude}-${location.longitude}`}
                    className="p-4 rounded-lg border hover:bg-accent cursor-pointer"
                    onClick={() => fetchMarineData(location)}
                  >
                    <h3 className="font-semibold">{location.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {location.admin1 ? `${location.admin1}, ` : ""}
                      {location.country}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Coordinates: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : null}
      </main>
    </div>
  );
}
