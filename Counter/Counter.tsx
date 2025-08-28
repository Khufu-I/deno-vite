import { useEffect, useState } from "react";
/**
 * Part 1: Implement a Counter component that has the following:
 *
 * - A message area showing the current count of the counter:
 *    eg. "The count is {count}"
 *
 * - A button with text "Increment".  When this button is clicked,
 *    the current count is incremented and reflected in
 *    the message area.
 *
 * - Another button with text "Reset".  When this button is
 *    clicked, the current count is reset to 0 and reflected in
 *    the message area.
 */

/**
 * Part 2: Accept the following props in the Counter component:
 *
 * - initialCount {number} - This should set the initial count
 *    when initialized.
 *    It should be an optional prop and default to 0.
 *
 * - color {string} - This should set the background color of the
 *    Increment button.
 *    It should be an optional prop. If not passed in the
 *    Increment button does not get a background color.
 *
 * - Update App.jsx to pass in an initialCount and color
 */

/**
 * Part 3: Write some tests
 *
 * - Add an attribute called "data-testid" to the message area
 *    showing the current count and name it "result".
 *    eg. <div data-testid="result">...</div>
 *
 * - Open Counter.test.jsx.  Fix tests that are not
 *    passing (if any).
 *    Feel free to change the tests, break them up,
 *    change names, etc.
 *
 * - Write a few tests to check:
 *    1. The increment button works
 *    2. The reset button works
 *    3. Passing in an initial count works
 */

export default function Counter({ initialCount = 0, color }) {
  const [count, setCount] = useState(initialCount);

  return (
    <section>
      <div data-testid="result">The count is {count}</div>
      <button
        type="button"
        style={{ backgroundColor: color }}
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>
      <button type="button" onClick={() => setCount(initialCount)}>
        Reset
      </button>
    </section>
  );
}
