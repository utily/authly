import { authly } from "../index"

describe("Property.Transformer", () => {
	it("create uses provided transforms", () => {
		const transformer = authly.Property.Transformer.create({
			apply: value => ({ ...value, changed: true }),
			reverse: value => ({ ...value, changed: false })
		})
		expect(transformer.apply({ original: true })).toEqual({ original: true, changed: true })
		expect(transformer.reverse({ original: true })).toEqual({ original: true, changed: false })
	})
	it("create uses identity transforms", () => {
		const transformer = authly.Property.Transformer.create({})
		const payload = { original: true }
		expect(transformer.apply(payload)).toBe(payload)
		expect(transformer.reverse(payload)).toBe(payload)
	})
})
