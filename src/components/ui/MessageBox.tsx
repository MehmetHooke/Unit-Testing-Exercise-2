import type { HTMLAttributes } from "react";
import type React from "react"

type MessageBoxProps = {
    title?: string;
    message?: string;

} & HTMLAttributes<HTMLDivElement>;


const MessageBox = ({
    title,
    message,
    children,
    ...rest
}: MessageBoxProps) => {



    return (
        <div
            {...rest}
            style={{
                border: "1px solid white",
                margin:12,
                padding:16,
                borderRadius:12,
                height:100,
                width:200,
                ...rest.style, // dışarıdan gelen style override edebilsin
            }}
        >
            {title && <h2>{title}</h2>}
            {message && <p>{message}</p>}
            {children}
        </div>
        )
}

export default MessageBox;
