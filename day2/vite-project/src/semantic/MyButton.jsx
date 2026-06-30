import React from 'react';

function MyButton(props) {
       
    return (
        <div>
            <button onClick={props.handleClick}>{props.count}번</button>

        </div>
    );
}

export default MyButton;