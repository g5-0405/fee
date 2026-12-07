import { Carousel } from "./Carousel";
// import { Carousel2 } from "./carousel2";
import { useStudentStore } from "./useStudentStore";
import { useNavigate } from "react-router-dom";   
import { toast } from "react-toastify";
import { Notes } from "./Notes";
import { useAuthStore } from "./useAuthStore";

const imageUrls = [car1, car2, car3, car4];
const App= () => {
  return (
    <div className="hf bg72 fyc">
      <h3>Image Carousel with Swiper Library</h3>

      <div className="fyc bg71 p3 br2 mt2">



        <div className="mt2">
          <Carousel2 images= { imageUrls} />
        </div>
      </div>
    </div>
  );
};

export default App;