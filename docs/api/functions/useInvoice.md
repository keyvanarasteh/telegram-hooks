[**@tgstack/telegram-hooks**](../README.md)

***

[@tgstack/telegram-hooks](../README.md) / useInvoice

# Function: useInvoice()

> **useInvoice**(): `object`

Defined in: [invoice.svelte.ts:12](https://github.com/keyvanarasteh/telegram-hooks/blob/master/src/invoice.svelte.ts#L12)

## Returns

### openInvoice

> **openInvoice**: (`params`) => `Promise`\<`InvoiceStatus` \| `null`\>

Resolves the final status; null when there was no URL/slug or no WebApp.

#### Parameters

##### params

###### slug?

`string`

###### url?

`string`

#### Returns

`Promise`\<`InvoiceStatus` \| `null`\>

### supported

> **supported**: `boolean`

### lastStatus

#### Get Signature

> **get** **lastStatus**(): `any`

##### Returns

`any`

### open

#### Get Signature

> **get** **open**(): `any`

##### Returns

`any`
