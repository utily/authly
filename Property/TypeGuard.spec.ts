import { authly } from "../index"

describe("Property.TypeGuard", () => {
	it("apply", () => {
		const guard = new authly.Property.TypeGuard<string>(value => value == "accepted")
		expect(guard.apply("accepted")).toBe("accepted")
		expect(guard.apply("rejected")).toBeUndefined()
	})
	it("reverse", () => {
		const guard = new authly.Property.TypeGuard<string>(value => value == "accepted")
		expect(guard.reverse("accepted")).toBe("accepted")
		expect(guard.reverse("rejected")).toBeUndefined()
	})
})
