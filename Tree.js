import { Node } from "./Node.js";

export class Tree {
  constructor(array) {
    this.array = array;
    this.root = this.buildTree(array);
  }

  //==== method 1
  // takes an array of data, removes duplicates, sorts, and transforms into a BST
  buildTree(array) {
    // array is made into a Set object to keep only unique values
    // spread syntax spreads out Set values back into the new array brackets that enclose it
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
  // wrapper method to print from root
  print() {
    // visualize BST in terminal
    function _prettyPrint(node, prefix = "", isLeft = true) {
      if (node === null) return;

      if (node.right !== null) {
        _prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
      }
      console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
      if (node.left !== null) {
        _prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
      }
    }
    _prettyPrint(this.root);
  }

  //==== method 3
  // insert new node leaf
  insert(value) {
    // recursively travels down the tree nodes to a leaf
    function _insertRecursive(node, value) {
      if (node === null) return new Node(value);

      if (value < node.data) {
        node.left = _insertRecursive(node.left, value);
      } else if (value > node.data) {
        node.right = _insertRecursive(node.right, value);
      }
      // if value === node.data, do nothing (no duplicates)
      return node;
    }
    this.root = _insertRecursive(this.root, value);
  }

  //==== method 4
  // delete node and rebalance tree
  deleteItem(value) {
    // finds the in-order successor of a given node (the smallest value in the node's right subtree)
    function _findSuccessor(node) {
      node = node.right;
      while (node !== null && node.left !== null) {
        node = node.left;
      }
      return node;
    }

    // recursively searches for and deletes a node with the given value from the tree
    function _deleteRecursive(node, value) {
      // base case, node has no children
      if (node === null) return null;

      // if node to be searched is in a subtree
      if (value < node.data) {
        // recurse left
        node.left = _deleteRecursive(node.left, value);
      } else if (value > node.data) {
        // recurse right
        node.right = _deleteRecursive(node.right, value);
      } else {
        // node found...
        // replace node with right child
        if (node.left === null) return node.right;
        // replace node with left child
        if (node.right === null) return node.left;

        // node with two children
        // get the in-order successor (smallest value in right subtree)
        let successor = _findSuccessor(node);
        // replace node.data data
        node.data = successor.data;
        // recursively delete the successor node from the right subtree
        node.right = _deleteRecursive(node.right, successor.data);
      }
      // each recursive call returns the updated subtree, ensuring parent links are updated.
      return node;
    }
    this.root = _deleteRecursive(this.root, value);
  }

  //==== method 5
  // return the node with the given value
  // when calling find(), helper function is initially skipped and return is called immediately
  find(value) {
    // recursively travel the tree looking for value
    function _findRecursive(node, value) {
      if (node === null) return null;
      if (value === node.data) return node;
      if (value < node.data) return _findRecursive(node.left, value);
      // else
      return _findRecursive(node.right, value);
    }
    return _findRecursive(this.root, value);
  }
}
