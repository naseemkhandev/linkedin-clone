# ConnectMe

[Live demo](https://connectme.naseemkhan.dev) · [Case study](https://naseemkhan.dev/projects/connectme)

ConnectMe is a professional network built with React, Express and MongoDB. Create a profile, send a connection request and share posts with your network.

## Run locally

Use Node.js 22 and pnpm. Start MongoDB locally or supply your own database URI. The client and server have separate lockfiles.

1. From the repository root, prepare both services.

   ```sh
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   pnpm --dir server install --frozen-lockfile
   pnpm --dir client install --frozen-lockfile
   ```

2. In `server/.env`, set a unique `JWT_SECRET` (generate one with `openssl rand -hex 32`), Cloudinary credentials for uploads and a Mailtrap token and verified sender for email. Only the public API URL belongs in the client.
3. Run `pnpm --dir server dev`. Check the MongoDB connection in the terminal and open [the API health page](http://localhost:8080/test).
4. In a second terminal run `pnpm --dir client dev` and open [ConnectMe](http://localhost:5173). Keep the origin consistent with `CLIENT_URL`.

The prefilled login belongs to the shared demo. Use fictional data there. Register two local test accounts to send and accept an invitation against a fresh database.

## License

The original client and server code is available under the [ISC License](LICENSE). Third-party packages and artwork retain their own terms.
