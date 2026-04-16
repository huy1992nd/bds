"use client";
export default function Button() {

    return (
        <button onClick={() => {
            console.log("Button clicked");
            alert("Button clicked");
        }}>Click me</button>
    )
}