import { isly } from "isly"
import { Payload } from "../Payload"

export interface Transformer<S extends Record<string, unknown> = Record<string, unknown>, T extends Payload = Payload> {
	apply: (payload: S | undefined) => Promise<T | undefined> | T | undefined
	reverse: (payload: T | undefined) => Promise<S | undefined> | S | undefined
}
export namespace Transformer {
	export const type: isly.Type<Transformer> = isly.object<Transformer>(
		{ apply: isly.function(), reverse: isly.function() },
		"authly.Property.Transformer"
	)
	export const { is, flawed } = type.bind()

	export function create<S extends Record<string, unknown>, T extends Payload = Payload>(
		transformer: {
			apply?: (payload: S | undefined) => Promise<NoInfer<T> | undefined> | NoInfer<T> | undefined
			reverse?: (payload: NoInfer<T> | undefined) => Promise<NoInfer<S> | undefined> | NoInfer<S> | undefined
		}
	): Transformer<S, T> {
		return {
			apply: transformer.apply ? transformer.apply : (v: S | undefined) => v as any,
			reverse: transformer.reverse ? transformer.reverse : (v: T | undefined) => v as any
		}
	}
}
