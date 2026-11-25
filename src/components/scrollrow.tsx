import { useCallback, useEffect, useState, type ReactNode } from 'react'
import './scrollrow.css'
import { useHorizontalScroll } from '../useHorizontalScroll'

/*
 * A horizontally scrolling row with arrow buttons. The arrows matter for rows of
 * embeds: iframes swallow wheel and pointer events, so neither the wheel handler
 * nor a hover-revealed overlay scrollbar can be relied on over them.
 */
export default function ScrollRow({ label, arrows = true, children }: { label: string, arrows?: boolean, children: ReactNode }) {
    const rowRef = useHorizontalScroll();
    const [canScroll, setCanScroll] = useState({ left: false, right: false });

    const update = useCallback(() => {
        const el = rowRef.current;
        if (!el) return;
        setCanScroll({
            left: el.scrollLeft > 1,
            right: el.scrollLeft + el.clientWidth < el.scrollWidth - 1,
        });
    }, [rowRef]);

    useEffect(() => {
        const el = rowRef.current;
        if (!el) return;
        update();
        // Watch the items too: images change the scroll width when they finish loading
        const observer = new ResizeObserver(update);
        observer.observe(el);
        for (const child of el.children) observer.observe(child);
        el.addEventListener('scroll', update, { passive: true });
        return () => {
            observer.disconnect();
            el.removeEventListener('scroll', update);
        };
    }, [rowRef, update]);

    // Centre the next item past the middle of the view in the given direction
    const scrollToNext = (direction: 1 | -1) => {
        const el = rowRef.current;
        if (!el) return;
        const rowLeft = el.getBoundingClientRect().left;
        const viewCenter = el.scrollLeft + el.clientWidth / 2;
        const centers = [...el.children].map(child => {
            const rect = child.getBoundingClientRect();
            return rect.left - rowLeft + el.scrollLeft + rect.width / 2;
        });
        const target = direction === 1
            ? centers.find(center => center > viewCenter + 1)
            : centers.findLast(center => center < viewCenter - 1);
        if (target !== undefined) el.scrollTo({ left: target - el.clientWidth / 2, behavior: 'smooth' });
    };

    return <div className='scrollRow'>
        <div className='scrollRowTrack' ref={rowRef} role='region' aria-label={label}>
            {children}
        </div>
        {arrows && canScroll.left && <button type='button' className='scrollArrow left' aria-label={`Scroll ${label} left`} onClick={() => scrollToNext(-1)}>‹</button>}
        {arrows && canScroll.right && <button type='button' className='scrollArrow right' aria-label={`Scroll ${label} right`} onClick={() => scrollToNext(1)}>›</button>}
    </div>
}
