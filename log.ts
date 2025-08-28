/**
 * Log function which prints out function name, inputs and outputs
 * to standard output
 */
export default function log<T extends (...args: any[]) => any>(
  fn: T,
  ...args: Parameters<T>
): ReturnType<T> {
  const result = fn(...args);
  console.log(
    `${fn.name}(${args.map((elem) => JSON.stringify(elem))}) =`,
    result,
  );
  return result;
}
