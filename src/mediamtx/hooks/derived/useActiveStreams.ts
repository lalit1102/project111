export function useActiveStreams(paths: any[] = []): number {
  return paths.filter((p) => p.ready).length;
}