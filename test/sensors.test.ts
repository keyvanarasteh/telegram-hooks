// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { useInertialSensors } from "../src/sensors.svelte.ts";
import { disposeHooks, fakeSensor, installFakeWebApp, removeFakeWebApp, spawnHook } from "./helpers";

afterEach(() => {
  disposeHooks();
  removeFakeWebApp();
  vi.useRealTimers();
});

describe("useInertialSensors", () => {
  it("starts the accelerometer, polls readings, stops cleanly", async () => {
    const acc = fakeSensor();
    acc.x = 0.5;
    acc.y = -0.25;
    acc.z = 9.8;
    installFakeWebApp({ Accelerometer: acc });
    const sensors = await spawnHook(() => useInertialSensors()); // real timers: initial effects settled

    vi.useFakeTimers();
    expect(await sensors.startAccelerometer({ refresh_rate: 2 })).toBe(true);
    expect(sensors.isAccelerometerStarted).toBe(true);
    expect(acc.startCalls[0]?.[0]).toEqual({ refresh_rate: 2 });

    await vi.advanceTimersByTimeAsync(0); // polling effect reacts to `started`
    await vi.advanceTimersByTimeAsync(500);
    expect(sensors.accelerometer).toEqual({ x: 0.5, y: -0.25, z: 9.8 });

    acc.x = 1.5;
    await vi.advanceTimersByTimeAsync(500);
    expect(sensors.accelerometer?.x).toBe(1.5);

    expect(await sensors.stopAccelerometer()).toBe(true);
    await vi.advanceTimersByTimeAsync(0); // effect re-run clears the interval
    expect(sensors.isAccelerometerStarted).toBe(false);
    expect(sensors.accelerometer).toBeNull();

    acc.x = 99;
    await vi.advanceTimersByTimeAsync(1500);
    expect(sensors.accelerometer).toBeNull(); // polling stopped
  });

  it("polls the gyroscope the same way", async () => {
    const gyro = fakeSensor();
    gyro.z = 0.1;
    installFakeWebApp({ Gyroscope: gyro });
    const sensors = await spawnHook(() => useInertialSensors());

    vi.useFakeTimers();
    expect(await sensors.startGyroscope()).toBe(true);
    await vi.advanceTimersByTimeAsync(0);
    await vi.advanceTimersByTimeAsync(500);
    expect(sensors.gyroscope).toEqual({ x: 0, y: 0, z: 0.1 });

    expect(await sensors.stopGyroscope()).toBe(true);
    expect(sensors.gyroscope).toBeNull();
  });

  it("resolves false when a sensor is missing", async () => {
    installFakeWebApp(); // no Accelerometer/Gyroscope objects
    const sensors = await spawnHook(() => useInertialSensors());
    expect(sensors.accelerometerSupported).toBe(false);
    expect(sensors.gyroscopeSupported).toBe(false);
    expect(await sensors.startAccelerometer()).toBe(false);
    expect(await sensors.startGyroscope()).toBe(false);
    expect(await sensors.stopAccelerometer()).toBe(false);
    expect(await sensors.stopGyroscope()).toBe(false);
  });

  it("degrades outside Telegram", async () => {
    const sensors = await spawnHook(() => useInertialSensors());
    expect(await sensors.startAccelerometer()).toBe(false);
    expect(sensors.accelerometer).toBeNull();
    expect(sensors.gyroscope).toBeNull();
  });
});
