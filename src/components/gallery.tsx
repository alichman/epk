import '../App.css'
import './gallery.css'
import ScrollRow from './scrollrow'

const videoLinks = [
    'https://www.youtube.com/embed/AD6l7H4aQoc',
    "https://www.youtube.com/embed/U9WiUdQ_v4U",
    "https://www.youtube.com/embed/vcFYGnL9fhU",
]

const images = Object.values(
    import.meta.glob<string>('../assets/gallery/*.{png,jpg,jpeg,gif}', { eager: true, import: 'default' })
);

export default function Gallery() {
    return <div className='galleryMain'>
        <h1>Gallery</h1>
        <ScrollRow label='Photos' arrows={false}>
            {images.map((src, index) =>
                <img key={src} src={src} alt={`Gallery ${index + 1}`} />
            )}
        </ScrollRow>
        <ScrollRow label='Videos'>
            {videoLinks.map((url, index) => <iframe key={url} title={`Gallery video ${index + 1}`} src={url}/>)}
        </ScrollRow>
    </div>
}
