function ImageCard({ image }) {
  return (
    <div className="image-card">
      <img src={image.url} alt="" className="gif" />
      <img src={image.hoverUrl} alt="" className="hover-image" />
      <p>{image.title}</p>
    </div>
  );
}

export default ImageCard;
