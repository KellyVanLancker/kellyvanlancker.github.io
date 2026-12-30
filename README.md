# kellyvanlancker.github.io

The website rebuilds itself a minute or two after every change you save ("commit") on GitHub.

## Write a blog post

1. On the main page of this repository, choose **Add file > Create new file**.
2. As the name, type `_posts/` followed by the date and a short title, for example `_posts/2027-01-15-my-new-paper.md`. Use hyphens instead of spaces, and end with `.md`. (GitHub creates the `_posts` folder with your first post.)
3. Paste this and write your text below the second line of dashes:

   ```
   ---
   title: "The title of my post"
   ---

   My first paragraph. This one also shows as the summary on the blog page.

   ## A heading

   Some **bold** text and a [link](https://example.com).
   ```

4. Click **Commit changes**.

To change or remove a post, open it in `_posts` and use the pencil or the **...** menu.

- **Picture:** upload it to `images/blog`, then write `![Short description](/images/blog/my-picture.jpg)`.
- **Formulas:** add the line `math: true` under the title, then write `$$ \hat\theta = \bar Y_1 - \bar Y_0 $$`.

## Add a paper

Open `_data/publications.yml`, click the pencil, copy one block to the top and change the text. The papers page and the home page both update.

## Add a talk or workshop

Same idea, in `_data/events.yml`. Add the line `upcoming: true` to list something as upcoming, and remove that line once it is over.

## Update the CV

Upload a new file with the exact name `CV.pdf` to the main folder.
