import './button.css';

export function NavlessButton({ text, onPress }: { text: string, onPress: () => void }) {
    return <button type='button' className='buttonDiv' onClick={onPress}>
        {text}
    </button>
}
