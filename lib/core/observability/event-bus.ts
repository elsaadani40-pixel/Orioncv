import { Telemetry } from "./telemetry";

// تعريف دقيق وشامل لأحداث النطاق بالمنصة (Domain Events Contract)
export type DomainEventName = 
  | "CV_ANALYZED"
  | "MEMORY_UPDATED"
  | "ATS_CALCULATED"
  | "PAYMENT_CONFIRMED"
  | "USER_UPGRADED"
  | "PORTFOLIO_PUBLISHED";

export interface DomainEvent<TPayload = any> {
  id: string;
  name: DomainEventName;
  userId: string;
  payload: TPayload;
  timestamp: string;
}

export type EventHandler<T = any> = (event: DomainEvent<T>) => void | Promise<void>;

export class EventBus {
  private static subscribers: Map<DomainEventName, Set<EventHandler>> = new Map();

  // الاشتراك في الأحداث (Subscribe)
  static subscribe<T = any>(eventName: DomainEventName, handler: EventHandler<T>): () => void {
    if (!this.subscribers.has(eventName)) {
      this.subscribers.set(eventName, new Set());
    }
    this.subscribers.get(eventName)!.add(handler);
    
    Telemetry.info("event.bus.subscribe", `New subscriber added to event: ${eventName}`);
    
    return () => {
      this.subscribers.get(eventName)?.delete(handler);
    };
  }

  // بث الحدث بشكل غير متزامن بالكامل (Async Broadcast)
  static async emit<T = any>(event: Omit<DomainEvent<T>, "id" | "timestamp">): Promise<void> {
    const fullEvent: DomainEvent<T> = {
      id: `evt_${crypto.randomUUID()}`,
      timestamp: new Date().toISOString(),
      ...event,
    };

    Telemetry.info("event.bus.emit", `Domain Event Emitted: ${fullEvent.name}`, { eventId: fullEvent.id, userId: fullEvent.userId });

    const handlers = this.subscribers.get(fullEvent.name);
    if (!handlers || handlers.size === 0) return;

    // البث المتوازي غير المتزامن لجميع المستمعين (Parallel Async Execution)
    const promises = Array.from(handlers).map(async (handler) => {
      try {
        await handler(fullEvent);
      } catch (err: any) {
        Telemetry.error("event.bus.handler.error", `Handler failed for event: ${fullEvent.name}`, {
          eventId: fullEvent.id,
          error: err.message,
        });
      }
    });

    await Promise.all(promises);
  }
}
