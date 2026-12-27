
document.addEventListener("DOMContentLoaded", function () {

    // CREATE POST
    const postButton = document.getElementById("postButton");
    const postInput = document.querySelector(
        "#postInput, #postText, #postContent, .post-input, .create-post-input, input[placeholder*='happening'], textarea"
    );
    const postsContainer = document.getElementById("posts");

    if (postButton && postInput && postsContainer) {
        postButton.addEventListener("click", function () {
            const message = postInput.value.trim();

            if (message === "") {
                alert("Please write something before sharing!");
                return;
            }

            const article = document.createElement("article");
            article.className = "post-card";

            const header = document.createElement("div");
            header.className = "post-header";

            const avatar = document.createElement("div");
            avatar.className = "user-avatar";
            avatar.textContent = "V";

            const info = document.createElement("div");
            info.className = "user-info";

            const name = document.createElement("h4");
            name.textContent = "Velora User";

            const time = document.createElement("span");
            time.textContent = "@vibora_user · Just now";

            info.appendChild(name);
            info.appendChild(time);

            header.appendChild(avatar);
            header.appendChild(info);

            const content = document.createElement("p");
            content.className = "post-content";
            content.textContent = message;

            const actions = document.createElement("div");
            actions.className = "post-actions";

            const likeButton = document.createElement("button");
            likeButton.className = "like-button";
            likeButton.textContent = "♡ Like";

            const commentButton = document.createElement("button");
            commentButton.className = "comment-button";
            commentButton.textContent = "Comment";

            const shareButton = document.createElement("button");
            shareButton.className = "share-button";
            shareButton.textContent = "Share";

            actions.appendChild(likeButton);
            actions.appendChild(commentButton);
            actions.appendChild(shareButton);

            article.appendChild(header);
            article.appendChild(content);
            article.appendChild(actions);

            postsContainer.prepend(article);

            postInput.value = "";
        });
    }

    // LIKE, COMMENT AND SHARE
    document.addEventListener("click", function (event) {

        if (event.target.closest(".like-button")) {
            const button = event.target.closest(".like-button");

            if (button.classList.contains("liked")) {
                button.classList.remove("liked");
                button.textContent = "♡ Like";
            } else {
                button.classList.add("liked");
                button.textContent = "♥ Liked";
            }
        }

        if (event.target.closest(".comment-button")) {
            const comment = prompt("Write your comment:");

            if (comment && comment.trim() !== "") {
                alert("Your comment: " + comment);
            }
        }

        if (event.target.closest(".share-button")) {
            const post = event.target.closest(".post-card");
            const text = post ? post.innerText : "Check out VIBORA!";

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text)
                    .then(function () {
                        alert("Post copied successfully!");
                    })
                    .catch(function () {
                        alert("Unable to copy this post.");
                    });
            } else {
                alert("Clipboard is not supported in this browser.");
            }
        }

    });

    // FOLLOW AND UNFOLLOW
    document.addEventListener("click", function (event) {

        if (event.target.closest(".follow-button")) {
            const button = event.target.closest(".follow-button");

            if (button.classList.contains("following")) {
                button.classList.remove("following");
                button.textContent = "Follow";
            } else {
                button.classList.add("following");
                button.textContent = "Following";
            }
        }

    });

    // NAVIGATION
    document.querySelectorAll("nav a").forEach(function (link) {
        link.addEventListener("click", function (event) {
            event.preventDefault();

            const page = link.textContent.trim();

            if (page === "Home") {
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            } else if (page === "Explore") {
                document.querySelector(".stories")?.scrollIntoView({
                    behavior: "smooth"
                });
            } else if (page === "Profile") {
                document.querySelector(".profile-card")?.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

});
