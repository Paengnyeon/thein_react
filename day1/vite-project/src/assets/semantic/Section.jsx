import React from 'react';
import './section.css'

const user = {
  name: 'Hedy Lamarr',
  imageUrl: 'https://react.dev/images/docs/scientists/yXOvdOSs.jpg',
  imageSize: 90,
};
function Section(props) {
    return (
        <div>
       <hr />
       <>
       <h1>{user.name}</h1>
       <img  src={user.imageUrl} alt={'Photo of ' + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize }}
      />
       </>

       <hr/>
        </div>
    );
}

export default Section;