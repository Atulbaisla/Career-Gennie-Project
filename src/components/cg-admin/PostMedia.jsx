import React, { useState, useContext, useEffect } from 'react';
import './PostMedia.css';
import UploadMedia from '../cg-admin-popup/UploadMedia';
import GlobalContext from '../context/GlobalContext';
import MediaEdit from '../cg-admin-popup/MediaEdit';

export default function PostMedia() {
  const { backServer } = useContext(GlobalContext);
  const [allMedia, setAllMedia] = useState([]);
  const [selectMedia, setSelectMedia] = useState();
  const [openEditmediaPopup, setOpenMediaeditPopup] = useState(false);
  const [mediaToEdit, setMediaToEdit] = useState({});
  const [isChange, setIsChange] = useState(false);


  const uploadFile = async (e) => {
    try {
      const formData = new FormData();
      formData.append("url", e.target.files[0]);
      const response = await fetch(`${backServer}/cg/upload`, {
        method: "POST",
        body: formData
      });
      const backData = await response.json();
      setAllMedia([...allMedia, backData.medias])
      setSelectMedia(backData.medias.url)
    } catch (err) {
      console.log("Image upload error!", err);
    }
  }

  useEffect(() => {
    const fetchMedia = async () => {
      try {
        const response = await fetch(`${backServer}/cg/all-media`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        const media = await response.json();
        setAllMedia(media.medias);
      } catch (err) {
        console.log('All media error!', err);
      }
    };
    fetchMedia();
  }, [isChange]);

  return (
    <>
      <div className="pm-uploadedImagesPrev">
        <div className="upload-media-image">
          <h2>Media</h2>
          <button ><label className="select-files-button" htmlFor="fileUpload">
            Upload Image
          </label>
            <input
              type="file"
              id="fileUpload"
              multiple
              accept="image/*"
              onChange={uploadFile}
              style={{ display: "none" }}
            /></button>

        </div>

        <div className="uploaded-images">
          {
            allMedia.length > 0 ?
              [...allMedia].reverse().map((element, index) => {
                const { title, url, alt, description, type } = element;
                return (
                  <div className="UploadedImagesShow">

                    <div className="image-preview">
                      <div className='ip-preview-img'>
                        <img
                          src={`${backServer}/uploads/${url}`}
                          alt={alt || title}
                          style={{ width: '100%', height: '180px', objectFit: 'cover' }}
                        />
                        <i onClick={(e) => {
                          e.stopPropagation();
                          setMediaToEdit({ title, url, alt, description });
                          setOpenMediaeditPopup(true);
                        }} className="edit-icon fa-regular fa-pen-to-square"></i>
                      </div>
                      {openEditmediaPopup && (
                        <MediaEdit
                          cancel={() => setOpenMediaeditPopup(false)}
                          media={mediaToEdit}
                          change={() => setIsChange(!isChange)}
                        />
                      )}
                    </div>
                    <p>{title.length > 10 ? title.slice(0, 10) + '...' : title}</p>
                    <p style={{ textTransform: 'uppercase', color: "#999" }}>{type}</p>
                  </div>
                );
              })
              : <h4>No media found!</h4>
          }
        </div>
      </div>
    </>
  );
}
