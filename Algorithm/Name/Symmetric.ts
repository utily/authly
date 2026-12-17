import { isly } from "isly"

export type Symmetric = (typeof Symmetric.values)[number]
export namespace Symmetric {
	export const values = ["HS256", "HS384", "HS512"] as const
	export const { type, is, flawed } = isly
		.string<Symmetric>("value", ...values)
		.rename("authly.Algorithm.Name.Symmetric")
		.bind()
}
