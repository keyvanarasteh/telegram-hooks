[**@tgstack/telegram-hooks**](../README.md)

***

[@tgstack/telegram-hooks](../README.md) / useInertialSensors

# Function: useInertialSensors()

> **useInertialSensors**(): `object`

Defined in: [sensors.svelte.ts:32](https://github.com/keyvanarasteh/telegram-hooks/blob/master/src/sensors.svelte.ts#L32)

## Returns

`object`

### accelerometerSupported

> **accelerometerSupported**: `boolean`

### gyroscopeSupported

> **gyroscopeSupported**: `boolean`

### startAccelerometer

> **startAccelerometer**: (`params`) => `Promise`\<`boolean`\>

#### Parameters

##### params?

###### refresh_rate?

`number`

#### Returns

`Promise`\<`boolean`\>

### startGyroscope

> **startGyroscope**: (`params`) => `Promise`\<`boolean`\>

#### Parameters

##### params?

###### refresh_rate?

`number`

#### Returns

`Promise`\<`boolean`\>

### stopAccelerometer

> **stopAccelerometer**: () => `Promise`\<`boolean`\>

#### Returns

`Promise`\<`boolean`\>

### stopGyroscope

> **stopGyroscope**: () => `Promise`\<`boolean`\>

#### Returns

`Promise`\<`boolean`\>

### accelerometer

#### Get Signature

> **get** **accelerometer**(): `any`

##### Returns

`any`

### gyroscope

#### Get Signature

> **get** **gyroscope**(): `any`

##### Returns

`any`

### isAccelerometerStarted

#### Get Signature

> **get** **isAccelerometerStarted**(): `any`

##### Returns

`any`

### isGyroscopeStarted

#### Get Signature

> **get** **isGyroscopeStarted**(): `any`

##### Returns

`any`
