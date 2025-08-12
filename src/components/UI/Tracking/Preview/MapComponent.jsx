import React, { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const Map = () => {
  const mapContainerRef = useRef(null);

  useEffect(() => {
    // Initialize the map
    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: 'https://demotiles.maplibre.org/style.json', // MapLibre tile style
      center: [0, 20], // Initial center (Pakistan region)
      zoom: 1,
    });

    // Add navigation controls
    map.addControl(new maplibregl.NavigationControl());

    // Define coordinates for Pakistan and USA
    const pakistanCoordinates = [69.3451, 30.3753]; // Longitude, Latitude for Pakistan
    const usaCoordinates = [-95.7129, 37.0902]; // Longitude, Latitude for USA

    // Add markers for Pakistan and USA
    new maplibregl.Marker({ color: 'green' })
      .setLngLat(pakistanCoordinates)
      .setPopup(new maplibregl.Popup().setText('Pakistan'))
      .addTo(map);

    new maplibregl.Marker({ color: 'blue' })
      .setLngLat(usaCoordinates)
      .setPopup(new maplibregl.Popup().setText('USA'))
      .addTo(map);

    // Draw a line between Pakistan and USA
    map.on('load', () => {
      map.addSource('route', {
        type: 'geojson',
        data: {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [pakistanCoordinates, usaCoordinates],
          },
        },
      });

      map.addLayer({
        id: 'route-line',
        type: 'line',
        source: 'route',
        layout: {
          'line-join': 'round',
          'line-cap': 'round',
        },
        paint: {
          'line-color': '#ff0000',
          'line-width': 4,
        },
      });
    });

    return () => map.remove();
  }, []);

  return <div ref={mapContainerRef} style={{ width: '100%', height: '400px' }} />;
};

export default Map;