# Casing Design Tool

Files:
- app/index.html            the tool (build-47)
- main.js                   opens the tool in a desktop window (Electron)
- package.json              app and build settings
- build/icon.png            app icon
- scripts/check.js          stops the build if the tool file is missing or broken
- .github/workflows/build.yml   builds the Windows exe on GitHub (Actions > Build Windows app > Run workflow)
- .github/workflows/pages.yml   publishes the tool online (Settings > Pages > Source: GitHub Actions)

Online link after publishing: https://USERNAME.github.io/REPO-NAME/
