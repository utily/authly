import { isly } from "isly"

export type Token = string

export namespace Token {
	export const { is, flawed, type } = isly
		.string("value", /^[A-Za-z0-9-_=]+\.[A-Za-z0-9-_=]+\.?[A-Za-z0-9-_.+/=]*$/)
		.rename("authly.Token")
		.bind()
}
