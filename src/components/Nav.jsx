import LinkNav from "./LinkNav";

import { ActiveNavigationContext } from "../contexts/ActiveNavContext";


import "./Nav.css"

export default function Nav() {
    return(
        <nav>
            <LinkNav where="الكل"  id={1} />
            <LinkNav where="المنجز"  id={2} />
            <LinkNav where="غير منجز"  id={3} />
        </nav>
    );
}