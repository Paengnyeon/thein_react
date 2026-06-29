import React from 'react';
import './Section.css';

//color="red"

function Car1(props) {
    return (
        <div>
            <h2 className={props.color}>나는 {props.color} 스포츠카야</h2>
        </div>
    );
}

export default Car1;
