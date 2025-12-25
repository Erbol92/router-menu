import './Menu.css'
import { NavLink } from "react-router";
import { HOME_ROUTE,DRIFT_ROUTE, TIME_ATTACK_ROUTE, FORZA_ROUTE } from '../../routes';


export function Menu() {
    const menuList = {
        'главная':HOME_ROUTE,
        'дрифт-такси':DRIFT_ROUTE,
        'time attack':TIME_ATTACK_ROUTE,
        'forza karting':FORZA_ROUTE
    }
    return (
        <ul className='menu'>
            {Object.entries(menuList).map(([key, value])=>(
                <NavLink key={key} className={({ isActive }) => `menu__item ${isActive ? "menu__item__active" : ""}`} to={value}>{key}</NavLink>
            ))}
        </ul>
    )
}
