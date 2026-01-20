import React, { useState, useContext } from "react";
import "./BlogpostPopup.css";
import TextEditorAd from "./TextEditorAd";
import GlobalContext from "../context/GlobalContext";
import UploadMedia from "./UploadMedia";

export default function BlogpostPopup({ cancel, isChange }) {
  const { backServer } = useContext(GlobalContext);

  const [blogData, setBlogData] = useState({
    visibility: "",
    image: "/images/Blog-Banner-Placeholder.png",
    editorContent: "",
    title: "",
    excerpt: "",
    author: "",
    slug: "",
    isDataChanged: false,
    openUploadMediaPopup: false,
  });

  const updateField = (field, value) => {
    setBlogData((prev) => ({
      ...prev,
      [field]: value,
      isDataChanged: true, // auto-track changes
    }));
  };

  const handleInputClick = (event) => {
    event.preventDefault();
    updateField("openUploadMediaPopup", true);
  };

  const handleRadioChange = (e) => {
    updateField("visibility", e.target.id);
  };

  const handleRemoveImage = () => {
    updateField("image", "/images/Blog-Banner-Placeholder.png");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const formattedSlug = blogData.slug ? blogData.slug.trim().toLowerCase().replace(/\s+/g, "-") : blogData.title.trim().toLowerCase().replace(/\s+/g, "-");

    const data = {
      visibility: blogData.visibility,
      editorContent: blogData.editorContent,
      image: blogData.image,
      title: blogData.title,
      excerpt: blogData.excerpt,
      author: blogData.author,
      slug: formattedSlug,
    };

    console.log(blogData.slug)

    localStorage.setItem("blogpostData", JSON.stringify(data));
    updateField("isDataChanged", false);

    try {
      const response = await fetch(`${backServer}/cg/add-post`, {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const responseData = await response.json();
      if (!responseData.success) {
        alert("This slug already exists. Please choose another one.");
        return;
      }
      if (typeof isChange === "function") {
        isChange();
      }
      cancel();
      window.location.reload();
    } catch (error) {
      console.error("Error saving blog post:", error);
    }
  };

  const handleCancel = () => {
    if (blogData.isDataChanged) {
      const confirmClose = window.confirm(
        "You have unsaved changes. Do you want to save the blog post before closing?"
      );
      if (confirmClose) {
        handleSave(new Event("submit"));
      } else {
        cancel();
        updateField("isDataChanged", false);
      }
    } else {
      cancel();
    }
  };

  return (
    <>
      <div className="blog-post-popup-overlay">
        <div className="blog-post-popup-container">
          <h2>New Post</h2>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            className="cancel-btn"
            onClick={handleCancel}
          >
            <path
              d="M18 6L12 12M12 12L6 6M12 12L6 18M12 12L18 18"
              stroke="#252046"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <form onSubmit={handleSave}>
            <div className="bp-text">
              <h3>Featured Image</h3>
              <div className="blog-image-grp">
                <div
                  className="blog-image-preview"
                  style={{
                    backgroundImage: `url(${blogData.image})`,
                    cursor: "pointer",
                    border: "1px solid #e5e5e5",
                  }}
                  onClick={() =>
                    document.getElementById("blog-upload-img").click()
                  }
                />
                <input
                  id="blog-upload-img"
                  className="blog-upload-img"
                  type="file"
                  accept="image/*"
                  onClick={handleInputClick}
                  style={{ display: "none" }}
                />
                <label
                  style={{ cursor: "pointer" }}
                  onClick={() =>
                    document.getElementById("blog-upload-img").click()
                  }
                >
                  Choose Image
                </label>
                {blogData.openUploadMediaPopup && (
                  <UploadMedia
                    cancel={() => updateField("openUploadMediaPopup", false)}
                    url={(url) => updateField("image", url)}
                  />
                )}
                {blogData.image !==
                  "/images/Blog-Banner-Placeholder.png" && (
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={handleRemoveImage}
                    >
                      Remove Image
                    </button>
                  )}
              </div>
            </div>

            {/* Title */}
            <div className="bp-text">
              <h3>Title</h3>
              <input
                type="text"
                placeholder="About your latest product."
                value={blogData.title}
                required
                onChange={(e) => updateField("title", e.target.value)}
              />
            </div>

            {/* Excerpt */}
            <div className="bp-text">
              <h3>Excerpt</h3>
              <input
                type="text"
                placeholder="Add a summary of the post..."
                value={blogData.excerpt}
                onChange={(e) => updateField("excerpt", e.target.value)}
                required
              />
            </div>

            {/* Author */}
            <div className="bp-text">
              <h3>Author</h3>
              <input
                type="text"
                placeholder="Author Name"
                value={blogData.author}
                onChange={(e) => updateField("author", e.target.value)}
                required
              />
            </div>

            {/* Slug */}
            <div className="bp-text">
              <h3>Slug</h3>
              <input
                type="text"
                placeholder="Slug URL"
                value={blogData.slug}
                onChange={(e) => updateField("slug", e.target.value)}
              />
            </div>

            {/* Content */}
            <div className="cg-create-bp">
              <h3>Content</h3>
              <TextEditorAd
                value={blogData.editorContent}
                onChange={(value) => updateField("editorContent", value)}
              />
            </div>

            {/* Visibility */}
            <div className="bp-text" id="inp-addSpacing">
              <h3>Visibility</h3>
              <div className="bp-radio-input-grp">
                <div className="radio-inp-sep">
                  <input
                    type="radio"
                    id="visible"
                    name="visibility"
                    onChange={handleRadioChange}
                    checked={blogData.visibility === "visible"}
                    required
                  />
                  <label htmlFor="visible">Publish</label>
                </div>
                <div className="radio-inp-sep">
                  <input
                    type="radio"
                    id="draft"
                    name="visibility"
                    onChange={handleRadioChange}
                    checked={blogData.visibility === "draft"}
                    required
                  />
                  <label htmlFor="draft">Draft</label>
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="save-blog-btn-container">
              <button type="submit">Save Blog</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
