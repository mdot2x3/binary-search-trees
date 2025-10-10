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
      // each recursive call returns the updated subtree, ensuring parent links are updated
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

  // method 6
  // traverse the tree in breadth-first level order using a queue and call the callback on each node as it traverses, passing the whole node as an argument to the callback (e.g. print each node's value, collect all node values in an array, modify, etc.) (note: iterative implementation style here, not recursive style)
  levelOrderForEach(callback) {
    // check for callback
    if (typeof callback !== "function") {
      throw new Error("A callback function is required.");
    }

    if (this.root === null) return;

    let queue = [this.root];
    // while there is at least one discovered node
    // visits each node in level order
    while (queue.length > 0) {
      // dequeue from front
      let currentNode = queue.shift();
      // call callback on node
      callback(currentNode);

      if (currentNode.left !== null) {
        // enqueue left child
        queue.push(currentNode.left);
      }
      if (currentNode.right !== null) {
        // enqueue right child
        queue.push(currentNode.right);
      }
    }
  }

  // method 7
  // <root><left><right> traversal pattern
  preOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required.");
    }
    function traverse(node) {
      // check if node being pointed at is null
      if (node === null) return;
      // run the callback with the data from the current node, in essence "visiting the root"
      callback(node);
      // recurse down all left pathways until null,then step up one level and try right path, followed by left again, until null, repeat
      traverse(node.left);
      traverse(node.right);
    }
    traverse(this.root);
  }

  // method 8
  // <left><root><right> traversal pattern
  inOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required.");
    }
    function traverse(node) {
      if (node === null) return;
      traverse(node.left);
      callback(node);
      traverse(node.right);
    }
    traverse(this.root);
  }

  // method 9
  // <left><right><root> traversal pattern
  postOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required.");
    }
    function traverse(node) {
      if (node === null) return;
      traverse(node.left);
      traverse(node.right);
      callback(node);
    }
    traverse(this.root);
  }

  // method 10
  // returns the height of the node containing the given value
  height(value) {
    // find the node with the given value
    const start = this.find(value);

    if (start === null) return null;

    function traverse(node) {
      if (node === null) return -1;
      const leftHeight = traverse(node.left);
      const rightHeight = traverse(node.right);
      // find the greater of the two heights, +1 accounting for current node
      return 1 + Math.max(leftHeight, rightHeight);
    }
    return traverse(start);
  }

  // method 11
  // returns the depth of the node containing the given value
  depth(value) {
    function traverse(node, value, depthCount) {
      if (node === null) return null;
      if (node.data === value) return depthCount;
      if (value < node.data) {
        return traverse(node.left, value, depthCount + 1);
      } else {
        return traverse(node.right, value, depthCount + 1);
      }
    }
    return traverse(this.root, value, 0);
  }

  // method 12
  // checks if the tree is balanced
  isBalanced() {
    function check(node) {
      // height is -1 so that a leaf node (with both children null) will have height 0 (1 + -1)
      if (node === null) return { balanced: true, height: -1 };

      const left = check(node.left);
      const right = check(node.right);

      // set height of the current node
      const height = 1 + Math.max(left.height, right.height);

      // a node is balanced if: both left and right subtrees are balanced, difference in heights between left and right is no more than 1
      const balanced =
        left.balanced &&
        right.balanced &&
        Math.abs(left.height - right.height) <= 1;

      // return object for current node
      return { balanced, height };
    }
    // returns true or false
    return check(this.root).balanced;
  }

  //
  // method 12 v2
  // isBalanced() {
  //   function height(node) {
  //     if (node === null) return -1;
  //     return 1 + Math.max(height(node.left), height(node.right));
  //   }

  //   function check(node) {
  //     if (node === null) return true;
  //     const leftHeight = height(node.left);
  //     const rightHeight = height(node.right);
  //     if (Math.abs(leftHeight - rightHeight) > 1) return false;
  //     return check(node.left) && check(node.right);
  //   }

  //   return check(this.root);
  // }
  //

  // method 13
  // rebalance unbalanced tree
  rebalance() {
    // collect values in sorted order using in-order traversal
    const values = [];
    this.inOrderForEach((node) => values.push(node.data));
    // rebuild the tree with the sorted, deduplicated array
    this.root = this.buildTree(values);
  }
}
