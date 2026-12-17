import { isly } from "isly"
import { Asymmetric as NameAsymmetric } from "./Asymmetric"
import { Symmetric as NameSymmetric } from "./Symmetric"

export type Name = "none" | Name.Symmetric | Name.Asymmetric

export namespace Name {
	export import Symmetric = NameSymmetric
	export import Asymmetric = NameAsymmetric
	export const type: isly.Union<Name> = isly
		.string("value", "none")
		.or(Name.Symmetric.type)
		.or(Name.Asymmetric.type)
		.rename("authly.Algorithm.Name")
	export const { is, flawed } = type.bind()
}
