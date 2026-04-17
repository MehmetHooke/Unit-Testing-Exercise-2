import type { HTMLAttributes } from "react";
import type { User } from "../../features/users/usersTypes"



type userCardProps = {
    user: User;
    isLoading?:boolean;
} & HTMLAttributes<HTMLDivElement>;


const UserCard = ({
    user,
    isLoading,
    ...rest
}: userCardProps) => {

if (isLoading) return <h2>Loading...</h2>

    return (
        <div
            {...rest}
            
            style={{
                border: "1px solid white",
                margin: 14,
                padding: 46,
                borderRadius: 12,

                ...rest.style,
            }}
        >
            <p>{user.name}</p>
            <p>{user.email}</p>
            <p>{user.company.name}</p>
        </div>
    )
}

export default UserCard