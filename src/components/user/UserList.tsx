import type { HTMLAttributes } from "react";
import type { User } from "../../features/users/usersTypes"



type userListProps = {
    users: User[];
    isLoading?:boolean;
} & HTMLAttributes<HTMLDivElement>;


const UserList = ({
    users,
    isLoading,
    ...rest
}: userListProps) => {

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
            {users.map((user) => (
                <li key={user.id}>{user.name}</li>
            ))}
        </div>
    )
}

export default UserList