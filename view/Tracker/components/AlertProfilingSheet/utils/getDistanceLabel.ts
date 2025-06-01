export const getDistanceLabel = (distance?: number) => {
  if (distance === undefined) {
    return '--';
  }

  if (distance === 0) {
    return 'You are in a risk situation';
  }

  if (distance < 1) {
    return `You are ${(distance * 1000).toFixed(0)} m from a risk situation`;
  }
  return `You are ${distance.toFixed(2)} km from a risk situation`;
};
