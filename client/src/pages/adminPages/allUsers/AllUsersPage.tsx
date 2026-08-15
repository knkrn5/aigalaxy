import { useEffect, useState } from 'react'
import { globalAxios } from '../../../api/axiosInterceptor'
import { removeUserAllSessions, adminDeleteUser } from '../../../api/adminApi';


export default function AllUsersPage() {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        globalAxios.get('/admin/all-users')
            .then((response) => {
                console.log("users response", response.data);
                setUsers(response.data);
            })
            .catch((error) => {
                console.error('Error fetching users:', error);
            });
    }, []);

    const handleLogoutUser = async (userId: string, sessionId: string) => {
        const res = await removeUserAllSessions(userId);
        if (res.success) {
            console.log("remove session res", res.message);
            // setUsers((prevUsers) => prevUsers.filter((user: any) => user.sessionId !== sessionId));
        } else {
            console.error("Failed to remove user sessions:", res.message);
        }
    };

    const handleSuspendUser = async (userId: string, sessionId: string) => {
        const res = await adminDeleteUser(userId);
        if (res.success) {
            console.log("delete user res", res.message);
            // setUsers((prevUsers) => prevUsers.filter((user: any) => user.sessionId !== sessionId));
        } else {
            console.error("Failed to delete user:", res.message);
        }
    };

    return (
        <div className="p-6 h-fit w-full">
            <h1 className="text-3xl font-bold mb-8 text-primary-inverted">All Logged-In Users</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {users?.map((user: any) => (
                    <div
                        key={user._id}
                        className="bg-primary text-primary shadow-md shadow-black dark:shadow-neutral-400  hover:shadow-lg transition-shadow rounded-xl p-5 flex flex-col justify-between h-full"
                    >
                        <div className="flex items-start gap-4 mb-4">
                            {user.avatar ? (
                                <img
                                    src={user.avatar}
                                    alt={`${user.firstName} avatar`}
                                    className="w-14 h-14 rounded-full object-cover shadow-sm"
                                />
                            ) : (
                                <div className="w-14 h-14 rounded-full  flex items-center justify-center font-bold text-xl shadow-sm">
                                    {user.firstName?.charAt(0)?.toUpperCase()}
                                </div>
                            )}
                            <div className="overflow-hidden">
                                <h3 className="font-semibold text-lg  truncate">
                                    {user.firstName} {user.lastName}
                                </h3>
                                <p className="text-sm  truncate">{user.email}</p>
                            </div>
                        </div>

                        <div className="mt-auto pt-4 border-t">
                            <button
                                onClick={() => handleLogoutUser(user._id, user.sessionId)}
                                className="w-full bg-red-50 hover:bg-red-500 text-red-600 hover:text-white px-4 py-2 flex items-center justify-center rounded-lg text-sm font-semibold transition-colors duration-200"
                            >
                                Logout User
                            </button>
                            <button
                                onClick={() => handleSuspendUser(user._id, user.sessionId)}
                                className="w-full bg-red-50 hover:bg-red-500 text-red-600 hover:text-white px-4 py-2 flex items-center justify-center rounded-lg text-sm font-semibold transition-colors duration-200"
                            >
                                Suspend User
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
