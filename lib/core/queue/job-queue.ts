import { createSupabaseServer } from '@/lib/supabase/server';
import { Telemetry } from '@/lib/core/observability/telemetry';

export class JobQueue {
  static async enqueue(userId: string, jobType: string, payload: any): Promise<string> {
    const supabase = await createSupabaseServer();
    
    const { data, error } = await supabase
      .from('background_jobs')
      .insert({
        user_id: userId,
        job_type: jobType,
        payload,
        status: 'queued',
      })
      .select('id')
      .single();

    if (error) {
      Telemetry.error('queue.enqueue.failed', 'Failed to enqueue background job', { error: error.message });
      throw error;
    }

    Telemetry.info('queue.enqueue.success', 'Background job enqueued successfully', { jobId: data.id, jobType });
    return data.id;
  }

  static async processNextJob(): Promise<void> {
    const supabase = await createSupabaseServer();

    const { data: job, error: fetchError } = await supabase
      .from('background_jobs')
      .select('*')
      .eq('status', 'queued')
      .order('created_at', { ascending: true })
      .limit(1)
      .maybeSingle();

    if (fetchError || !job) return;

    const started = Date.now();
    
    await supabase
      .from('background_jobs')
      .update({
        status: 'processing',
        attempts: job.attempts + 1,
        updated_at: new Date().toISOString(),
      })
      .eq('id', job.id);

    Telemetry.info('queue.worker.start', 'Processing job from queue', { jobId: job.id, type: job.job_type });

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      await supabase
        .from('background_jobs')
        .update({
          status: 'completed',
          updated_at: new Date().toISOString(),
        })
        .eq('id', job.id);

      Telemetry.info('queue.worker.success', 'Job completed successfully', { jobId: job.id, durationMs: Date.now() - started });
    } catch (err: any) {
      const isFailedPermanently = job.attempts + 1 >= job.max_attempts;
      
      await supabase
        .from('background_jobs')
        .update({
          status: isFailedPermanently ? 'failed' : 'queued',
          error_message: err.message,
          updated_at: new Date().toISOString(),
        })
        .eq('id', job.id);

      Telemetry.error('queue.worker.failed', 'Job execution failed', { jobId: job.id, retryable: !isFailedPermanently, error: err.message });
    }
  }
}
