import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(Draggable);

const Cube = () => {
  const sceneRef = useRef(null);
  const cubeRef = useRef(null);

  useGSAP(() => {
    if (!sceneRef.current || !cubeRef.current) return;

    let rotationX = -30;
    let rotationY = 45;
    let startX = 0;
    let startY = 0;

    Draggable.create(sceneRef.current, {
      type: "x,y",
      onPress(e) {
        startX = e.clientX;
        startY = e.clientY;
      },
      onDrag(e) {
        const deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;

        rotationY += deltaX * 0.3;
        rotationX -= deltaY * 0.3;

        rotationX = Math.max(-90, Math.min(90, rotationX));

        gsap.set(cubeRef.current, {
          rotationX,
          rotationY,
        });

        startX = e.clientX;
        startY = e.clientY;
      },
    });
  });

  return (
    <div className="h-screen bg-neutral-950 flex items-center justify-center">
      <div
        ref={sceneRef}
        className="w-[300px] h-[300px]"
        style={{ perspective: "1000px" }}
      >
        <div
          ref={cubeRef}
          className="relative w-full h-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          <Face className="bg-red-500" transform="rotateY(0deg) translateZ(150px)" />
          <Face className="bg-blue-500" transform="rotateY(180deg) translateZ(150px)" />
          <Face className="bg-green-500" transform="rotateY(90deg) translateZ(150px)" />
          <Face className="bg-yellow-500" transform="rotateY(-90deg) translateZ(150px)" />
          <Face className="bg-purple-500" transform="rotateX(90deg) translateZ(150px)" />
          <Face className="bg-pink-500" transform="rotateX(-90deg) translateZ(150px)" />
        </div>
      </div>
    </div>
  );
};

const Face = ({ className, transform }) => (
  <div
    className={`absolute w-[300px] h-[300px] ${className}`}
    style={{ transform }}
  />
);

export default Cube;
