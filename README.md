# ProjectOrbit

Project catalogue and registration portal, deployed on Vercel using Next.js. The catalogue, project management, domain-wide Google Forms, enquiries, and admin access key are preserved. This deployment shares the existing ProjectOrbit backend, so updates remain synchronized. The frontend never receives the backend service token.

## Deployment
- Install Node.js 22 and run `npm install`.
- Configure a Vercel **Secret** named `PROJECTORBIT_BACKEND_TOKEN` for production. It is a service credential to the existing private ProjectOrbit backend; never commit its value or prefix it with NEXT_PUBLIC_.
- Run `npm run dev` for local development after configuring the environment.
- Run `npm run build` to build. Deploy on Vercel using the Next.js framework preset.

Admin authentication is enforced by the existing backend. Edit project availability and Google Form links through the admin portal. No admin keys or service credentials are committed here.
