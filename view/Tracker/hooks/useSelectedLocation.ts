import { useMemo, useState } from 'react';
import { LatLng } from 'react-native-maps';

import { useAlerts } from './useAlerts';

import { Tables } from '~/lib/database.types';

const getDistance = (point1: LatLng, point2: LatLng) => {
  const R = 6371; // Radius of the earth in km
  const dLat = (point2.latitude - point1.latitude) * (Math.PI / 180);
  const dLon = (point2.longitude - point1.longitude) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(point1.latitude * (Math.PI / 180)) *
      Math.cos(point2.latitude * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

type Alert = Tables<'alert'> & { coordinates: LatLng };

export const useSelectedLocation = () => {
  const [selectedLocation, setSelectedLocation] = useState<LatLng>();

  const { alerts } = useAlerts();

  const alertsWithDistance = useMemo(() => {
    if (!selectedLocation) return [];
    return (
      alerts?.map((alert) => {
        const alertCoordinates = alert.coordinates as LatLng;
        return { ...alert, distance: getDistance(selectedLocation, alertCoordinates) };
      }) ?? []
    );
  }, [alerts, selectedLocation]);

  const sortedAlerts = useMemo(() => {
    return alertsWithDistance.sort((a, b) => a.distance - b.distance);
  }, [alertsWithDistance]);

  const nearestDangerZone = sortedAlerts[0];
  const distanceFromDangerZone = nearestDangerZone?.distance;

  const dangerLocation: Alert | undefined = useMemo(() => {
    if (!nearestDangerZone) return undefined;
    return { ...nearestDangerZone, coordinates: nearestDangerZone.coordinates as LatLng };
  }, [nearestDangerZone]);

  return {
    selectedLocation,
    setSelectedLocation,
    distanceFromDangerZone,
    dangerLocation,
  };
};
