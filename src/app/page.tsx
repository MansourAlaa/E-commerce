import FetchAllCategories from "./_components/FetchAllCategories/FetchAllCategories";
import MainSliderSwiper from "./_components/MainSliderSwiper/MainSliderSwiper";
import Productpage from "./products/page";

export default function Home() {
  return <>
    <MainSliderSwiper/>
    <FetchAllCategories/>
    <Productpage/>
  </>
}
