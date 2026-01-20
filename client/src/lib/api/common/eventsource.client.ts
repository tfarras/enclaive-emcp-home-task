export type EventSourceEvents<T> = {
  onMessage: (data: T, event: MessageEvent) => void;
  onError: (error: any) => void;
  onOpen?: (event: Event) => void;
};

export class EventSourceClient<T> {
  private eventSource: EventSource | null = null;

  constructor(private url: string) {}

  public connect(events: EventSourceEvents<T>) {
    this.eventSource = new EventSource(this.url);

    this.eventSource.onmessage = (event: MessageEvent) => {
      try {
        const data: T = JSON.parse(event.data);

        events.onMessage(data, event);
      } catch (err) {
        console.error('Error parsing SSE message:', err);
      }
    };

    this.eventSource.onerror = events.onError;
    this.eventSource.onopen = events.onOpen ?? (() => {});
  }

  public disconnect() {
    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
    }
  }
}
