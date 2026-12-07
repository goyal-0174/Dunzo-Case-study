# City Engine geography and route data notes

Captured 2026-12-07 for the proposed Round 2 simulation. These sources support map geography and route shapes only; none verify Dunzo facilities, demand, costs, supplier locations or financial performance.

## Basemap and buildings

- Carto Dark Matter vector style: https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json
- The style identifies itself as “Dark Matter (Protomaps)” and serves a `protomaps` vector source using the `carto.streets/v2` tile set. The building fill layer uses source-layer `buildings`. Three-dimensional height is read from available feature properties; untagged footprints use an explicitly described visual estimate.
- Required map attribution: OpenStreetMap contributors and CARTO. Copyright reference: https://www.openstreetmap.org/copyright

## Neighbourhood geocoding

The named neighbourhood anchors were resolved with the Nominatim Search API (limit 1) using these queries:

- `Indiranagar, Bengaluru, India` — 12.9732913, 77.6404672. Query URL: https://nominatim.openstreetmap.org/search?q=Indiranagar%2C%20Bengaluru%2C%20India&format=jsonv2&limit=1
- `Koramangala, Bengaluru, India` — 12.9357366, 77.6240810. Query URL: https://nominatim.openstreetmap.org/search?q=Koramangala%2C%20Bengaluru%2C%20India&format=jsonv2&limit=1
- `HSR Layout, Bengaluru, India` — 12.9116225, 77.6388622. Query URL: https://nominatim.openstreetmap.org/search?q=HSR%20Layout%2C%20Bengaluru%2C%20India&format=jsonv2&limit=1
- `Ejipura, Bengaluru, India` — 12.9452450, 77.6274776. Query URL: https://nominatim.openstreetmap.org/search?q=Ejipura%2C%20Bengaluru%2C%20India&format=jsonv2&limit=1

The precise store pins and shared hub pin are proposed simulation placements near these real neighbourhoods, not known historical Dunzo locations. The 1.5 km circular catchments are illustrative model radii, not official boundaries.

## Road-following illustrative routes

Road geometry was requested from the OSRM public routing service with `overview=full`, `geometries=geojson`, `steps=false`, and `alternatives=false`. Endpoint template: `https://router.project-osrm.org/route/v1/driving/{origin-lon},{origin-lat};{destination-lon},{destination-lat}?overview=full&geometries=geojson&steps=false&alternatives=false`.

The resulting coordinates are stored in `route-geometry.json`. Origins/destinations and routed distances:

- Yeshwanthpur-area illustrative origin 77.5555009, 13.0176937 → proposed Ejipura hub 77.6225, 12.9426: 14,460 m.
- Whitefield-area illustrative origin 77.7579489, 12.9957428 → proposed Ejipura hub: 23,219 m.
- Proposed hub → Cluster A store 77.6408, 12.9733: 6,348 m.
- Proposed hub → Cluster B store 77.6155, 12.9346: 2,089 m.
- Proposed hub → Cluster C store 77.6465, 12.9120: 5,852 m.
- Cluster A store → illustrative in-catchment point 77.6295, 12.9780: 1,831 m.
- Cluster B store → illustrative in-catchment point 77.6090, 12.9410: 1,604 m.
- Cluster C store → illustrative in-catchment point 77.6495, 12.9070: 861 m.

These are road-network line shapes for a visual operating model. Supplier origins are illustrative neighbourhood points, not verified Reliance facilities. The road routes, simulated vehicle pace, repeated flow and all economic outputs are not Dunzo fleet observations.
