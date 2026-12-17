// "use client";

// import { Suspense } from "react";
// import { Canvas } from "@react-three/fiber";
// import {
//   useGLTF,
//   OrbitControls,
//   Environment,
//   ContactShadows,
//   Bounds,
//   Center,
// } from "@react-three/drei";

// function Model({ url }) {
//   const { scene } = useGLTF(url);
//   return (
//     <Center>
//       <primitive object={scene} />
//     </Center>
//   );
// }

// const BottleViewer = ({ model, className = "" }) => {
//   return (
//     <div
//       className={`cursor-grab active:cursor-grabbing ${className} bg-black/0`}
//     >
//       <Canvas
//         dpr={[1, 2]}
//         camera={{ position: [0, 0, 5], fov: 35 }}
//         gl={{ alpha: true }}
//       >
//         <ambientLight intensity={0.6} />
//         <directionalLight position={[5, 5, 5]} intensity={1.5} />

//         <Suspense fallback={null}>
//           {/* Bounds auto-fits the camera to the model, so size/scale of the .glb doesn't matter */}
//           <Bounds fit clip observe margin={1.2}>
//             <Model url={model} />
//           </Bounds>
//           <Environment preset="city" />
//           <ContactShadows
//             position={[0, -1.4, 0]}
//             opacity={0.35}
//             blur={2.5}
//             scale={15}
//           />
//         </Suspense>

//         <OrbitControls
//           makeDefault
//           enableZoom={false}
//           enablePan={false}
//           autoRotate
//           autoRotateSpeed={1.5}
//           minPolarAngle={Math.PI / 2.4}
//           maxPolarAngle={Math.PI / 1.8}
//         />
//       </Canvas>
//     </div>
//   );
// };

// useGLTF.preload("/models/hybrid.glb");
// useGLTF.preload("/models/mineral.glb");

// export default BottleViewer;

"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  useGLTF,
  OrbitControls,
  Environment,
  ContactShadows,
  Bounds,
  Center,
} from "@react-three/drei";

function Model({ url }) {
  const { scene } = useGLTF(url);

  return (
    <Center>
      <primitive object={scene} />
    </Center>
  );
}

const BottleViewer = ({ model, className = "" }) => {
  return (
    <div
      className={`relative aspect-auto w-fit ${className} cursor-grab active:cursor-grabbing `}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5], fov: 35 }}
        gl={{ alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />

        <Suspense fallback={null}>
          <Bounds fit clip observe margin={1}>
            <Model url={model} />
          </Bounds>

          <Environment preset="city" />

          <ContactShadows
            position={[2, -1.4, 3]}
            opacity={0.35}
            blur={2.5}
            scale={15}
          />
        </Suspense>

        <OrbitControls
          makeDefault
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={1.5}
          minPolarAngle={Math.PI / 2.4}
          maxPolarAngle={Math.PI / 1.8}
        />
      </Canvas>

      <div className="absolute left-2 bottom-2 text-xs">
        <img
          src="/images/360-icon.png"
          alt=""
          className="w-8 h-8 object-cover"
        />
      </div>
    </div>
  );
};

useGLTF.preload("/models/hybrid-no-cap.glb");
useGLTF.preload("/models/mineral-no-cap.glb");

export default BottleViewer;
