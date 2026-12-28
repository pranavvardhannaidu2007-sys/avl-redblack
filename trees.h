#ifndef TREES_H
#define TREES_H

/* Work counters: the same ones the web application shows */
typedef struct {
    long cmp;    /* comparisons while inserting */
    long rot;    /* rotations */
    long fix;    /* AVL: balance checks, Red-Black: recolors */
    int  n;      /* number of nodes */
} Stats;

typedef struct AVLNode {
    int key, height;
    struct AVLNode *left, *right;
} AVLNode;
typedef struct { AVLNode *root; Stats s; } AVLTree;

typedef struct RBNode {
    int key;
    char color;  /* 'R' or 'B' */
    struct RBNode *left, *right, *parent;
} RBNode;
typedef struct { RBNode *root; RBNode nil; Stats s; } RBTree;

void avl_init(AVLTree *t);
int  avl_insert(AVLTree *t, int key);
int  avl_delete(AVLTree *t, int key);
int  avl_search(const AVLTree *t, int key, int *steps);
int  avl_height(const AVLTree *t);
void avl_inorder(const AVLTree *t);
void avl_print(const AVLTree *t);
void avl_free(AVLTree *t);

void rb_init(RBTree *t);
int  rb_insert(RBTree *t, int key);
int  rb_delete(RBTree *t, int key);
int  rb_search(const RBTree *t, int key, int *steps);
int  rb_height(const RBTree *t);
void rb_inorder(const RBTree *t);
void rb_print(const RBTree *t);
void rb_free(RBTree *t);

#endif
