/* Menu program: AVL vs Red-Black tree comparison */
#include <stdio.h>
#include "trees.h"

static int read_int(const char *msg, int *v) {
    int r;
    printf("%s", msg);
    while ((r = scanf("%d", v)) != 1) {
        if (r == EOF) return 0;
        scanf("%*s");
        printf("Please enter a whole number: ");
    }
    return 1;
}

static void compare(const AVLTree *a, const RBTree *r) {
    long wa = a->s.cmp + 3 * a->s.rot + a->s.fix;
    long wr = r->s.cmp + 3 * r->s.rot + r->s.fix;
    printf("\n%-28s %8s %10s\n", "Measure", "AVL", "Red-Black");
    printf("%-28s %8d %10d\n", "Nodes", a->s.n, r->s.n);
    printf("%-28s %8d %10d\n", "Height", avl_height(a), rb_height(r));
    printf("%-28s %8ld %10ld\n", "Insert comparisons", a->s.cmp, r->s.cmp);
    printf("%-28s %8ld %10ld\n", "Rotations", a->s.rot, r->s.rot);
    printf("%-28s %8ld %10ld\n", "Balance checks / recolors", a->s.fix, r->s.fix);
    printf("%-28s %8ld %10ld\n", "Total work", wa, wr);
    printf("Less work: %s\n", wa < wr ? "AVL" : wr < wa ? "Red-Black" : "Tie");
}

int main(void) {
    AVLTree a;
    RBTree r;
    int choice, n, k, i, sa, sr;
    avl_init(&a);
    rb_init(&r);

    for (;;) {
        printf("\n1.Insert  2.Delete  3.Search  4.Show trees  5.Compare  6.Clear  0.Exit\n");
        if (!read_int("Choice: ", &choice) || choice == 0) break;
        if (choice == 1 || choice == 2) {
            if (!read_int("How many values? ", &n)) break;
            printf("Enter the values: ");
            for (i = 0; i < n && read_int("", &k); i++) {
                if (choice == 1) {
                    if (avl_insert(&a, k)) rb_insert(&r, k);
                    else printf("%d is a duplicate, skipped\n", k);
                } else {
                    if (avl_delete(&a, k)) rb_delete(&r, k);
                    else printf("%d is not in the tree\n", k);
                }
            }
        } else if (choice == 3) {
            if (!read_int("Value to search: ", &k)) break;
            int fa = avl_search(&a, k, &sa), fr = rb_search(&r, k, &sr);
            printf("AVL: %s in %d step(s)\n", fa ? "found" : "not found", sa);
            printf("Red-Black: %s in %d step(s)\n", fr ? "found" : "not found", sr);
        } else if (choice == 4) {
            printf("\nAVL tree (root at the left):\n"); avl_print(&a);
            printf("Sorted: "); avl_inorder(&a);
            printf("\nRed-Black tree (root at the left):\n"); rb_print(&r);
            printf("Sorted: "); rb_inorder(&r);
        } else if (choice == 5) {
            compare(&a, &r);
        } else if (choice == 6) {
            avl_free(&a); rb_free(&r);
            printf("Cleared.\n");
        } else printf("Invalid choice.\n");
    }
    avl_free(&a);
    rb_free(&r);
    return 0;
}
