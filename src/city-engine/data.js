import routeGeometry from './route-geometry.json';

export const PALETTE = {
  a: '#63d6a3',
  b: '#edb84b',
  c: '#ac91ff',
  ink: '#f4f1e9',
  muted: '#a5afa8',
};

// Neighbourhood anchors are real OSM-geocoded Bengaluru places. Every proposed Dunzo
// store/hub pin, demand figure, fixed cost and catchment below is a simulation input.
export const CLUSTERS = [
  {
    id: 'a',
    label: 'A',
    name: 'Indiranagar',
    zone: 'Bengaluru East',
    center: [77.6404672, 12.9732913],
    store: [77.6408, 12.9733],
    color: PALETTE.a,
    orders: 520,
    catchmentKm: 1.5,
    deliveryCost: 40,
  },
  {
    id: 'b',
    label: 'B',
    name: 'Koramangala',
    zone: 'Bengaluru South-East',
    center: [77.624081, 12.9357366],
    store: [77.6155, 12.9346],
    color: PALETTE.b,
    orders: 480,
    catchmentKm: 1.5,
    deliveryCost: 40,
  },
  {
    id: 'c',
    label: 'C',
    name: 'HSR Layout',
    zone: 'Bengaluru South-East',
    center: [77.6388622, 12.9116225],
    store: [77.6465, 12.912],
    color: PALETTE.c,
    orders: 430,
    catchmentKm: 1.5,
    deliveryCost: 40,
  },
];

export const HUB = {
  name: 'Ejipura',
  coordinates: routeGeometry.points.hub,
  label: 'PROPOSED CENTRAL HUB',
};

export const SUPPLIER_ORIGINS = [
  {
    id: 'north',
    name: 'Yeshwanthpur',
    coordinates: routeGeometry.points['supplier-north'],
    label: 'ILLUSTRATIVE SUPPLIER ORIGIN',
  },
  {
    id: 'east',
    name: 'Whitefield',
    coordinates: routeGeometry.points['supplier-east'],
    label: 'ILLUSTRATIVE SUPPLIER ORIGIN',
  },
];

export const ROUTE_DEFINITIONS = [
  { id: 'procurement-north', kind: 'procurement', origin: 'north', destination: 'hub', label: 'Inbound procurement · north' },
  { id: 'procurement-east', kind: 'procurement', origin: 'east', destination: 'hub', label: 'Inbound procurement · east' },
  { id: 'distribution-a', kind: 'distribution', cluster: 'a', origin: 'hub', destination: 'store-a', label: 'Hub → Cluster A' },
  { id: 'distribution-b', kind: 'distribution', cluster: 'b', origin: 'hub', destination: 'store-b', label: 'Hub → Cluster B' },
  { id: 'distribution-c', kind: 'distribution', cluster: 'c', origin: 'hub', destination: 'store-c', label: 'Hub → Cluster C' },
  { id: 'lastmile-a', kind: 'lastmile', cluster: 'a', origin: 'store-a', destination: 'customer-a', label: 'Cluster A last mile' },
  { id: 'lastmile-b', kind: 'lastmile', cluster: 'b', origin: 'store-b', destination: 'customer-b', label: 'Cluster B last mile' },
  { id: 'lastmile-c', kind: 'lastmile', cluster: 'c', origin: 'store-c', destination: 'customer-c', label: 'Cluster C last mile' },
].map((route) => ({
  ...route,
  coordinates: routeGeometry.routes[route.id].coordinates,
  distanceM: routeGeometry.routes[route.id].distance_m,
}));

export const ROUND_ONE_TARGETS = {
  averageOrderValue: 450,
  merchandiseMarginPercent: 20,
  grossProfitPerOrder: 90,
  deliveryHandlingFees: 15,
  deliveryCost: 40,
  pickingPackaging: 12,
  promotionalIncentives: 8,
  wastageShrinkage: 5,
  paymentOtherVariable: 5,
  contributionPerOrder: 35,
  breakEvenOrdersPerDay: 381,
  targetOrdersPerStorePerDay: 500,
};

export const MODEL_DEFAULTS = {
  operatingDays: 30,
  fixedMonthlyStoreCost: 400000,
  sharedMonthlyHubCost: 350000,
  catchmentRadiusKm: 1.5,
};

export function calculateStoreEconomics({ dailyOrders, contributionPerOrder, fixedMonthlyStoreCost, operatingDays = MODEL_DEFAULTS.operatingDays }) {
  const monthlyContribution = dailyOrders * contributionPerOrder * operatingDays;
  const monthlyResult = monthlyContribution - fixedMonthlyStoreCost;
  const dailyBreakEvenOrders = contributionPerOrder > 0
    ? Math.ceil(fixedMonthlyStoreCost / (contributionPerOrder * operatingDays))
    : null;

  return { monthlyContribution, monthlyResult, dailyBreakEvenOrders };
}

export function calculateNetworkEconomics({ ordersByCluster, contributionPerOrder, fixedMonthlyStoreCost, sharedMonthlyHubCost = MODEL_DEFAULTS.sharedMonthlyHubCost, operatingDays = MODEL_DEFAULTS.operatingDays }) {
  const totalOrders = Object.values(ordersByCluster).reduce((sum, orders) => sum + orders, 0);
  const variableContribution = totalOrders * contributionPerOrder * operatingDays;
  const storeFixedCosts = CLUSTERS.length * fixedMonthlyStoreCost;
  const monthlyResult = variableContribution - storeFixedCosts - sharedMonthlyHubCost;

  return { totalOrders, variableContribution, storeFixedCosts, sharedMonthlyHubCost, monthlyResult };
}

export function formatRupees(value, { compact = false, showSign = false } = {}) {
  const rounded = Math.round(value);
  const sign = showSign && rounded > 0 ? '+' : rounded < 0 ? '−' : '';
  const absolute = Math.abs(rounded);
  if (compact && absolute >= 100000) {
    const lakhs = absolute / 100000;
    return `${sign}₹${lakhs.toFixed(lakhs < 10 ? 2 : 1)}L`;
  }
  return `${sign}₹${absolute.toLocaleString('en-IN')}`;
}

export function makeCircle([longitude, latitude], radiusKm, steps = 72) {
  const earthRadiusKm = 6371.0088;
  const angularDistance = radiusKm / earthRadiusKm;
  const latitudeRadians = (latitude * Math.PI) / 180;
  const longitudeRadians = (longitude * Math.PI) / 180;
  const coordinates = [];

  for (let index = 0; index <= steps; index += 1) {
    const bearing = (2 * Math.PI * index) / steps;
    const targetLatitude = Math.asin(
      Math.sin(latitudeRadians) * Math.cos(angularDistance)
      + Math.cos(latitudeRadians) * Math.sin(angularDistance) * Math.cos(bearing),
    );
    const targetLongitude = longitudeRadians + Math.atan2(
      Math.sin(bearing) * Math.sin(angularDistance) * Math.cos(latitudeRadians),
      Math.cos(angularDistance) - Math.sin(latitudeRadians) * Math.sin(targetLatitude),
    );
    coordinates.push([(targetLongitude * 180) / Math.PI, (targetLatitude * 180) / Math.PI]);
  }

  return {
    type: 'Feature',
    properties: { cluster: CLUSTERS.find((cluster) => cluster.store[0] === longitude && cluster.store[1] === latitude)?.id },
    geometry: { type: 'Polygon', coordinates: [coordinates] },
  };
}
