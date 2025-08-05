import React, { useState } from "react";

const Counter: React.FC = () => {
    const [count, setCount] = useState<number>(0); // 指定 state 為 number 類型

    return (
        <div>
            <p>count: {count}</p>
            <button onClick={() => setCount(count + 1)}>+</button>
        </div>
    );
};

export default Counter;
