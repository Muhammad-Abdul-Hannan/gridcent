import React, { useEffect, useState } from "react";
import { avatar } from "../assets/importing.js";

const ProfileImage = ({ src, alt, className = "" }) => {
  const [currentSrc, setCurrentSrc] = useState(avatar);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!src) {
      setCurrentSrc(avatar);
      setLoading(false);
      return;
    }

    setLoading(true);
    setCurrentSrc(avatar);

    const img = new Image();
    img.src = src;

    img.onload = () => {
      setCurrentSrc(src);
      setLoading(false);
    };

    img.onerror = () => {
      setCurrentSrc(avatar);
      setLoading(false);
    };
  }, [src]);

  return (
    <div className={`profile-image-wrapper ${className}`}>
      <img
        src={currentSrc}
        alt={alt || "Profile"}
        loading="lazy"
        className={`profile-image ${loading ? "is-loading" : "is-loaded"}`}
      />
    </div>
  );
};

export default ProfileImage;