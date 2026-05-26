import { CareerEngine } from "./engine";
import { CareerAIEnhancer } from "./ai/enhancer";

export class CareerService {
  private engine = new CareerEngine();
  private ai = new CareerAIEnhancer();

  async generateCareerPlan(input: any) {
    // 1. deterministic core
    const plan = this.engine.generate(input);

    // 2. AI enhancement layer
    const ai = await this.ai.enhance(plan);

    return {
      plan,
      ai,
    };
  }
}
