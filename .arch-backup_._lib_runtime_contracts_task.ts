export type RuntimeContext = {
  user_id: string;
  query: string;

  memory?: any;
  skills?: any;
  history?: any;

  metadata?: Record<string, any>;
};

export type TaskResult<T = any> = {
  success: boolean;

  data?: T;

  error?: string;

  duration: number;
};

export interface RuntimeTask<
  Input = any,
  Output = any
> {
  id: string;

  name: string;

  execute(
    input: Input,
    context: RuntimeContext
  ): Promise<TaskResult<Output>>;
}
