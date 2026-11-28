import { useLayoutEffect, useRef, useState } from 'react'
import './mainpage.css'
import '../App.css'

import mainImage from '../assets/gallery/RIZ08472.jpg'
import { NavlessButton } from './button'

export default function MainPage () {
    const [fullBio, setFullBio] = useState(false);
    const flipCallback = () => setFullBio(prev => !prev);

    const columnRef = useRef<HTMLDivElement>(null);
    const shortBioRef = useRef<HTMLParagraphElement>(null);
    const longBioContentRef = useRef<HTMLDivElement>(null);

    // Publish each bio's natural height to CSS so the body can animate between them
    useLayoutEffect(() => {
        const column = columnRef.current, shortBio = shortBioRef.current, longBio = longBioContentRef.current;
        if (!column || !shortBio || !longBio) return;
        const measure = () => {
            column.style.setProperty('--short-bio-height', `${shortBio.offsetHeight}px`);
            column.style.setProperty('--long-bio-height', `${longBio.offsetHeight}px`);
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(shortBio);
        observer.observe(longBio);
        return () => observer.disconnect();
    }, []);

    return <div className='mainPage'>
        <div className={'bioColumn' + (fullBio ? ' expanded' : '')} ref={columnRef}>
            <div className='bioSpacer'/>
            <header className='bioHeader'>
                <h1>Andrew Lichmanov</h1>
                <h2>Electronic Press Kit</h2>
            </header>
            <div className='bioBody'>
                <p className='shortBio' aria-hidden={fullBio} ref={shortBioRef}>
                    A pianist for 14 years and a saxophonist for 11, Andrew possesses a wide range
                    of sound. He has performed in settings varying from military marching bands to university ensembles.
                    Andrew formed Whatever You Say - a Guelph-based indie band, and currently participates in various jazz projects.
                </p>
                <div className='longBio' aria-hidden={!fullBio}>
                    <div ref={longBioContentRef}>
                        Andrew began playing piano at age 7, eventually reaching level 9 in the Royal Conservatory of
                        Music. At age 10 he switched his focus to the saxophone, which remains his primary instrument to this
                        day.<br/><br/>
                        He first performed in his elementary school's saxophone quartet, later moving to the Aurora High
                        School jazz band. Along the way, Andrew also performed with the Queens York Rangers Army Cadet Marching
                        Band for 6 years, eventually leading it as its Drum Major. On his own time, he would also perform and record
                        with the Richmond Hill-based rock band KingWest.<br/><br/>
                        After reaching level 7 in RCM on the saxophone, Andrew pivoted to a jazz education, first
                        through private lessons, and later through the University of Guelph's Music Minor program.
                        There, he also explored an education in jazz guitar.<br/><br/>
                        At the University of Guelph, Andrew formed the indie band Whatever You Say, and performed multiple times
                        at university events. He also performed in campus events with local bands Defenestration and Emerald Whale,
                        as well as a variety of jazz projects and the Guelph Symphony Youth Orchestra.<br/><br/>
                        In the present, Andrew frequently performs with the Joe Walsh Jazz Experience and other jazz ensembles
                        at the University of Guelph Bullring.
                    </div>
                </div>
            </div>
            <NavlessButton text={fullBio ? '← Short Bio' : 'Full Bio →'} onPress={flipCallback}/>
            <div className='bioSpacer'/>
        </div>
        <img src={mainImage} className='mainImage' alt='Andrew Lichmanov'/>
    </div>
}
