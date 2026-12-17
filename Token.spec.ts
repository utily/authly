import { authly } from "./index"

describe("token", () => {
	it.each([
		{ token: "eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJpYXQiOjQ5MDYyMDAwLCJ0ZXN0IjoidGVzdCJ9.", valid: true },
		{ token: "not a token", valid: false },
		{ token: "header.payload", valid: true },
		{ token: "header payload.signature", valid: false }
	])("Token.is accepts only JWT-shaped values", ({ token, valid }) => expect(authly.Token.is(token)).toBe(valid))
})
