import { useEffect, useState } from "react";
import { delay } from "jsr:@std/async";
import Counter from "./Counter.tsx";

/**
 * Part 4: Load some data and render multiple counters
 *
 * - Take a look in api.js. This is how the counters data
 *     will look.
 *    `getCounters` is a function you can use to get this data.
 *
 * - Update this file and use `getCounters` to load the
 *    sample data (only load the data on initialization
 *    of the App).
 *
 * - For each entry in the counters data, render a Counter
 *    component and pass in the initialCount and color.
 */

/**
 * Part 5 (Optional/Bonus): Can we have 2 global buttons to
 *   reset state?
 *
 * - Implement a global `Reset Counts` button that resets
 *    the counts for all counters on screen.
 *
 * - Implement a global `Refetch Data` button that refetches
 *    data from the api and resets values to the api state.
 */

interface Data {
  id: string;
  count: number;
  color: string;
}
async function getCounters(): Promise<Data[]> {
  await delay(500);
  return [
    { id: "counter1", count: 3, color: "red" },
    { id: "counter2", count: 0, color: "lightgreen" },
    { id: "counter3", count: -10, color: "lightblue" },
  ];
}

export default function CounterApp() {
  const [counters, setCounters] = useState<Data[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [reset, setReset] = useState(0);

  useEffect(() => {
    fetchData();
  }, [setCounters, setIsLoading]);

  async function fetchData() {
    setIsLoading(true);
    setCounters(await getCounters());
    setIsLoading(false);
    resetCounters();
  }
  function resetCounters() {
    setReset(reset + 1);
  }

  return (
    <div>
      <section>
        {isLoading && "Loading..."}
        {counters.map(({ id, count, color }) => (
          <Counter key={id + reset} initialCount={count} color={color} />
        ))}
      </section>
      <button type="button" onClick={resetCounters}>
        Reset Counts
      </button>
      <button type="button" onClick={fetchData}>
        Refetch Data
      </button>
    </div>
  );
}
