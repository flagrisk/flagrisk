import React, { useState } from 'react';

import { AlarmActivatedView } from './AlarmActivatedView';
import { AlarmMainView } from './AlarmMainView';

export const AlarmView = () => {
  const [isAlarmActivated, setIsAlarmActivated] = useState(false);

  const handleAlarmActivated = () => {
    setIsAlarmActivated(true);
  };

  const handleDeactivate = () => {
    setIsAlarmActivated(false);
  };

  return (
    <>
      <AlarmMainView onAlarmActivated={handleAlarmActivated} />
      <AlarmActivatedView visible={isAlarmActivated} onDeactivate={handleDeactivate} />
    </>
  );
};
