# next-parallel-slots-dev-repro

`next dev`: after a hard load of `/tabs`, `<Link replace>` between a page and a parallel slot works once, then the way back never applies.

    pnpm install
    pnpm dev   # open http://localhost:3000/tabs, click B, then A: stuck on /tabs/b
    pnpm build && pnpm start   # works in every order
