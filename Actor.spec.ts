import { authly } from "./index"

describe("Actor", () => {
	it("add ignores missing and unknown configurations", async () =>
		expect(
			await authly.Issuer.create("issuer", authly.Algorithm.HS256("secret"))?.add(undefined, {})?.sign({ test: "test" })
		).toBeTruthy())
})
