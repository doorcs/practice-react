import { useState } from "react";

export default function MovingDot() {
  /*
   * 이렇게 여러 개의 state 변수가 항상 같이 변경된다면, 배열이나 객체로 그룹화해서 단일 state로 통합해주는게 좋다!!
   *
   * const [x, setX] = useState(0);
   * const [y, setY] = useState(0);
   */
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  return (
    <div
      onPointerMove={(e) => {
        setPosition({
          x: e.clientX,
          y: e.clientY,
        });
      }}
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
      }}
    >
      <div
        style={{
          position: "absolute",
          backgroundColor: "red",
          borderRadius: "50%",
          transform: `translate(${position.x}px, ${position.y}px)`,
          left: -10,
          top: -10,
          width: 20,
          height: 20,
        }}
      />
    </div>
  );
}
