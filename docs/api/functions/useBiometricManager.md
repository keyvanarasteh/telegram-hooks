[**@tgstack/telegram-hooks**](../README.md)

***

[@tgstack/telegram-hooks](../README.md) / useBiometricManager

# Function: useBiometricManager()

> **useBiometricManager**(): `object`

Defined in: [biometric.svelte.ts:47](https://github.com/keyvanarasteh/telegram-hooks/blob/master/src/biometric.svelte.ts#L47)

## Returns

### supported

> **supported**: `boolean`

### biometricType

#### Get Signature

> **get** **biometricType**(): `any`

##### Returns

`any`

### deviceId

#### Get Signature

> **get** **deviceId**(): `any`

##### Returns

`any`

### isAccessGranted

#### Get Signature

> **get** **isAccessGranted**(): `any`

##### Returns

`any`

### isAccessRequested

#### Get Signature

> **get** **isAccessRequested**(): `any`

##### Returns

`any`

### isBiometricAvailable

#### Get Signature

> **get** **isBiometricAvailable**(): `any`

##### Returns

`any`

### isBiometricTokenSaved

#### Get Signature

> **get** **isBiometricTokenSaved**(): `any`

##### Returns

`any`

### isInited

#### Get Signature

> **get** **isInited**(): `any`

##### Returns

`any`

### authenticate()

> **authenticate**(`reason?`): `Promise`\<\{ `success`: `boolean`; `token?`: `string`; \}\>

#### Parameters

##### reason?

`string`

#### Returns

`Promise`\<\{ `success`: `boolean`; `token?`: `string`; \}\>

### init()

> **init**(): `Promise`\<`boolean`\>

Resolves false when unsupported (the source called back immediately instead).

#### Returns

`Promise`\<`boolean`\>

### openSettings()

> **openSettings**(): `void`

#### Returns

`void`

### requestAccess()

> **requestAccess**(`reason?`): `Promise`\<`boolean`\>

#### Parameters

##### reason?

`string`

#### Returns

`Promise`\<`boolean`\>

### updateBiometricToken()

> **updateBiometricToken**(`token`): `Promise`\<`boolean`\>

#### Parameters

##### token

`string`

#### Returns

`Promise`\<`boolean`\>
