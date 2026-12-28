# AVL Tree vs Red-Black Tree Lab

*Advanced Data Structures PBL*

This project compares two self-balancing binary search trees. You type numbers, both trees store them, and the program counts the work each does.

## Project structure

| Path | Contents |
|---|---|
| `1_Application/AVL_vs_RedBlack_Lab.html` | The application (single file) |
| `2_Source_Codes/Web_App/` | The same app split into `index.html`, `style.css`, `script.js` |
| `2_Source_Codes/C_Codes/` | `trees.h`, `avl.c`, `rbtree.c`, `main.c` |

> **Note:** The application is written in HTML, CSS and JavaScript. The C files are a separate console version of the same two tree algorithms. The application does not run the C code.

## Run the application

1. Download or clone the repository.
2. Open `1_Application/AVL_vs_RedBlack_Lab.html` in a web browser.

No installation or internet connection is needed.

## Run the C program

Requires GCC.

```bash
cd 2_Source_Codes/C_Codes
gcc main.c avl.c rbtree.c -o trees
./trees        # on Windows: trees
```

Menu: `1` Insert, `2` Delete, `3` Search, `4` Show trees, `5` Compare, `6` Clear, `0` Exit.

Example: choose `1`, type `7`, then type `10 20 30 40 50 60 70`. Then choose `5`.

## Features

- Insert, delete, search, random values and ready-made patterns
- Drawings of both trees, with balance factors and node colours
- Verdict on which tree did less work for your values
- Time complexity tables and step-by-step insertion costs
- Saved trees (kept in the browser) and a speed benchmark

The C program covers insert, delete, search, display and comparison only.

## The two trees

- **AVL:** the heights of the two subtrees of every node differ by at most 1. It is fixed with rotations (LL, RR, LR, RL).
- **Red-Black:** every node is red or black; the root and empty leaves are black; a red node has no red child; every path from a node to its leaves has the same number of black nodes. It is fixed with recolouring and rotations.

## Time complexity

n = number of values.

| Operation | AVL | Red-Black |
|---|---|---|
| Search | O(log n) | O(log n) |
| Insert | O(log n) | O(log n) |
| Delete | O(log n) | O(log n) |
| Sort by insertion | O(n log n) | O(n log n) |
| Space | O(n) | O(n) |
| Maximum height | about 1.44 log₂ n | about 2 log₂ n |
| Rotations per insert | at most 2 | at most 2 |
| Rotations per delete | O(log n) | at most 3 |

## Which one to use

- **AVL** is shorter, so it suits search-heavy work.
- **Red-Black** restructures less, so it suits data that changes often (for example C++ `std::map` and Java `TreeMap`).

**Total work** = comparisons + 3 × rotations + recolours or balance checks. This is a simple score chosen for this project, not a standard measure.
