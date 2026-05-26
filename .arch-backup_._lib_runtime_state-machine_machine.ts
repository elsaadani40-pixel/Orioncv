import { RuntimeState, RuntimeEvent, Transition } from "./types";

export class StateMachine {
  private state: RuntimeState = "idle";

  constructor(private transitions: Transition[]) {}

  getState() {
    return this.state;
  }

  async send(event: RuntimeEvent, ctx: any) {
    const valid = this.transitions.filter(
      (t) =>
        t.from === this.state &&
        t.event === event &&
        (!t.guard || t.guard(ctx))
    );

    const transition = valid[0];

    if (!transition) {
      throw new Error(
        `Invalid transition: ${this.state} → ${event}`
      );
    }

    this.state = transition.to;

    if (transition.action) {
      await transition.action(ctx);
    }

    return this.state;
  }
}
