const Collections = (props) => {
  const {title,image1,image2,image3,image4,image5,image6} = props.gentsCategory;
  return (
    <div>
      <h2>{props.gentsCategory.title}</h2>
      <div className="collectionsSection">
        <img src={image1} alt="collection1" />
        <img src={image2} alt="collection2" />
        <img src={image3} alt="collection3" />
        <img src={image4} alt="collection4" />
        <img src={image5} alt="collection5" />
        <img src={image6} alt="collection6" />
      </div>
    </div>
    
  );
};

export default Collections;