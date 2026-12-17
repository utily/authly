import * as Property from "./Property"
export class Actor<T extends Actor<T>> {
	protected readonly transformers: Property.Transformer[] = []
	constructor(readonly id?: string) {}

	add(...argument: (Property.Configuration | Property.Transformer | undefined)[]): T {
		this.transformers.push(...argument.flatMap(value =>
			!value
				? []
				: Property.Configuration.is(value)
					? [this.creatableToTransformer(value)].filter((transformer): transformer is Property.Transformer => !!transformer)
					: [value]
		))
		return this as unknown as T
	}

	private creatableToTransformer(creatable: Property.Configuration): Property.Transformer | undefined {
		return Property.Converter.Configuration.is(creatable)
			? new Property.Converter(creatable)
			: Property.Crypto.Configuration.is(creatable)
				? Property.Crypto.create(creatable[0], ...creatable.slice(1))
				: Property.Renamer.Configuration.is(creatable)
					? new Property.Renamer(creatable)
					: undefined
	}
}
export namespace Actor {}
