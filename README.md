# Know Me - Friendship Quiz

A lightweight, responsive friendship quiz builder. Create a personalized quiz, share a link, and let friends see how well they know you.

## Features

- Ten editable starter questions, with options to add or remove questions.
- Quiz validation and a choice of correct answer for each question.
- Shareable quiz links with a built-in quiz-taking and scoring experience.
- Local quiz storage in the browser.
- Responsive layout for desktop and mobile screens.

## Run locally

This is a static website and does not require a build step or package installation.

From the project directory, start a local web server:

```powershell
python -m http.server 8080
```

Then open <http://localhost:8080> in a browser. Alternatively, open `index.html` directly, but browser storage and sharing work more reliably when served over HTTP.

## Publish with GitHub Pages

1. Push this project to a GitHub repository.
2. Open the repository's **Settings** and select **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/(root)` folder, then save.
5. After the Pages deployment completes, open the URL shown in the Pages settings. It will usually look like `https://<username>.github.io/<repository-name>/`.

The site uses relative references to `style.css` and `script.js`, so it works from the repository root or a GitHub Pages project subpath. Create quiz links after opening the published site; locally generated `file://` and `localhost` addresses cannot be opened by other people.

## Sharing and privacy

Quiz content and its answer key are embedded in the share URL. Anyone with the link can access that data. Scores are calculated in the quiz taker's browser and are not sent back to the quiz creator. The app has no server or account system.
