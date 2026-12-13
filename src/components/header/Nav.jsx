import { useEffect, useRef, useState } from 'react';
import classes from './Nav.module.scss';
import Link from './Link';
import { motion as m, stagger, useInView } from 'motion/react';

// Start the intro only when the tab is visible and the menu is on screen,
// so the links always open one after another (never all at once).
const useTabVisible = () => {
    const [visible, setVisible] = useState(document.visibilityState === 'visible');
    useEffect(() => {
        const onChange = () => document.visibilityState === 'visible' && setVisible(true);
        document.addEventListener('visibilitychange', onChange);
        return () => document.removeEventListener('visibilitychange', onChange);
    }, []);
    return visible;
};

const Nav = () => {

    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    const tabVisible = useTabVisible();
    const [start, setStart] = useState(false);

    useEffect(() => {
        if (inView && tabVisible && !start) {
            // wait one frame so the hidden state is painted before animating
            const id = requestAnimationFrame(() => setStart(true));
            return () => cancelAnimationFrame(id);
        }
    }, [inView, tabVisible, start]);

    const opening = {
        hidden: {},
        visible: {
            transition: {
                delayChildren: stagger(.45, { startDelay: .4 })
            }
        }
    }

    return (
        <nav className={classes.nav}>
            <m.ul ref={ref} variants={opening} initial='hidden' animate={start ? 'visible' : 'hidden'}>
                <Link text='About me' target='#about' />
                <Link text='Showroom' target='#showroom' layout='round' />
                <Link text='Contact' target='#contact' layout='vertical' />
            </m.ul>
        </nav>
    );
}

export default Nav;
