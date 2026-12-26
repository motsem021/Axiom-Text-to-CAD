import { useRef } from "react";
import useThreeScene from "../../hooks/useThreeScene";
import { landingScene } from "../../three/scenes/landing.js";
import SceneBackground from "./SceneBackground";
import Header from "./Header";
import Hero from "./Hero";
import "./EngineerLanding.css";

export default function EngineerLanding({ onStart }) {
  const root = useRef(null);
  const canvasRef = useThreeScene(root, landingScene);

  return (
    <div className="eng" ref={root}>
      <SceneBackground canvasRef={canvasRef} />
      <Header />
      <Hero onStart={onStart} />
    </div>
  );
}
