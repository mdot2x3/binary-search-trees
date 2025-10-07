import { Tree } from "./Tree.js";

// set array
const array = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];

// create new tree
const root = new Tree(array);

// see a visual layout of the BST
root.print();
