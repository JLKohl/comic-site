# Overview

This project is a continuation of my comic site. Over the past two weeks, I have added an admin panel to add and edit comics and characters. I have also added Google OAuth so that the admin panel is protected and only authorized users can get to it. This was done so that I could learn more about adding administrative panels to a site and how to protect them with Google OAuth.

[Software Demo Video](https://youtu.be/w_6Dm66SEm4?si=m86LVBPeJfY8SBGD)

# Development Environment

## Tools

- [Node.js](https://nodejs.org/) (v26.4.0): runs JavaScript tools on my computer
- [npm](https://www.npmjs.com/) (11.17.0): installs packages
- [Vite](https://vite.dev/) (8.3.5): dev server and build tool
- [ESLint](https://eslint.org/) (10.14.0): checks code for mistakes
- [.NET SDK](https://dotnet.microsoft.com/download) (10.0.101): runs the C# API
- [MySQL](https://www.mysql.com/) (26.7.0): database for the comics and characters
- [VS Code](https://code.visualstudio.com/) (1.140.1): code editor
- [Git](https://git-scm.com/) (2.52.0): version control
- [REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) (0.25.1): VS Code extension by Huachao Mao, used with `ComicApi.http` to test the endpoints
- [Claude Code](https://claude.com/download) (Claude Opus 5.5): AI assistant used in VS Code for explaining TypeScript and React concepts, finding reference code for concepts that were not understood, and spell checking work. Used to hold onto and help manage the work timeline and schedule. Used several times when multiple components needed correction at once, such as a missing space in "Bearer ", and to identify line numbers of errors that needed corrections. Also used to compile and add commits and messages to README5.md.
- [Google Cloud Console](https://console.cloud.google.com/): set up the OAuth Client ID
- [.NET user-secrets](https://learn.microsoft.com/aspnet/core/security/app-secrets): keeps private settings out of GitHub


## Languages and Libraries

- [React](https://react.dev/) (19.3.1)
- [React Router](https://reactrouter.com/) (8.5.1)
- [TypeScript](https://www.typescriptlang.org/) (6.0.3)
- [C#](https://learn.microsoft.com/dotnet/csharp) (14): Language used to write the API.
- [ASP.NET Core](https://learn.microsoft.com/aspnet/core) (10): Web framework that handles routes (`MapGet`), requests, and JSON responses.
- [MySqlConnector](https://mysqlconnector.net) (2.6.2): Library that connects to MySQL and runs SQL. 
- [Microsoft.AspNetCore.OpenApi](https://www.nuget.org/packages/Microsoft.AspNetCore.OpenApi/10.0.1) (10.0.1): Generates a description of the API's endpoints in development.
- [Microsoft.OpenApi](https://www.nuget.org/packages/Microsoft.OpenApi) (2.7.5): supporting package for Microsoft.AspNetCore.OpenApi.
- [@react-oauth/google](https://www.npmjs.com/package/@react-oauth/google) (0.13.5): Google sign-in button
- [Google.Apis.Auth](https://www.nuget.org/packages/Google.Apis.Auth) (1.78.0): checks Google tokens in the API

# Sprint 5 Changes

## Commits: comic-site

| Commit | Date | Message |
|--------|------|---------|
| [e8fd154](https://github.com/JLKohl/comic-site/commit/e8fd1544fefea1f8f1d3201abeb6bf26ba28f8a4) | 2026-11-17 | added and Admin page |
| [1297868](https://github.com/JLKohl/comic-site/commit/1297868d84196e6ec8a3d8214b3cbcc3f3b13699) | 2026-11-19 | added to admin.tsx |
| [87380ac](https://github.com/JLKohl/comic-site/commit/87380ac6bdf5479e789d54d2ef6d3ddc90c4b8e0) | 2026-11-22 | add a POST function |
| [c98e570](https://github.com/JLKohl/comic-site/commit/c98e570de6849c8939593ce94b568b9ca79a3bc1) | 2026-11-23 | added a form to the comic site |
| [f36573a](https://github.com/JLKohl/comic-site/commit/f36573a91b33eab820b6567a86a3684fc295a1a1) | 2026-11-23 | added the updatre comic function to adminApi |
| [6fe739b](https://github.com/JLKohl/comic-site/commit/6fe739bd1620a1feb8e50388c35205bdf1de7781) | 2026-11-23 | created a comic dropdown component |
| [e5835b8](https://github.com/JLKohl/comic-site/commit/e5835b812cb70a4b44532ed1707b016500cbfaf0) | 2026-11-23 | completed the Form for editing comics |
| [d0da4f2](https://github.com/JLKohl/comic-site/commit/d0da4f274f9a82a8f990b4a914982f49015b5224) | 2026-11-26 | added auto reload to the list so that it will take the item off the list. |
| [038adb9](https://github.com/JLKohl/comic-site/commit/038adb92640761dee36c53350f9259790cb54183) | 2026-11-26 | added some check for the title and no negative numbers in the episode |
| [5226df0](https://github.com/JLKohl/comic-site/commit/5226df052351a49b785cb80a77a84873c782f5ec) | 2026-11-27 | Worked on add character Form and Edit Character form |
| [7b74271](https://github.com/JLKohl/comic-site/commit/7b742715731486f78c75462aff7dc45f031afc1e) | 2026-11-28 | added characterSelect and Edit Charcter Form |
| [688a9d1](https://github.com/JLKohl/comic-site/commit/688a9d14d0bde2b1a2a80b1ea152d4b00fd7514d) | 2026-11-28 | fixed the Edit Form and Edit |
| [7ae9d02](https://github.com/JLKohl/comic-site/commit/7ae9d02d7a582175594a865742137b54ad3661ad) | 2026-11-28 | Fixed the headings on the page |
| [f976455](https://github.com/JLKohl/comic-site/commit/f9764551fa2d0ee44331f3e7b04d0f2a1c52330b) | 2026-11-28 | added Oauth to the site for admin |
| [784edc0](https://github.com/JLKohl/comic-site/commit/784edc0934b470cd6f3651baf63b46031f2c26a5) | 2026-11-28 | finsihed Google Oauth |
| [ddc153e](https://github.com/JLKohl/comic-site/commit/ddc153e92fc6938dcae943b58fd9d048b6a46f9c) | 2026-11-28 | corrected token usage in admin.Api |

## Commits: [ComicApi](https://github.com/JLKohl/ComicApi)

| Commit | Date | Message |
|--------|------|---------|
| [bc8dc93](https://github.com/JLKohl/ComicApi/commit/bc8dc9300ee90e3e384f15a230faf7c2ba9b4ee2) | 2026-11-17 | created an admin route |
| [6b0c615](https://github.com/JLKohl/ComicApi/commit/6b0c615ee4ab5040ec046279716cf3aa77fe3a42) | 2026-11-17 | added an admin check route for testing and an IsAdmin function |
| [508bcbb](https://github.com/JLKohl/ComicApi/commit/508bcbbf6cc5566abb8a79e44847ac0effead087) | 2026-11-19 | added new route |
| [5fe25bf](https://github.com/JLKohl/ComicApi/commit/5fe25bfbc6962efa7a2953fbbf422740a2066758) | 2026-11-21 | added a delete route. |
| [c657271](https://github.com/JLKohl/ComicApi/commit/c6572718129442095c7e5233bed7ae6fe1630aa3) | 2026-11-23 | created a PUT route for adding a new comic |
| [e9afd5f](https://github.com/JLKohl/ComicApi/commit/e9afd5ffc5316490f758269169712d5607ee6e91) | 2026-11-23 | deleted extra line that was missed earlier. |
| [3bf1003](https://github.com/JLKohl/ComicApi/commit/3bf100325eb7bb5309fb2d8bc6c21dd3c83c2cf8) | 2026-11-26 | added checks for white space in the API |
| [e92c43b](https://github.com/JLKohl/ComicApi/commit/e92c43bc0743e286924b5bca9f5de2100bc55dfa) | 2026-11-27 | finished character post  route |
| [cc9537f](https://github.com/JLKohl/ComicApi/commit/cc9537ff29e5351f015929d77df7cda4a8cb5c9c) | 2026-11-27 | finished PUT route editing characters. |
| [d9410d8](https://github.com/JLKohl/ComicApi/commit/d9410d8c81a7da389bf96a6c5ff702f101a8c240) | 2026-11-27 | Added Character delete route |
| [c3eb529](https://github.com/JLKohl/ComicApi/commit/c3eb5296db203b093954ad528646ef320db421f4) | 2026-11-28 | added google Oauth packages |
| [3e8b9e0](https://github.com/JLKohl/ComicApi/commit/3e8b9e01ee4e5602134a809f076d826230ece6a3) | 2026-11-28 | Changed how tokens are handled int Program.cs |
| [e431e47](https://github.com/JLKohl/ComicApi/commit/e431e4736c0dd5f4f9a8c89b7db28674c5178c44) | 2026-11-28 | had Claude fix some type-os for me thorugh out program |

# Useful Websites

- [react.dev](https://react.dev/learn)
- [tutorialspoint](https://www.tutorialspoint.com/reactjs/index.htm)
- [Google Sign-In for Web](https://developers.google.com/identity/gsi/web/guides/overview)
- [Verify the Google ID Token](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token)
- [@react-oauth/google](https://www.npmjs.com/package/@react-oauth/google)

# Future Work

- Add a log out button to the admin page.
- Make a more user-friendly front end.
- Break some of the code out into more components.
- Add actual comics to the database that can be displayed on the website.
- Add pictures to name links in characters and character details.


