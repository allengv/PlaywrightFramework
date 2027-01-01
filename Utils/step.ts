import { test } from '@playwright/test';

export function step<This extends object, Args extends unknown[], Result>(
  target: (this: This, ...args: Args) => Promise<Result>,
  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Promise<Result>>,
): (this: This, ...args: Args) => Promise<Result> {
  return function (this: This, ...args: Args): Promise<Result> {
    const name = `${this.constructor.name}.${String(context.name)}`;
    return test.step(name, () => target.call(this, ...args), { box: true });
  };
}
