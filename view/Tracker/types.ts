import { LatLng } from 'react-native-maps';

import { Tables } from '~/lib/database.types';

export type Alert = Tables<'alert'> & { coordinates: LatLng };
