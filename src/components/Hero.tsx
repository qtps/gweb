import { useRef, useState } from "react";



const Hero = () => {

    const [currentIndex, setCurrentIndex] = useState(initialState:1);
    const [hasClicked, sethasClicked] = useState(initialState:false);  
    const [isLoading, setLoading] = useState(initialState:true;);
    const [loadedVideos, setLoadedVideos] = useState(initialState:0);

    const totalVideos = 5; // Example total number of videos
    const nextVdRef = useRef(null);


   

    const handleMiniVdClick = () => {

        setHasClicked(true);


        setCurrentIndex(value:(prevIndex) => prevIndex + 1);
    
}




  return (
    <div className="relative h-dvh w-screen overflow-x-hidden">
      <div id="video-frame" className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75 ">
        <div className="mask-clip-path absolute-center absolute
        z-50 size-64 cursor-pointer overflow-hidden rounded-lg ">

            <div>
                Mini Video Player
            </div>

        </div>

      </div>
    </div>
  );
};

export default Hero;
