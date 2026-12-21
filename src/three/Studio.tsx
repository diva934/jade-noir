import { Environment, Lightformer } from '@react-three/drei'

/** Éclairage studio procédural (aucun HDR téléchargé) : boîtes à lumière + reflets émeraude. */
export function Studio({ res = 256 }: { res?: number }) {
  return (
    <>
      <Environment resolution={res} frames={1}>
        <color attach="background" args={['#020302']} />
        <Lightformer form="rect" intensity={4} color="#fff1d6" position={[0, 6, 1]} scale={[12, 2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={3} color="#ffe2a8" position={[-3, 2, 5]} scale={[4, 3, 1]} />
        <Lightformer form="rect" intensity={2} color="#fff6e4" position={[-6, 2, 1]} scale={[2, 9, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.8} color="#3dffb0" position={[6, 1, -1]} scale={[2, 9, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="ring" intensity={2} color="#fff" position={[2, 3, 6]} scale={3} />
        <Lightformer form="rect" intensity={0.6} color="#0e8a5f" position={[0, -5, 0]} scale={[14, 4, 1]} rotation-x={-Math.PI / 2} />
      </Environment>
      <ambientLight intensity={0.08} />
      {/* lumière principale chaude, rasante */}
      <spotLight position={[4, 9, 6]} angle={0.45} penumbra={0.9} intensity={160} color="#fff3dc" castShadow={false} />
      {/* contre-jour émeraude */}
      <pointLight position={[-5, 1, -4]} intensity={40} color="#1fe39a" distance={18} />
      <pointLight position={[5, -3, 2]} intensity={14} color="#2fe0a0" distance={12} />
    </>
  )
}
