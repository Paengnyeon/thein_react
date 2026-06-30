import React, { useState } from 'react';
import MyUseState from './MyUseState';
import MyButton from './MyButton';

function Myapp(props) {
    const [count, setCount] = useState(100);

    function handleClick() {
        setCount(count + 10);
    }
    return (
        <div>
            <MyUseState />
            <MyUseState />
            <h1> 컴퍼넌트</h1>
            <MyButton count={count} handleClick={handleClick}/>
            <MyButton count={count} handleClick={handleClick}/>
            
        </div>
    );
}

export default Myapp;