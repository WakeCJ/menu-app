import React from "react";
import Menu from "../Menu";

const MenuApp = ({data}) => {
    return (
        <div classname="App">
            {data.map((menuObj) => (
                <Menu
                key={menuObj.menuName}
                menuName={menuObj.menuName}
                menuItems={menuObj.menuItems}
                />
            ))}
        </div>
    );
};

export default MenuApp;