import { Player } from "@lottiefiles/react-lottie-player";
import loader from "../assets/loader.json";

export default function Loader() {
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black">
      <Player
        autoplay
        loop
        src={loader}
        style={{
          width: "200px",
          height: "200px",
        }}
      />
    </div>
  );
}