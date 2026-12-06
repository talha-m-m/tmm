# Talha Misbah Mohiuddin | Professional Portfolio

A React and TypeScript portfolio covering IT infrastructure, systems administration, and selected software and networking projects. The site uses Vite and client-side hash routes for its case studies.

## Run locally

Use Node.js 24 and npm. In PowerShell, open the portfolio folder and run:

```powershell
npm ci
npm run typecheck
npm run dev
```

Open http://localhost:3000. To check the production bundle, run `npm run build` and then `npm run preview`. Open the URL shown in the terminal.

## Publish to GitHub Pages

1. Create an empty, public GitHub repository named `talha-m-m.github.io` under `talha-m-m`. This gives the portfolio the free address https://talha-m-m.github.io/. Leave the README, license, and .gitignore options unselected because this folder already has its own files. Leave the **Custom domain** field in Pages blank to use the GitHub address.
2. In PowerShell, run the following in the portfolio folder. Review the staged list before committing. It should contain the portfolio source, assets, and workflow.

   ```powershell
   Set-Location -LiteralPath 'F:\Talha\Talha\Portfolio Website'
   git init -b main
   git add .
   git diff --cached --name-only
   git commit -m "Publish portfolio website"
   git remote add origin https://github.com/talha-m-m/talha-m-m.github.io.git
   git push -u origin main
   ```

   For a project repository named `portfolio`, use its HTTPS URL as the remote and open https://talha-m-m.github.io/portfolio/ after deployment. If Git asks for an author identity, set it with `git config user.name` and `git config user.email`, then retry the commit.
3. In the GitHub repository, open **Settings → Pages** and select **GitHub Actions** under **Build and deployment → Source**.
4. Open **Actions → Deploy to GitHub Pages → Run workflow**, select `main`, and run it. This starts the first deployment after Pages is enabled.
5. When the workflow succeeds, open the site from **Settings → Pages → Visit site**.

Future pushes to `main` run the workflow automatically. GitHub Actions installs the locked dependencies, checks TypeScript, builds the site, and deploys the generated `dist/` folder. Git ignores local dependencies, build output, the local build archive, and environment files.

[GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
