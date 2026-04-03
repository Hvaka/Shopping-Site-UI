const WomenCollection = (props) => {
    const {image1,image2,image3,image4,image5,image6} = props.ladiesCategory;
    return (
       <div>
        <div className="bannerSection">
      <div className="bannerBox">
        <img src="/assets/LadiesBanner.gif" alt="banner" />
      </div>
    </div>
      <h2>{props.ladiesCategory.title}</h2>
      <div className="collectionsSection">
        <img src={image1} alt="image1" />
        <img src={image2} alt="image2" />
        <img src={image3} alt="image3" />
        <img src={image4} alt="image4" />
        <img src={image5} alt="image5" />
        <img src={image6} alt="image6" />
      </div>
    </div>
    );
};

export default WomenCollection; 