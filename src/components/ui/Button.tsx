import React from "react"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'alert'
    isLoading?: boolean
}



const CustomButton: React.FC<ButtonProps> = ({
    variant = 'primary',
    isLoading,
    children,
    style,
    className,
    ...props
}) => {
    // buraya variant be base style yazılabilir
    // const baseStyle = "backgdoundColor:'blue'"
    // const variants = {
    //     primary: "bg-blue-600 text-white hover:bg-blue-700",
    //     secondary: "bg-gray-200 text-black hover:bg-gray-300",
    //     danger: "bg-red-600 text-white hover:bg-red-700",
    // };

    return (
    <button
    data-testid="custom-button"
    style={{...style}}
    disabled= {isLoading || props.disabled}
    {...props}
    >
        {isLoading ? 'Loading...' : children}
    </button>
)
}
export default CustomButton