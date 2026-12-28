/* AVL tree: insert, delete, search, display */
#include <stdio.h>
#include <stdlib.h>
#include "trees.h"

static int h(const AVLNode *n) { return n ? n->height : 0; }
static void update(AVLNode *n) {
    int a = h(n->left), b = h(n->right);
    n->height = 1 + (a > b ? a : b);
}
static int bf(const AVLNode *n) { return n ? h(n->left) - h(n->right) : 0; }

static AVLNode *rotate_right(AVLTree *t, AVLNode *y) {
    AVLNode *x = y->left;
    y->left = x->right;
    x->right = y;
    update(y); update(x);
    t->s.rot++;
    return x;
}
static AVLNode *rotate_left(AVLTree *t, AVLNode *x) {
    AVLNode *y = x->right;
    x->right = y->left;
    y->left = x;
    update(x); update(y);
    t->s.rot++;
    return y;
}
static AVLNode *balance(AVLTree *t, AVLNode *n) {
    t->s.fix++;
    update(n);
    if (bf(n) > 1) {                       /* left heavy */
        if (bf(n->left) < 0) n->left = rotate_left(t, n->left);
        return rotate_right(t, n);
    }
    if (bf(n) < -1) {                      /* right heavy */
        if (bf(n->right) > 0) n->right = rotate_right(t, n->right);
        return rotate_left(t, n);
    }
    return n;
}
static AVLNode *insert_node(AVLTree *t, AVLNode *n, int key) {
    if (!n) {
        n = malloc(sizeof *n);
        if (!n) { perror("malloc"); exit(1); }
        n->key = key; n->height = 1; n->left = n->right = NULL;
        t->s.n++;
        return n;
    }
    t->s.cmp++;
    if (key < n->key) n->left = insert_node(t, n->left, key);
    else              n->right = insert_node(t, n->right, key);
    return balance(t, n);
}
static AVLNode *delete_node(AVLTree *t, AVLNode *n, int key) {
    if (!n) return NULL;
    if (key < n->key)      n->left = delete_node(t, n->left, key);
    else if (key > n->key) n->right = delete_node(t, n->right, key);
    else {
        if (!n->left || !n->right) {
            AVLNode *child = n->left ? n->left : n->right;
            free(n);
            t->s.n--;
            return child;
        }
        AVLNode *s = n->right;             /* inorder successor */
        while (s->left) s = s->left;
        n->key = s->key;
        n->right = delete_node(t, n->right, s->key);
    }
    return balance(t, n);
}

void avl_init(AVLTree *t) { t->root = NULL; t->s = (Stats){0, 0, 0, 0}; }

int avl_search(const AVLTree *t, int key, int *steps) {
    const AVLNode *n = t->root;
    int count = 0, found = 0;
    while (n && !found) {
        count++;
        if (key == n->key) found = 1;
        else n = key < n->key ? n->left : n->right;
    }
    if (steps) *steps = count;
    return found;
}
int avl_insert(AVLTree *t, int key) {
    if (avl_search(t, key, NULL)) return 0;   /* no duplicates */
    t->root = insert_node(t, t->root, key);
    return 1;
}
int avl_delete(AVLTree *t, int key) {
    if (!avl_search(t, key, NULL)) return 0;
    t->root = delete_node(t, t->root, key);
    return 1;
}
int avl_height(const AVLTree *t) { return h(t->root); }

static void inorder(const AVLNode *n) {
    if (!n) return;
    inorder(n->left); printf("%d ", n->key); inorder(n->right);
}
void avl_inorder(const AVLTree *t) { inorder(t->root); printf("\n"); }

static void print(const AVLNode *n, int depth) {   /* sideways view */
    if (!n) return;
    print(n->right, depth + 1);
    printf("%*s%d (bf %d)\n", depth * 6, "", n->key, bf(n));
    print(n->left, depth + 1);
}
void avl_print(const AVLTree *t) { print(t->root, 0); }

static void destroy(AVLNode *n) {
    if (!n) return;
    destroy(n->left); destroy(n->right); free(n);
}
void avl_free(AVLTree *t) { destroy(t->root); avl_init(t); }
