import { createRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/standard.css'
import '@fontsource-variable/fraunces/standard-italic.css'
import { RenderStage } from './three/RenderStage'

document.fonts.ready.then(() => createRoot(document.getElementById('root')!).render(<RenderStage />))
