import { GraphEngine } from "./engine";

import { ContextNode } from "./nodes/context.node";
import { RouterNode } from "./nodes/router.node";
import { AiNode } from "./nodes/ai.node";
import { ToolNode } from "./nodes/tool.node";
import { OutputNode } from "./nodes/output.node";

export const engine = new GraphEngine();

engine.register(ContextNode);
engine.register(RouterNode);
engine.register(AiNode);
engine.register(ToolNode);
engine.register(OutputNode);
