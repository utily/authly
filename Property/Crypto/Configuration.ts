import { isly } from "isly"

export type Configuration = string[]
export namespace Configuration {
	export const type: isly.Array<string> = isly.string().array().rename("authly.Property.Crypto.Configuration")
	export const { is, flawed } = type.bind()
}
