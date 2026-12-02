import PhoneIcon from '@/icons/generated/PhoneIcon';
import type { DeviceView } from '../account.types';
import styles from '../account.module.css';

export function DeviceList({
  devices,
  highlightedId,
  onRemove,
  pending = false,
}: {
  devices: DeviceView[];
  highlightedId?: string | null;
  onRemove: (device: DeviceView, trigger: HTMLButtonElement) => void;
  pending?: boolean;
}) {
  return (
    <ul className={styles.deviceList}>
      {devices.map((device) => (
        <li
          key={device.id}
          data-highlighted={device.id === highlightedId || undefined}
        >
          <span className={styles.iconBox}>
            <PhoneIcon />
          </span>
          <div>
            <strong>{device.name}</strong>
            <p>{device.detail}</p>
          </div>
          <button
            className={styles.textButton}
            type="button"
            disabled={pending}
            aria-label={'Remove ' + device.name}
            onClick={(event) => onRemove(device, event.currentTarget)}
          >
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
}
