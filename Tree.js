import { Node } from "./Node.js";

export class Tree {
  constructor(array) {
    this.array = array;
    this.root = this.buildTree(array);
  }

  //==== method 1
  // takes an array of data, removes duplicates, sorts, and transforms into a BST
  buildTree(array) {
    // the Set object is a collection of unique values
    // turn array into a Set and then back into an array to deduplicate
    let uniqueArray = [...new Set(array)];
    uniqueArray.sort((a, b) => a - b);

    // recursive BST constructor
    function bstRecursive(array, start, end) {
      if (start > end) return null;

      // find middle element by calculating the offset from the starting index
      let mid = start + Math.floor((end - start) / 2);

      // create root node
      let root = new Node(array[mid]);

      // create left subtree
      root.left = bstRecursive(array, start, mid - 1);

      // create right subtree
      root.right = bstRecursive(array, mid + 1, end);

      return root;
    }

    // wrapper function to create BST
    function makeBST(array) {
      return bstRecursive(array, 0, array.length - 1);
    }

    // // basic visualization for testing
    // function preOrder(root) {
    //   if (root === null) return;
    //   console.log(root.data);
    //   preOrder(root.left);
    //   preOrder(root.right);
    // }

    // activate function with sorted, unique array
    const root = makeBST(uniqueArray);
    // preOrder(root);
    return root;
  }

  //==== method 2
  // visualize BST in terminal
  prettyPrint(node, prefix = "", isLeft = true) {
    if (node === null) {
      return;
    }
    if (node.right !== null) {
      this.prettyPrint(
        node.right,
        `${prefix}${isLeft ? "│   " : "    "}`,
        false
      );
    }
    console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
    if (node.left !== null) {
      this.prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
    }
  }

  // wrapper method to print from root
  print() {
    this.prettyPrint(this.root);
  }
}
