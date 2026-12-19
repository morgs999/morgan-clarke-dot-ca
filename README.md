# morganclarke.ca

Option 1: Cloudflare Pages (recommended)
In the Cloudflare dashboard, go to Workers & Pages → Create → Pages → Connect to Git, and pick your repo.
Build settings:
Framework preset: Vite (or React)
Build command: npm run build
Output directory: dist
Deploy. You get a yourproject.pages.dev URL, and every push to main redeploys automatically.

Connecting your domain

Cloudflare is probably what your domain's DNS is already on. Check whether your domain appears in the Cloudflare dashboard.

If it's there: open your Pages project, go to Custom domains → Set up a domain, and add it. Cloudflare creates the DNS record and SSL certificate for you.
If it isn't: add the site to Cloudflare, then at GoDaddy change the nameservers to the two Cloudflare gives you. The domain stays registered at GoDaddy, but Cloudflare handles DNS. Propagation can take anywhere from minutes to a day. Then add the custom domain in Pages as above.