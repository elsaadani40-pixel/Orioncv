export type GraphState = {
  user_id: string;
  query: string;

  context?: any;
  route?: string;

  aiResult?: any;
  toolResult?: any;

  output?: any;

  logs: string[];
  next?: string;
};

export type GraphNode = {
  name: string;
  run: (state: GraphState) => Promise<GraphState>;
};
