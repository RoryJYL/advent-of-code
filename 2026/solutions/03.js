import { readFileSync } from "node:fs";

function solution1() {
  const input = readFileSync(
    new URL("../input/03.txt", import.meta.url),
    "utf8",
  ).trimEnd();
  const matrix = input.split("\n");
  const length = matrix.length;

  const trees = new Array(length).fill().map(() => []);
  const treeSet = new Set();
  for (let i = 0; i < length; i += 1) {
    for (let j = 0; j < length; j += 1) {
      const cur = matrix[i][j];
      if (cur === "#") {
        trees[i].push([i, j]);
        treeSet.add(`${i},${j}`);
      }
    }
  }

  let res = 0;

  for (let i = 0; i < length; i += 1) {
    for (let j = 0; j < trees[i].length; j += 1) {
      const [curX, curY] = trees[i][j];
      for (let l = j + 1; l < trees[i].length; l += 1) {
        const [_, nextY] = trees[i][l];
        const dis = nextY - curY;
        const tree1 = `${curX + dis},${curY}`;
        const tree2 = `${curX + dis},${nextY}`;
        if (treeSet.has(tree1) && treeSet.has(tree2)) {
          res += 1;
        }
      }
    }
  }

  return res;
}

function solution2() {
  const input = readFileSync(
    new URL("../input/03.txt", import.meta.url),
    "utf8",
  ).trimEnd();
  const matrix = input.split("\n");
  const length = matrix.length;

  const trees = new Array(length).fill().map(() => []);
  const treeSet = new Set();
  for (let i = 0; i < length; i += 1) {
    for (let j = 0; j < length; j += 1) {
      const cur = matrix[i][j];
      if (cur === "#") {
        trees[i].push([i, j]);
        treeSet.add(`${i},${j}`);
      }
    }
  }

  let res = 0;

  for (let i = 0; i < length; i += 1) {
    for (let j = 0; j < trees[i].length; j += 1) {
      const [curX, curY] = trees[i][j];
      // 01
      for (let l = j + 1; l < trees[i].length; l += 1) {
        const [_, nextY] = trees[i][l];
        const dis = nextY - curY;
        const tree1 = `${curX + dis},${curY}`;
        const tree2 = `${curX + dis},${nextY}`;
        if (treeSet.has(tree1) && treeSet.has(tree2)) {
          res += 1;
        }
      }
      // 02
      for (let k = i + 1; k < length; k += 1) {
        for (let l = 0; l < trees[k].length; l += 1) {
          const [nextX, nextY] = trees[k][l];
          if (nextY <= curY) {
            continue;
          }
          const disX = nextX - curX;
          const disY = nextY - curY;
          const tree1 = `${curX + disY},${curY - disX}`;
          const tree2 = `${nextX + disY},${nextY - disX}`;

          if (treeSet.has(tree1) && treeSet.has(tree2)) {
            res += 1;
          }
        }
      }
    }
  }

  return res;
}

console.log(solution1());
console.log(solution2());
