import { readFileSync } from "node:fs";
import {
  MaxPriorityQueue,
  MinPriorityQueue,
} from "@datastructures-js/priority-queue";

const PATH = "roygbv";
const LENGTH = PATH.length;

function solution1() {
  const input = readFileSync(
    new URL("../input/02.txt", import.meta.url),
    "utf8",
  ).trimEnd();

  let cur = 0;
  let res = 0;

  for (let i = 0; i < input.length; i += 1) {
    const nextColor = input[i];
    let curDis = 0;
    if (PATH[cur] === nextColor) {
      res += LENGTH;
      continue;
    }

    while (PATH[cur] !== nextColor) {
      cur += 1;
      curDis += 1;
      if (cur >= LENGTH) {
        cur %= LENGTH;
      }
    }
    res += curDis;
  }

  return res;
}

function solution2() {
  const input = readFileSync(
    new URL("../input/02.txt", import.meta.url),
    "utf8",
  ).trimEnd();

  const map = new Map([
    ["r", 0],
    ["o", 0],
    ["y", 0],
    ["g", 0],
    ["b", 0],
    ["v", 0],
  ]);

  for (let i = 0; i < input.length; i += 1) {
    const color = input[i];
    map.set(color, map.get(color) + 1);
  }

  let res = 0;
  const revPath = ["r", "v", "b", "g", "y", "o"];
  for (const [index, color] of revPath.entries()) {
    const times = map.get(color);
    if (times <= 0) {
      continue;
    }

    res += times * LENGTH;
    let next = index + 1;

    while (next < LENGTH && map.get(revPath[next]) <= 0) {
      next += 1;
    }
    if (next < LENGTH) {
      res += 6 - (next - index);
      const nextColor = revPath[next];
      map.set(nextColor, map.get(nextColor) - 1);
    }
  }

  return res;
}

console.log(solution1());
console.log(solution2());
