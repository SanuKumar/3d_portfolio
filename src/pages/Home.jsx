import { Suspense, useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import Loader from "../components/Loader";
import Island from "../models/Island";
import Sky from "../models/Sky";
import Bird from "../models/Bird";
import Plane from "../models/Plane";
import HomeInfo from "../components/HomeInfo";
import WebGLErrorBoundary from "../components/WebGLErrorBoundary";

import sakura from "../assets/sakura.mp3";
import { soundoff, soundon } from "../assets/icons";

const Home = () => {
  const audioRef = useRef(new Audio(sakura));
  audioRef.current.volume = 0.4;
  audioRef.current.loop = true;
  const [isRotating, setIsRotating] = useState(false);
  const [currentStage, setCurrentStage] = useState(1);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  useEffect(() => {
    if (isPlayingMusic) {
      audioRef.current.play();
    }

    return () => {
      audioRef.current.pause();
    };
  }, [isPlayingMusic]);

  const adjustIslandForScreenSize = () => {
    let screenScale = null;
    let screenPosition = [0, -6.5, -43];
    let rotation = [0.1, 4.7, 0];

    if (window.innerWidth < 768) {
      screenScale = [0.9, 0.9, 0.9];
    } else {
      screenScale = [1, 1, 1];
    }

    return [screenScale, screenPosition, rotation];
  };

  const adjustPlainForScreenSize = () => {
    let screenScale, screenPosition;

    if (window.innerWidth < 768) {
      screenScale = [1.5, 1.5, 1.5];
      screenPosition = [0, -1.5, 0];
    } else {
      screenScale = [3, 3, 3];
      screenPosition = [0, -4, -4];
    }

    return [screenScale, screenPosition];
  };

  const [islandScale, islandPosition, islandRotation] =
    adjustIslandForScreenSize();

  const [planeScale, planePosition] = adjustPlainForScreenSize();

  return (
    <section className="w-full h-screen relative">
      <div className="absolute top-28 left-0 right-0 z-10 flex items-center justify-center">
        {currentStage && <HomeInfo currentStage={currentStage} />}
      </div>
      <WebGLErrorBoundary
        fallback={
          <div className="w-full h-screen flex flex-col items-center justify-center bg-gradient-to-b from-sky-100 via-blue-50 to-slate-200 px-6 pt-48 text-center">
            <div className="max-w-md rounded-xl bg-white/80 backdrop-blur-sm border border-slate-200 p-6 shadow-sm">
              <p className="text-slate-700 font-medium">
                3D scene is unavailable in this browser.
              </p>
              <p className="text-slate-500 text-sm mt-2">
                Enable WebGL / hardware acceleration in your browser settings to
                explore the interactive island, or jump straight to a section
                below.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link to="/about" className="btn">
                  About
                </Link>
                <Link to="/projects" className="btn">
                  Projects
                </Link>
                <Link to="/contact" className="btn">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        }
      >
        <Canvas
          className={`w-full h-screen bg-transparent ${
            isRotating ? "cursor-grabbing" : "cursor-grab"
          }`}
          camera={{ near: 0.1, far: 1000 }}
        >
          <Suspense fallback={<Loader />}>
            <directionalLight position={[1, 1, 1]} intensity={2} />
            <ambientLight intensity={0.5} />
            {/* <pointLight /> */}
            {/* <spotLight /> */}
            <hemisphereLight
              skyColor="#b1e1ff"
              groundColor="#000000"
              intensity={1}
            />

            <Bird />
            <Sky isRotating={isRotating} />
            <Island
              scale={islandScale}
              position={islandPosition}
              rotation={islandRotation}
              isRotating={isRotating}
              setIsRotating={setIsRotating}
              setCurrentStage={setCurrentStage}
            />
            <Plane
              scale={planeScale}
              position={planePosition}
              isRotating={isRotating}
              rotation={[0, 20, 0]}
            />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
      <div className="absolute bottom-2 left-2">
        <img
          src={!isPlayingMusic ? soundoff : soundon}
          alt="sound"
          className="w-10 h-10 cursor-pointer object-contain"
          onClick={() => setIsPlayingMusic(!isPlayingMusic)}
        />
      </div>
    </section>
  );
};

export default Home;
