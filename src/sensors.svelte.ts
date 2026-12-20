/**
 * useInertialSensors — Accelerometer + Gyroscope start/stop with polled
 * reactive readings (Bot API 8.0+).
 *
 * Ported from KadenWood/TelegramMiniApp
 * `src/telegram/hooks/useInertialSensors.ts`. The source polled with
 * setInterval instead of listening to `accelerometerChanged`/`gyroscopeChanged`
 * — polling is kept so it works on every client that has the sensors, but the
 * intervals now start/stop reactively with the sensors.
 */
import { getWebApp, type TelegramInertialSensor } from "@tgstack/telegram-client/types";
import { hookSupported } from "./internal.ts";

export interface InertialVector {
  x: number;
  y: number;
  z: number;
}

/** Parity with the source hook's default poll rate. */
const POLL_MS = 500;

function vector(sensor: TelegramInertialSensor): InertialVector {
  return { x: sensor.x ?? 0, y: sensor.y ?? 0, z: sensor.z ?? 0 };
}

interface SensorState {
  started: boolean;
  data: InertialVector | null;
}

export function useInertialSensors() {
  const accelerometerSupported = hookSupported("accelerometer", (app) => app.Accelerometer);
  const gyroscopeSupported = hookSupported("gyroscope", (app) => app.Gyroscope);

  const acc = $state<SensorState>({ started: false, data: null });
  const gyro = $state<SensorState>({ started: false, data: null });

  $effect(() => {
    const app = getWebApp();
    if (!app) return;
    const timers: ReturnType<typeof setInterval>[] = [];
    if (acc.started && app.Accelerometer) {
      timers.push(setInterval(() => {
        acc.data = vector(app.Accelerometer!);
      }, POLL_MS));
    }
    if (gyro.started && app.Gyroscope) {
      timers.push(setInterval(() => {
        gyro.data = vector(app.Gyroscope!);
      }, POLL_MS));
    }
    return () => timers.forEach(clearInterval);
  });

  function startSensor(sensor: TelegramInertialSensor | undefined, state: SensorState, params: { refresh_rate?: number }): Promise<boolean> {
    if (!sensor) return Promise.resolve(false);
    return new Promise((resolve) => {
      sensor.start(params, (ok) => {
        state.started = ok === true;
        state.data = ok === true ? vector(sensor) : null;
        resolve(ok === true);
      });
    });
  }

  function stopSensor(sensor: TelegramInertialSensor | undefined, state: SensorState): Promise<boolean> {
    if (!sensor) return Promise.resolve(false);
    return new Promise((resolve) => {
      sensor.stop((ok) => {
        if (ok === true) {
          state.started = false;
          state.data = null;
        }
        resolve(ok === true);
      });
    });
  }

  const startAccelerometer = (params: { refresh_rate?: number } = {}) => startSensor(getWebApp()?.Accelerometer, acc, params);
  const stopAccelerometer = () => stopSensor(getWebApp()?.Accelerometer, acc);
  const startGyroscope = (params: { refresh_rate?: number } = {}) => startSensor(getWebApp()?.Gyroscope, gyro, params);
  const stopGyroscope = () => stopSensor(getWebApp()?.Gyroscope, gyro);

  return {
    accelerometerSupported,
    gyroscopeSupported,
    get accelerometer() {
      return acc.data;
    },
    get gyroscope() {
      return gyro.data;
    },
    get isAccelerometerStarted() {
      return acc.started;
    },
    get isGyroscopeStarted() {
      return gyro.started;
    },
    startAccelerometer,
    stopAccelerometer,
    startGyroscope,
    stopGyroscope,
  };
}
