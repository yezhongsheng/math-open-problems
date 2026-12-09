#!/usr/bin/env python3
"""Sync this site into the main site's math/ folder.

The standalone repository (yezhongsheng/math-open-problems) and the personal
site (yezhongsheng/yezhongsheng.github.io) both serve the same tracker. The
personal site keeps a copy under math/.

Usage (from any directory; the script locates the repo from its own path):

    python math-open-problems/tools/sync-main-site.py
"""
import os
import shutil

# folder that holds this repo
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARENT = os.path.dirname(REPO)

SRC = REPO
DST = os.path.join(PARENT, 'github-pages', 'math')

# top-level files that are mirrored
TOP_FILES = ['index.html', 'home.html', 'problems.html', 'community.html', 'disciplines.html',
             'sources.html', 'verify.html',
             'agent.txt', 'join.txt', 'join.zh.txt', 'llms.txt',
             'sitemap.xml', 'robots.txt',
             'LICENSE', 'NOTICE', 'CITATION.cff', 'VERIFY.md',
             'README.md', 'CONTRIBUTING.md']
# whole directories that are mirrored
TOP_DIRS = ['assets', 'data', 'api', 'problems', 'public', 'certificates']


def copy_tree(src_dir, dst_dir):
    """Copy every file of src_dir into dst_dir; return the count."""
    n = 0
    for root, _dirs, files in os.walk(src_dir):
        rel = os.path.relpath(root, src_dir)
        target = dst_dir if rel == '.' else os.path.join(dst_dir, rel)
        os.makedirs(target, exist_ok=True)
        for name in files:
            shutil.copy2(os.path.join(root, name), os.path.join(target, name))
            n += 1
    return n


def prune(dst_dir, src_dir, removed):
    """Remove files under dst_dir that no longer exist under src_dir."""
    for root, _dirs, files in os.walk(dst_dir, topdown=False):
        for name in files:
            tp = os.path.join(root, name)
            rel = os.path.relpath(tp, dst_dir)
            if not os.path.exists(os.path.join(src_dir, rel)):
                os.remove(tp)
                removed.append(rel.replace('\\', '/'))
        # drop directories that ended up empty
        try:
            if not os.listdir(root) and os.path.abspath(root) != os.path.abspath(dst_dir):
                os.rmdir(root)
        except OSError:
            pass


def main():
    if not os.path.isdir(SRC):
        raise SystemExit('source not found: ' + SRC)
    os.makedirs(DST, exist_ok=True)

    copied = 0
    for f in TOP_FILES:
        s = os.path.join(SRC, f)
        if os.path.exists(s):
            shutil.copy2(s, os.path.join(DST, f))
            copied += 1

    for d in TOP_DIRS:
        s = os.path.join(SRC, d)
        if not os.path.isdir(s):
            continue
        target = os.path.join(DST, d)
        os.makedirs(target, exist_ok=True)
        copied += copy_tree(s, target)

    removed = []
    # stale files inside the mirrored directories
    for d in TOP_DIRS:
        s = os.path.join(SRC, d)
        target = os.path.join(DST, d)
        if os.path.isdir(s) and os.path.isdir(target):
            prune(target, s, removed)
    # stale top-level entries (e.g. the old single-file css/ and js/ folders)
    keep = set(TOP_FILES) | set(TOP_DIRS)
    for name in list(os.listdir(DST)):
        if name in keep:
            continue
        tp = os.path.join(DST, name)
        if os.path.isdir(tp):
            shutil.rmtree(tp)
            removed.append(name + '/')
        else:
            os.remove(tp)
            removed.append(name)

    print('copied %d files into %s' % (copied, DST))
    if removed:
        print('removed %d stale entries:' % len(removed))
        for r in sorted(removed):
            print('  -', r)
    else:
        print('no stale entries')


if __name__ == '__main__':
    main()
