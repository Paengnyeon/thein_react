function Car2(props) {
    return (
        <div>
            <h2 className={`car-info ${props.colorClass}`}>
                나는 {props.color} 색상에 브랜드는 {props.brand} 모델은 {props.model} 차고 {props.year}년도에 출고됨. 휠은 {props.wheel}
            </h2>
        </div>
    );
}

export default Car2;
