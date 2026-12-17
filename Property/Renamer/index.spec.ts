import { authly } from "../../index"

const transformObject = { foo: "Some", inside: { foo: "Value", inside: { foo: "here" } } }
const transformedObject = { bar: "Some", outside: { bar: "Value", outside: { bar: "here" } } }
const transformMap = { foo: "bar", inside: "outside" }
const propertyRenamer = new authly.Property.Renamer(transformMap)
const nestedObject = { foo: [{ foo: "bar" }, { inside: "outside" }] }
const transformedNestedObject = { bar: [{ bar: "bar" }, { outside: "outside" }] }

describe("Renamer", () => {
	it("apply", () => expect(propertyRenamer.apply(transformObject)).toEqual(transformedObject))
	it("reverse", () => expect(propertyRenamer.reverse(transformedObject)).toEqual(transformObject))
	it("apply and reverse", () =>
		expect(propertyRenamer.reverse(propertyRenamer.apply(transformObject))).toEqual(transformObject))
	it("applies nested properties in arrays", () =>
		expect(propertyRenamer.apply(nestedObject)).toEqual(transformedNestedObject))
	it("handles missing payload", () => {
		expect(propertyRenamer.apply(undefined)).toBeUndefined()
		expect(propertyRenamer.reverse(undefined)).toBeUndefined()
	})
})
