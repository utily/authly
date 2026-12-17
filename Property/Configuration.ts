import { isly } from "isly"
import { Converter } from "./Converter"
import { Crypto } from "./Crypto"
import { Renamer } from "./Renamer"

export type Configuration = Converter.Configuration | Crypto.Configuration | Renamer.Configuration

export namespace Configuration {
	export const type: isly.Union<Configuration> = Converter.Configuration.type
		.or(Crypto.Configuration.type)
		.or(Renamer.Configuration.type)
		.rename("authly.Property.Configuration")
	export const { is, flawed } = type.bind()
}
