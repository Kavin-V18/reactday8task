

import { useState, useCallback } from 'react';


export const useToggle = (defaultValue = false) => {
  const [status, setStatus] = useState(defaultValue);


  const toggleStatus = useCallback(() => {
    setStatus((prevStatus) => !prevStatus);
  }, []);

  return [status, toggleStatus];
};
