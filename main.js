import { Tree } from "./Tree.js";

// set array
const testArray = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];

// create new tree
const root = new Tree(testArray);

// see a visual layout of the BST
root.print();

// test find()
const foundNode = root.find(23);
console.log("Find 23:", foundNode ? foundNode.data : "Not found");

// test height()
console.log("Height of node 23:", root.height(23));

// test depth()
console.log("Depth of node 23:", root.depth(23));

// test deleteItem()
root.deleteItem(23);
console.log("After deleting 23:");
root.print();

//
//=== driver script for tree generation and balancing ===//
// helper function to generate an array of random numbers < 100
function randomArray(size) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 100));
}

// helper function to collect node values in different orders
function getOrder(tree, type) {
  const result = [];
  if (type === "level") {
    tree.levelOrderForEach((node) => result.push(node.data));
  } else if (type === "pre") {
    tree.preOrderForEach((node) => result.push(node.data));
  } else if (type === "in") {
    tree.inOrderForEach((node) => result.push(node.data));
  } else if (type === "post") {
    tree.postOrderForEach((node) => result.push(node.data));
  }
  return result;
}

// 1. create a binary search tree from an array of random numbers < 100
const array = randomArray(15);
const tree = new Tree(array);

console.log("Initial tree:");
tree.print();

// 2. confirm that the tree is balanced
console.log("Is balanced?", tree.isBalanced());

// 3. print out all elements in level, pre, post, and in order
console.log("Level order:", getOrder(tree, "level"));
console.log("Pre order:", getOrder(tree, "pre"));
console.log("In order:", getOrder(tree, "in"));
console.log("Post order:", getOrder(tree, "post"));

// 4. unbalance the tree by adding several numbers > 100
[101, 150, 120, 130, 140].forEach((num) => tree.insert(num));
console.log("\nAfter inserting large numbers:");
tree.print();

// 5. confirm that the tree is unbalanced
console.log("Is balanced?", tree.isBalanced());

// 6. balance the tree by calling rebalance
tree.rebalance();
console.log("\nAfter rebalancing:");
tree.print();

// 7. confirm that the tree is balanced
console.log("Is balanced?", tree.isBalanced());

// 8. print out all elements in level, pre, post, and in order
console.log("Level order:", getOrder(tree, "level"));
console.log("Pre order:", getOrder(tree, "pre"));
console.log("In order:", getOrder(tree, "in"));
console.log("Post order:", getOrder(tree, "post"));
