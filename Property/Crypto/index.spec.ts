import { authly } from "../../index"

describe("PropertyCrypto", () => {
	const crypto = authly.Property.Crypto.create("secret", "encrypted", "things.encrypted")
	it("handles missing payload and properties", async () => {
		expect(await crypto.apply(undefined)).toBeUndefined()
		expect(await crypto.reverse(undefined)).toBeUndefined()
		expect(await crypto.apply({ iss: "issuer", iat: 123456789 })).toEqual({ iss: "issuer", iat: 123456789 })
		expect(await authly.Property.Crypto.create(undefined, "encrypted")?.apply({ encrypted: "value" })).toEqual({})
	})
	it("encrypt", async () => {
		const encrypted = await crypto.apply({
			iss: "issuer",
			iat: 123456789,
			encrypted: { property: "value", number: 1337 }
		})
		expect(encrypted).toEqual({
			iss: "issuer",
			iat: 123456789,
			encrypted: "f9VCdpkeKUbv6pEG_-2AXqZczVPCUp1ykC5oV7Ptz_xd3w"
		})
	})
	it("decrypt", async () => {
		const decrypted = await crypto.reverse({
			iss: "issuer",
			iat: 123456789,
			encrypted: "f9VCdpkeKUbv6pEG_-2AXqZczVPCUp1ykC5oV7Ptz_xd3w"
		})
		expect(decrypted).toEqual({ iss: "issuer", iat: 123456789, encrypted: { property: "value", number: 1337 } })
	})
	it("deep encrypt", async () => {
		const encrypted = await crypto.apply({
			iss: "issuer",
			iat: 123456789,
			things: { public: "nothing to hide", encrypted: { property: "value", number: 1337 } }
		})
		expect(encrypted).toEqual({
			iss: "issuer",
			iat: 123456789,
			things: { public: "nothing to hide", encrypted: "IwVZ3J9-bOpO1-9llM3GQRmjR4pL1xkYhqLoQ_We6H9ilg" }
		})
	})
	it("deep decrypt", async () => {
		const decrypted = await crypto.reverse({
			iss: "issuer",
			iat: 123456789,
			things: { public: "nothing to hide", encrypted: "IwVZ3J9-bOpO1-9llM3GQRmjR4pL1xkYhqLoQ_We6H9ilg" }
		})
		expect(decrypted).toEqual({
			iss: "issuer",
			iat: 123456789,
			things: { public: "nothing to hide", encrypted: { property: "value", number: 1337 } }
		})
	})
})
