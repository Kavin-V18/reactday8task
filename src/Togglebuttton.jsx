
import { useToggle } from './Customhook';

 export function ToggleButton() {
  const [isOn, toggle] = useToggle(false);

  return (
    <button onClick={toggle}>
      Status: {isOn ? 'ON' : 'OFF'}
    </button>
  );
}
