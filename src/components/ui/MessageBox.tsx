
import type React from "react"

type MessageBoxType = {
    message: string;
};



const MessageBox = ({ message }: MessageBoxType) => {



    return (
        <>
            <div
                className="container"
                style={{
                    textAlign: "center",
                    border: "1px solid white",
                    color: "white",
                    fontSize: 20,
                    padding: 16,
                }}
            >
                <div className="">{message}</div>
            </div>
        </>)
}

export default MessageBox;
