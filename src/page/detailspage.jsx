import React from "react";
import "./detailpage.css";
import DetailMain from "./detailpagemain";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import PhotoTour from "./phototour";

// const [isPhotosPage , setIsPhotosPage] = useState(false)

// yaha pr param sy flag check krna hai 

// setIsphotPage(True)

function DetailPage({id}) {

  const {search} = useLocation();
  const queryparams = new URLSearchParams(search);
  const show = queryparams.get("show");
  const [photoId, setPhotoId] = useState(false);

  useEffect(() => {
    if (show === "true") {
      setPhotoId(true);
    } else {
      setPhotoId(false);
    }
  }, [show]);

  console.log(show)

  return ( 
    
    <div className="w-full pr-40 pl-40" >
      {photoId ?  (<PhotoTour/>  ) : (<DetailMain id={id} />)

      }
      
    </div>
  );
}

export default DetailPage;
