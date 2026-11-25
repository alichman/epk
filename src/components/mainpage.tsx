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
                    A pianist for 14 years, a saxophonist for 11, and a guitarist for 6, Andrew possesses a wide range
                    of sound. He has performed in settings varying from military marching bands to university indie bands.
                    He now plays with Whatever You Say, a Guelph-based indie rock band.
                </p>
                <div className='longBio' aria-hidden={!fullBio}>
                    <div ref={longBioContentRef}>
                        <p>
                            A heart for jazz and an education in classical music are the weapons of choice for Andrew Lichmanov.<br/>
                            A multi-instrumentalist, Andrew puts together groovy, melodic pieces in the form of electro-swing.
                        </p>
                        <p>
                            Andrew’s path to musical composition began thirteen years ago, in a most common way - His musical parents,
                            and their insistence on their child attending piano lessons. Though not yet in his element, Andrew found his
                            spark in a different direction - Jazz. And while Andrew was fond of playing ragtime on the piano, he set his
                            sights on the saxophone.
                        </p>
                        <p>
                            Thus began Andrew’s journey toward becoming a one man band. As he performed in school
                            orchestras, military marching bands, and eventually with a local russian-rock band in Richmond Hill by the name of
                            KingWest, the collection of instruments under his belt, both string and horn, developed alongside his love of
                            musical composition. Andrew draws from this diverse experience to mesh various musical styles into a unique
                            blend of cultures, glued together with swing and vibes. Currently, Andrew is the saxophonist for Guelph-based band Whatever You Say.
                        </p>
                    </div>
                </div>
            </div>
            <NavlessButton text={fullBio ? '← Short Bio' : 'Full Bio →'} onPress={flipCallback}/>
            <div className='bioSpacer'/>
        </div>
        <img src={mainImage} className='mainImage' alt='Andrew Lichmanov'/>
    </div>
}
