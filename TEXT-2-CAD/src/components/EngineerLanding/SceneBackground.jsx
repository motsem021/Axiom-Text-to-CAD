export default function SceneBackground({ canvasRef }) {
  return (
    <>
      <div className="eng-canvas" ref={canvasRef} aria-hidden="true" />
      <div className="eng-shade" />
    </>
  );
}
