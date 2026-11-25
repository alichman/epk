import './navbar.css'
import Gmail from '../assets/icons/gmail-icon.svg?react'
import Insta from '../assets/icons/insta-icon.svg?react'
import Scloud from '../assets/icons/soundcloud-icon.svg?react'

const email = 'andrewlichmanov@gmail.com';
const onEmailClick = () => navigator.clipboard?.writeText(email);

export default function Navbar({ titles, currentIndex, onSelect }: { titles: string[], currentIndex: number, onSelect: (index: number) => void }) {
    return <nav className='siteNav' aria-label='Main'>
        <ul className='navLinks'>
            {titles.map((title, index) =>
                <li key={title}>
                    <button
                        type='button'
                        className={'navLink' + (index === currentIndex ? ' active' : '')}
                        aria-current={index === currentIndex ? 'page' : undefined}
                        onClick={() => onSelect(index)}
                    >
                        {title}
                    </button>
                </li>
            )}
        </ul>
        <div className='navContact'>
            <a href={`mailto:${email}`} onClick={onEmailClick} aria-label='Email' title={email}><Gmail/></a>
            <a href='https://www.instagram.com/its.wysband/' target='_blank' rel='noreferrer' aria-label='Instagram' title='Instagram'><Insta/></a>
            <a href='https://soundcloud.com/whateveryousayband' target='_blank' rel='noreferrer' aria-label='SoundCloud' title='SoundCloud'><Scloud/></a>
        </div>
    </nav>
}
