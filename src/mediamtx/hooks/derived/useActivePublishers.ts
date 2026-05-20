export function useActivePublishers(connections: any[] = []): number {
  return connections.filter((c) => c.state === "publish").length;
}