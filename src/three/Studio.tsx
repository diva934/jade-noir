import { Environment, Lightformer } from '@react-three/drei'

/** Éclairage studio procédural (aucun HDR téléchargé) : boîtes à lumière + reflets néon. */
export function Studio({ res = 256 }: { res?: number }) {
  return (
    <>
      <Environment resolution={res} frames={1}>
        <color attach="background" args={['#030206']} />
        <Lightformer form="rect" intensity={4} color="#f3e9ff" position={[0, 6, 1]} scale={[12, 2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={3} color="#ffd2ec" position={[-3, 2, 5]} scale={[4, 3, 1]} />
        <Lightformer form="rect" intensity={2} color="#e8f6ff" position={[-6, 2, 1]} scale={[2, 9, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.8} color="#35BFFF" position={[6, 1, -1]} scale={[2, 9, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="ring" intensity={2} color="#fff" position={[2, 3, 6]} scale={3} />
        <Lightformer form="rect" intensity={0.6} color="#6427B5" position={[0, -5, 0]} scale={[14, 4, 1]} rotation-x={-Math.PI / 2} />
      </Environment>
      <ambientLight intensity={0.08} />
      {/* lumière principale chaude, rasante */}
      <spotLight position={[4, 9, 6]} angle={0.45} penumbra={0.9} intensity={160} color="#f4ecff" castShadow={false} />
      {/* contre-jour néon */}
      <pointLight position={[-5, 1, -4]} intensity={40} color="#F52B9C" distance={18} />
      <pointLight position={[5, -3, 2]} intensity={14} color="#35BFFF" distance={12} />
    </>
  )
}
