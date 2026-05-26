import { GraphNode, GraphState } from "./types";

export class GraphEngine {
  private nodes: Record<string, GraphNode> = {};

  register(node: GraphNode) {
    this.nodes[node.name] = node;
  }

  async execute(startNode: string, state: GraphState) {
    let current = state;

    let node = this.nodes[startNode];

    while (node) {
      current = await node.run(current);

      const next = current.next;

      if (!next) break;

      node = this.nodes[next];
    }

    return current;
  }
}
