import { authly } from "../../index"

const transformObject = { foo: "Some", inside: { foo: "Value", inside: { foo: "here" } } }
const transformedObject = { inside: { foo: "Value", inside: {} } }
const removeArray = ["foo", "inside.inside.foo"]
const propertyRemover = authly.Property.Remover.create(removeArray)

describe("Remover", () => {
	it("removes nested properties", () => expect(propertyRemover?.apply(transformObject)).toEqual(transformedObject))
	it("handles missing properties and payload", () => {
		expect(propertyRemover?.apply(undefined)).toBeUndefined()
		expect(propertyRemover?.reverse(undefined)).toBeUndefined()
		expect(propertyRemover?.apply({ known: "value" })).toEqual({ known: "value" })
		expect(authly.Property.Remover.create([])).toBeUndefined()
	})
})
