export type AIProviderName = "openai" | "anthropic" | "gemini";

export type AIMessageRole = "system" | "user" | "assistant" | "tool";

export type AIMessage = Readonly<{
  id: string;
  role: AIMessageRole;
  content: string;
  metadata?: {
    timestamp: string;
    tokensEstimate?: number;
  };
}>;

export type AIExecutionContext = Readonly<{
  requestId: string;
  traceId?: string;
  userId?: string;
  workspaceId?: string;
}>;

export type AIRequest = Readonly<{
  context: AIExecutionContext;
  messages: ReadonlyArray<AIMessage>;
  temperature?: number;
  maxTokens?: number;
  timeoutMs?: number;
  responseFormat?: {
    type: "json_object" | "text";
  };
  metadata?: {
    source?: "resume" | "job_match" | "chat" | "system";
    plan?: "free" | "pro" | "enterprise";
  };
}>;

export type AIUsage = Readonly<{
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  cost?: number;
}>;

export type AIExecutionMetadata = Readonly<{
  provider: AIProviderName;
  model: string;
  latencyMs: number;
  requestId: string;
  traceId?: string;
}>;

export type AIResponse = Readonly<{
  id: string;
  content: string;
  usage: AIUsage;
  metadata: AIExecutionMetadata;
  finishReason?: "stop" | "length" | "error";
}>;

export type AIError = Readonly<{
  code: string;
  message: string;
  retryable: boolean;
  provider?: AIProviderName;
}>;

export type AIResult =
  | {
      success: true;
      data: AIResponse;
    }
  | {
      success: false;
      error: AIError;
    };

export interface AIProvider {
  readonly name: AIProviderName;
  generate(request: AIRequest): Promise<AIResult>;
}
