import { isly } from "isly"

export interface Configuration {
	[key: string]: string
}
export namespace Configuration {
	export const type: isly.Record<Configuration> = isly
		.record<Configuration>(isly.string(), isly.string())
		.rename("authly.Property.Renamer.Configuration")
	export const { is, flawed } = type.bind()
}
