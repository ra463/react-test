import { useState } from "react"

export const Hello = () => {
    const [display, setDisplay] = useState(false);

    return (
        <div>
            {display ? <h1>Hello World</h1> : <h1>Click the button to display</h1>}

            <div className="button-group">
                <button onClick={() => setDisplay(prev => !prev)}>
                    Toggle Display - {display ? 'ON' : 'OFF'}
                </button>
                <button>
                    <a href="/hello1">Go to Hello1</a>
                </button>
            </div>
            <Hello1 display={display} />
        </div>
    )
}

export const Hello1 = ({ display }) => {
    return (
        <div>
            <h1>Hello World 2 - {display ? "Yes" : "No"}</h1>
        </div>
    )
}

// export default Hello