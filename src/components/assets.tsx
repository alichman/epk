import '../App.css'
import './assets.css'

import stageplot from '../assets/wys-stage-plot.png'

export default function Assets() {
    return <div className='assetsMain'>
        <h1>Assets</h1>
        <h2>Stage Plot</h2>
        <a className='assetLink' href={stageplot} target='_blank' rel='noreferrer'>
            <img src={stageplot} alt='Whatever You Say stage plot' />
            <span className='assetHint'>View full size ↗</span>
        </a>
    </div>
}
