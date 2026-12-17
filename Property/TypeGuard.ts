export class TypeGuard<T> {
	private readonly is: ((payload: T | any) => boolean)[]
	constructor(...is: ((payload: T | any) => boolean)[]) {
		this.is = is
	}
	apply(payload: T | undefined): T | undefined {
		return this.is.some(f => f(payload)) ? payload : undefined
	}
	reverse(payload: T | undefined): T | undefined {
		return this.is.some(f => f(payload)) ? payload : undefined
	}
}
