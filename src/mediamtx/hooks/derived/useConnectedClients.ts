export function useConnectedClients(paths: any[] = []) {
  return paths.reduce(
    (total, stream) => total + (stream.readers?.length || 0),
    0
  );
}