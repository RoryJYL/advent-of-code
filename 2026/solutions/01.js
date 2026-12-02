import { readFileSync } from "node:fs";
import {
  MaxPriorityQueue,
  MinPriorityQueue,
} from "@datastructures-js/priority-queue";

function solution1and2() {
  const input = readFileSync(
    new URL("../input/01.txt", import.meta.url),
    "utf8",
  ).trimEnd();
  const lines = input.split("\n");

  const map = new Map();

  for (const num of lines) {
    const cur = map.get(num) || 0;
    if (cur) {
      map.set(num, cur + 1);
    } else {
      map.set(num, 1);
    }
  }

  const max3 = new MinPriorityQueue((item) => item[1]);
  const min3 = new MaxPriorityQueue((item) => item[1]);

  for (const [num, times] of map.entries()) {
    if (max3.size() < 3) {
      max3.enqueue([num, times]);
    } else if (times > max3.front()[1]) {
      max3.dequeue();
      max3.enqueue([num, times]);
    }

    if (min3.size() < 3) {
      min3.enqueue([num, times]);
    } else if (times < min3.front()[1]) {
      min3.dequeue();
      min3.enqueue([num, times]);
    }
  }

  let res1 = 1;
  for (const item of max3) {
    res1 *= item[0];
  }

  let res2 = 1;
  for (const item of min3) {
    res2 *= item[0];
  }

  return [res1, res2];
}

console.log(solution1and2());
