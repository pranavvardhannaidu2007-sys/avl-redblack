/* Red-Black tree (CLRS method with a NIL sentinel node) */
#include <stdio.h>
#include <stdlib.h>
#include "trees.h"

void rb_init(RBTree *t) {
    t->nil.key = 0; t->nil.color = 'B';
    t->nil.left = t->nil.right = t->nil.parent = &t->nil;
    t->root = &t->nil;
    t->s = (Stats){0, 0, 0, 0};
}

static void rotate_left(RBTree *t, RBNode *x) {
    RBNode *N = &t->nil, *y = x->right;
    x->right = y->left;
    if (y->left != N) y->left->parent = x;
    y->parent = x->parent;
    if (x->parent == N) t->root = y;
    else if (x == x->parent->left) x->parent->left = y;
    else x->parent->right = y;
    y->left = x; x->parent = y;
    t->s.rot++;
}
static void rotate_right(RBTree *t, RBNode *x) {
    RBNode *N = &t->nil, *y = x->left;
    x->left = y->right;
    if (y->right != N) y->right->parent = x;
    y->parent = x->parent;
    if (x->parent == N) t->root = y;
    else if (x == x->parent->right) x->parent->right = y;
    else x->parent->left = y;
    y->right = x; x->parent = y;
    t->s.rot++;
}

static void insert_fixup(RBTree *t, RBNode *z) {
    while (z->parent->color == 'R') {
        RBNode *g = z->parent->parent;
        int left = (z->parent == g->left);
        RBNode *uncle = left ? g->right : g->left;
        if (uncle->color == 'R') {             /* case 1: recolor */
            t->s.fix += 3;
            z->parent->color = 'B'; uncle->color = 'B'; g->color = 'R';
            z = g;
        } else {                               /* cases 2 and 3: rotate */
            if (left && z == z->parent->right) { z = z->parent; rotate_left(t, z); }
            else if (!left && z == z->parent->left) { z = z->parent; rotate_right(t, z); }
            t->s.fix += 2;
            z->parent->color = 'B'; z->parent->parent->color = 'R';
            if (left) rotate_right(t, z->parent->parent);
            else      rotate_left(t, z->parent->parent);
        }
    }
    if (t->root->color != 'B') t->s.fix++;
    t->root->color = 'B';
}

int rb_insert(RBTree *t, int key) {
    RBNode *N = &t->nil, *y = N, *x = t->root;
    while (x != N) {
        y = x;
        t->s.cmp++;
        if (key == x->key) return 0;           /* no duplicates */
        x = key < x->key ? x->left : x->right;
    }
    RBNode *z = malloc(sizeof *z);
    if (!z) { perror("malloc"); exit(1); }
    z->key = key; z->color = 'R'; z->left = z->right = N; z->parent = y;
    if (y == N) t->root = z;
    else if (key < y->key) y->left = z;
    else y->right = z;
    t->s.n++;
    insert_fixup(t, z);
    return 1;
}

static void transplant(RBTree *t, RBNode *u, RBNode *v) {
    if (u->parent == &t->nil) t->root = v;
    else if (u == u->parent->left) u->parent->left = v;
    else u->parent->right = v;
    v->parent = u->parent;
}

static void delete_fixup(RBTree *t, RBNode *x) {
    while (x != t->root && x->color == 'B') {
        if (x == x->parent->left) {
            RBNode *w = x->parent->right;
            if (w->color == 'R') {
                w->color = 'B'; x->parent->color = 'R';
                rotate_left(t, x->parent); w = x->parent->right;
            }
            if (w->left->color == 'B' && w->right->color == 'B') {
                w->color = 'R'; x = x->parent;
            } else {
                if (w->right->color == 'B') {
                    w->left->color = 'B'; w->color = 'R';
                    rotate_right(t, w); w = x->parent->right;
                }
                w->color = x->parent->color;
                x->parent->color = 'B'; w->right->color = 'B';
                rotate_left(t, x->parent); x = t->root;
            }
        } else {                               /* mirror image */
            RBNode *w = x->parent->left;
            if (w->color == 'R') {
                w->color = 'B'; x->parent->color = 'R';
                rotate_right(t, x->parent); w = x->parent->left;
            }
            if (w->right->color == 'B' && w->left->color == 'B') {
                w->color = 'R'; x = x->parent;
            } else {
                if (w->left->color == 'B') {
                    w->right->color = 'B'; w->color = 'R';
                    rotate_left(t, w); w = x->parent->left;
                }
                w->color = x->parent->color;
                x->parent->color = 'B'; w->left->color = 'B';
                rotate_right(t, x->parent); x = t->root;
            }
        }
    }
    x->color = 'B';
}

int rb_delete(RBTree *t, int key) {
    RBNode *N = &t->nil, *z = t->root, *x, *y;
    while (z != N && z->key != key) z = key < z->key ? z->left : z->right;
    if (z == N) return 0;
    y = z;
    char removed = y->color;
    if (z->left == N)       { x = z->right; transplant(t, z, z->right); }
    else if (z->right == N) { x = z->left;  transplant(t, z, z->left); }
    else {
        y = z->right;
        while (y->left != N) y = y->left;
        removed = y->color;
        x = y->right;
        if (y->parent == z) x->parent = y;
        else {
            transplant(t, y, y->right);
            y->right = z->right; y->right->parent = y;
        }
        transplant(t, z, y);
        y->left = z->left; y->left->parent = y;
        y->color = z->color;
    }
    free(z);
    t->s.n--;
    if (removed == 'B') delete_fixup(t, x);
    t->nil.parent = N;
    return 1;
}

int rb_search(const RBTree *t, int key, int *steps) {
    const RBNode *n = t->root;
    int count = 0, found = 0;
    while (n != &t->nil && !found) {
        count++;
        if (key == n->key) found = 1;
        else n = key < n->key ? n->left : n->right;
    }
    if (steps) *steps = count;
    return found;
}

static int height(const RBTree *t, const RBNode *n) {
    if (n == &t->nil) return 0;
    int a = height(t, n->left), b = height(t, n->right);
    return 1 + (a > b ? a : b);
}
int rb_height(const RBTree *t) { return height(t, t->root); }

static void inorder(const RBTree *t, const RBNode *n) {
    if (n == &t->nil) return;
    inorder(t, n->left); printf("%d(%c) ", n->key, n->color); inorder(t, n->right);
}
void rb_inorder(const RBTree *t) { inorder(t, t->root); printf("\n"); }

static void print(const RBTree *t, const RBNode *n, int depth) {
    if (n == &t->nil) return;
    print(t, n->right, depth + 1);
    printf("%*s%d (%c)\n", depth * 6, "", n->key, n->color);
    print(t, n->left, depth + 1);
}
void rb_print(const RBTree *t) { print(t, t->root, 0); }

static void destroy(RBTree *t, RBNode *n) {
    if (n == &t->nil) return;
    destroy(t, n->left); destroy(t, n->right); free(n);
}
void rb_free(RBTree *t) { destroy(t, t->root); rb_init(t); }
