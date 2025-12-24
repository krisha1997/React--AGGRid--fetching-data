import React from 'react';
import { Button } from 'smart-webcomponents-react/button';

const CustomButtonComponent = (props) => {
    const handleClick = () => {
        alert(`Custom Button Clicked for row id : ${props.data.id}`);
       if(props.onButtonClick){
        props.onButtonClick(props.data);
       }
    };
    return (
        <Button onClick={handleClick}> Click ME!</Button>
    );
}

export default CustomButtonComponent;