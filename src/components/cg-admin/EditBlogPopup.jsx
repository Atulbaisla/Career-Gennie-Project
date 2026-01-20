import React, { useState, useEffect, useContext } from 'react';
import './EditBlogPopup.css';
import TextEditorAd from '../cg-admin-popup/TextEditorAd'; // Assuming this is the text editor component you're using

function EditBlogPopup({ cancel, post, onUpdate }) {
  const [formData, setFormData] = useState({
    title: post.title,
    excerpt: post.excerpt,
    author: post.author,
    featuredImage: post.featuredImage,
    description: post.description,
    slug: post.slug,
    visibility: post.visibility,
  });

  const [isDataChanged, setIsDataChanged] = useState(false);


  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setIsDataChanged(true);
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        handleInputChange('featuredImage', e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    handleInputChange('featuredImage', '/images/Blog-Banner-Placeholder.png');
  };

  const handleSave = (e) => {
    e.preventDefault();
    onUpdate({ _id: post._id, ...formData });
    setIsDataChanged(false);
  };

  const handleCancel = () => {
    if (isDataChanged) {
      const confirmClose = window.confirm('You have unsaved changes. Do you want to save the changes?');
      if (confirmClose) {
        handleSave(new Event('submit'));
      } else {
        cancel();
        setIsDataChanged(false);
      }
    } else {
      cancel();
    }
  };

  const handleRadioChange = (e) => {
    handleInputChange('visibility', e.target.id);
  };

  return (
    <div className="blog-post-popup-overlay"> {console.log(formData)}
      <div className="blog-post-popup-container">
        <h2>Edit Post</h2>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          className="cancel-btn"
          onClick={handleCancel}
        >
          <path
            d="M18 6L12 12M12 12L6 18M12 12L18 18M12 12L6 6"
            stroke="#252046"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <form onSubmit={handleSave}>
          {/* Image upload section */}
          <div className="bp-text">
            <h4>Featured Image</h4>
            <div className="blog-image-grp">
              <div
                className="blog-image-preview"
                style={{ backgroundImage: `url(${formData.featuredImage})`, cursor: 'pointer', border: '1px solid #e5e5e5' }}
                onClick={() => document.getElementById('blog-upload-img').click()}
              ></div>
              <input
                id="blog-upload-img"
                className="blog-upload-img"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
              <label htmlFor="blog-upload-img">Upload Image</label>
              {formData.featuredImage !== '/images/Blog-Banner-Placeholder.png' && (
                <button type="button" className="remove-btn" onClick={handleRemoveImage}>
                  Remove Image
                </button>
              )}
            </div>
          </div>

          {/* Title */}
          <div className="bp-text">
            <h4>Title</h4>
            <input
              type="text"
              placeholder="Post title"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
            />
          </div>

          {/* Excerpt */}
          <div className="bp-text">
            <h4>Excerpt</h4>
            <input
              type="text"
              placeholder="Post excerpt"
              value={formData.excerpt}
              onChange={(e) => handleInputChange('excerpt', e.target.value)}
            />
          </div>

          {/* Author */}
          <div className="bp-text">
            <h4>Author</h4>
            <input
              type="text"
              placeholder="Post author"
              value={formData.author}
              onChange={(e) => handleInputChange('author', e.target.value)}
            />
          </div>

          {/* Slug */}
          <div className="bp-text">
            <h4>Slug</h4>
            <input
              type="text"
              placeholder="Post URL slug"
              value={formData.slug}
              onChange={(e) => handleInputChange('slug', e.target.value)}
            />
          </div>

          {/* Content */}
          <div className="cg-create-bp">
            <h4>Content</h4>
            <TextEditorAd
              value={formData.description}
              onChange={(value) => handleInputChange('description', value)}
            />
          </div>

          {/* Visibility */}
          <div className="bp-text">
            <h4>Visibility</h4>
            <div className="bp-radio-input-grp">
              <div className="radio-inp-sep">
                <input
                  type="radio"
                  id="visible"
                  name="visibility"
                  checked={formData.visibility === 'visible'}
                  onChange={handleRadioChange}

                />
                <label htmlFor="visible">Publish</label>
              </div>
              <div className="radio-inp-sep">
                <input
                  type="radio"
                  id="draft"
                  name="visibility"
                  checked={formData.visibility === 'draft'}
                  onChange={handleRadioChange}
                />
                <label htmlFor="draft">Draft</label>
              </div>
            </div>
          </div>
          <div className="save-blog-btn-container">
            <button type="submit">Save Blog</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditBlogPopup;


