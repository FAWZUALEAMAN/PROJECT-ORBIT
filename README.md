# ProjectOrbit

Project catalogue and registration portal, deployed on Vercel using Next.js. The catalogue, project management, domain-wide Google Forms, enquiries, and admin access key are preserved. This deployment shares the existing ProjectOrbit backend, so updates remain synchronized. The frontend never receives the backend service token.

## Deployment
- Install Node.js 22 and run `npm install`.
- Configure a Vercel **Secret** named `PROJECTORBIT_BACKEND_TOKEN` for production. It is a service credential to the existing private ProjectOrbit backend; never commit its value or prefix it with NEXT_PUBLIC_.
- Run `npm run dev` for local development after configuring the environment.
- Run `npm run build` to build. Deploy on Vercel using the Next.js framework preset.

Admin authentication is enforced by the existing backend. Edit project availability and Google Form links through the admin portal. No admin keys or service credentials are committed here.

## Troubleshooting admin login

If the admin portal reports that the catalogue backend is not configured, check **Vercel → Project → Settings → Environment Variables**. Add `PROJECTORBIT_BACKEND_TOKEN` with the valid existing catalogue service credential, mark it Sensitive, select Production, and redeploy the latest production deployment. The credential is separate from the admin access key entered on the login page. Do not use a placeholder, commit the credential, or expose it in a client-side environment variable.

After redeploying, open `/api/projects` on the deployed domain: a successful response confirms the catalogue connection. Then test admin login with the existing admin access key. If a connection error remains, verify that the service credential is valid and that the backend is reachable. A GitHub push alone cannot supply a missing environment variable.
