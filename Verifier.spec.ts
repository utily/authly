import { authly } from "./index"

describe("Verifier", () => {
	const verifier = authly.Verifier.create<authly.Payload>(
		authly.Algorithm.HS256("nothing"),
		authly.Algorithm.HS256("secret")
	)
	const validIssuer = authly.Issuer.create("audience", authly.Algorithm.HS256("secret"))
	const noneVerifier = authly.Verifier.create(authly.Algorithm.none())
	const noneIssuer = authly.Issuer.create("audience", authly.Algorithm.none())
	const defaultIssuedAt = 1570094329996
	authly.Issuer.defaultIssuedAt = defaultIssuedAt
	authly.Verifier.staticNow = Math.floor(defaultIssuedAt / 1_000)
	it.each([
		{ description: "undefined", token: undefined },
		{ description: "not a token", token: "not a token" },
		{ description: "not.a.token", token: "not.a.token" }
	])("verify rejects $description", async ({ token }) =>
		expect(await verifier.verify(token, "audience")).toBeUndefined()
	)
	it("token without signature", async () =>
		expect(await verifier.verify(noneIssuer && (await noneIssuer.sign({ alpha: "a" })), "audience")).toEqual(undefined))
	it("token with valid signature", async () =>
		expect(await verifier.verify(validIssuer && (await validIssuer.sign({ alpha: "a" })), "audience")).toEqual({
			alpha: "a",
			iat: 1570094329,
			iss: "audience",
			token: expect.any(String)
		}))
	it("verifies unencoded payload base64url and base64 standard compatibility", async () => {
		const json = { url: "https://example.com?param1=123", url2: "https://example.com?param1=321" }
		const jwt = noneIssuer && (await noneIssuer.sign(json, 1570094329996))
		const base64url =
			"eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJpc3MiOiJhdWRpZW5jZSIsImlhdCI6MTU3MDA5NDMyOTk5NiwidXJsIjoiaHR0cHM6Ly9leGFtcGxlLmNvbT9wYXJhbTE9MTIzIiwidXJsMiI6Imh0dHBzOi8vZXhhbXBsZS5jb20_cGFyYW0xPTMyMSJ9."
		const base64std =
			"eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJpc3MiOiJhdWRpZW5jZSIsImlhdCI6MTU3MDA5NDMyOTk5NiwidXJsIjoiaHR0cHM6Ly9leGFtcGxlLmNvbT9wYXJhbTE9MTIzIiwidXJsMiI6Imh0dHBzOi8vZXhhbXBsZS5jb20/cGFyYW0xPTMyMSJ9."
		expect(jwt).toEqual(base64url)
		expect(jwt).not.toEqual(base64std)
		expect(noneVerifier && (await noneVerifier.verify(base64url, "audience"))).toBeTruthy()
		expect(noneVerifier && (await noneVerifier.verify(base64std, "audience"))).toBeTruthy()
	})
	it("verifies signed payload base64url and base64 standard compatibility", async () => {
		const json = { url: "https://example.com?param1=123", url2: "https://example.com?param1=321" }
		const jwt = validIssuer && (await validIssuer.sign(json, 1570094329996))
		const base64url =
			"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJhdWRpZW5jZSIsImlhdCI6MTU3MDA5NDMyOTk5NiwidXJsIjoiaHR0cHM6Ly9leGFtcGxlLmNvbT9wYXJhbTE9MTIzIiwidXJsMiI6Imh0dHBzOi8vZXhhbXBsZS5jb20_cGFyYW0xPTMyMSJ9.D-QL6NX4Te8lNv2_aQlHRa8ETMuM4emKSGaMBo48r7s"
		// Sign part in base64std is already url encoded since before. This test is for checking backwards compatibility with a previous incorrect use of base64 standard encoding when signing and verifying data (except for the last "sign" part of jwt).
		const base64std =
			"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJhdWRpZW5jZSIsImlhdCI6MTU3MDA5NDMyOTk5NiwidXJsIjoiaHR0cHM6Ly9leGFtcGxlLmNvbT9wYXJhbTE9MTIzIiwidXJsMiI6Imh0dHBzOi8vZXhhbXBsZS5jb20/cGFyYW0xPTMyMSJ9.v4jQ4w1rr5AYr0U_bAUv5Swn41NIuENvykhyt52NpX8"
		expect(jwt).toEqual(base64url)
		expect(jwt).not.toEqual(base64std)
		expect(verifier && (await verifier.verify(base64url, "audience"))).toBeTruthy()
		expect(verifier && (await verifier.verify(base64std, "audience"))).toBeTruthy()
	})
	it("no vs none algorithm", async () => {
		const audience = "audience"
		const issuer = authly.Issuer.create(audience, authly.Algorithm.none())
		const verifiers = { no: authly.Verifier.create(), none: authly.Verifier.create(authly.Algorithm.none()) }
		const original = { iat: defaultIssuedAt, foo: "foo" }
		const signed = await issuer?.sign(original)
		const verified = {
			no: await verifiers.no.verify(signed, audience),
			none: await verifiers.none?.verify(signed, audience)
		}
		expect(verified.no).toEqual(undefined)
		expect(verified.none).not.toEqual(undefined)
	})
	it("authenticate requires bearer prefix", async () => {
		const token = await validIssuer.sign({ alpha: "a" })
		expect(await verifier.authenticate(`Bearer ${token}`, "audience")).toBeTruthy()
		expect(await verifier.authenticate(token, "audience")).toBeUndefined()
	})
	it("rejects mismatched audience", async () => {
		const issuer = authly.Issuer.create("issuer", authly.Algorithm.HS256("secret"))
		issuer.audience = "audience"
		const token = await issuer.sign({ alpha: "a" })
		expect(await verifier.verify(token, "other-audience")).toBeUndefined()
	})
	it("rejects expired token", async () => {
		const now = Math.floor(defaultIssuedAt / 1_000)
		const token = await validIssuer.sign({ exp: now - 1 })
		expect(await verifier.verify(token, "audience")).toBeUndefined()
	})
	it.each([
		{ offset: -120, valid: false },
		{ offset: -61, valid: false },
		{ offset: -60, valid: true },
		{ offset: -30, valid: true },
		{ offset: 30, valid: true },
		{ offset: 60, valid: true },
		{ offset: 61, valid: false },
		{ offset: 120, valid: false }
	])("issued-at leniency at $offset seconds", async ({ offset, valid }) => {
		const now = (authly.Verifier.staticNow = Math.floor(defaultIssuedAt / 1_000))
		const token = await validIssuer.sign({ iat: now + offset })
		const verified = await verifier.verify(token)
		expect(verified !== undefined).toBe(valid)
	})
})
