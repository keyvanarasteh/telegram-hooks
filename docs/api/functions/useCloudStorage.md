[**@tgstack/telegram-hooks**](../README.md)

***

[@tgstack/telegram-hooks](../README.md) / useCloudStorage

# Function: useCloudStorage()

> **useCloudStorage**(): `object`

Defined in: [cloud-storage.svelte.ts:15](https://github.com/keyvanarasteh/telegram-hooks/blob/master/src/cloud-storage.svelte.ts#L15)

## Returns

`object`

### getItem

> **getItem**: (`key`) => `Promise`\<`string` \| `null`\>

#### Parameters

##### key

`string`

#### Returns

`Promise`\<`string` \| `null`\>

### getKeys

> **getKeys**: () => `Promise`\<`string`[]\>

#### Returns

`Promise`\<`string`[]\>

### removeItem

> **removeItem**: (`key`) => `Promise`\<`boolean`\>

#### Parameters

##### key

`string`

#### Returns

`Promise`\<`boolean`\>

### removeItems

> **removeItems**: (`keys`) => `Promise`\<`boolean`\>

#### Parameters

##### keys

`string`[]

#### Returns

`Promise`\<`boolean`\>

### setItem

> **setItem**: (`key`, `value`) => `Promise`\<`boolean`\>

#### Parameters

##### key

`string`

##### value

`string`

#### Returns

`Promise`\<`boolean`\>

### supported

> **supported**: `boolean`

### error

#### Get Signature

> **get** **error**(): `any`

##### Returns

`any`

### loading

#### Get Signature

> **get** **loading**(): `any`

##### Returns

`any`
