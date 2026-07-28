import { useState, useEffect } from 'react'
import { getAllUsers, createUser, updateUser, deleteUser } from '../services/apiService'
import { Plus, Edit2, Trash2, X } from 'lucide-react'
import HeaderAndError from '../components/HeaderAndError.jsx'

export default function Admin() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingUser, setEditingUser] = useState(null)
    const [formData, setFormData] = useState({ username: '', email: '', password: '', role: 'user' })
    
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true)
                const data = await getAllUsers()
                setUsers(data.users)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchUsers()
        document.title = 'Admin - Homin'
    }, [])

    const handleOpenModal = (user = null) => {
        if (user) {
            setEditingUser(user)
            setFormData({ username: user.username, email: user.email || '', password: '', role: user.role || 'user' })
        } else {
            setEditingUser(null)
            setFormData({ username: '', email: '', password: '', role: 'user' })
        }
        setIsModalOpen(true)
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setEditingUser(null)
        setFormData({ username: '', email: '', password: '', role: 'user' })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            if (editingUser) {
                await updateUser(editingUser.id, formData)
            } else {
                await createUser(formData)
            }
            handleCloseModal()
            fetchUsers()
        } catch (err) {
            alert('Action failed: ' + err.message)
        }
    }

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await deleteUser(id)
                fetchUsers()
            } catch (err) {
                alert('Delete failed: ' + err.message)
            }
        }
    }

    if (loading) return <div className="p-8">Loading users...</div>

    return (
        <div className="p-8">

            <div className="flex justify-between mb-10">
                <HeaderAndError 
                    text='User Management'
                    error={error}
                    className='mb-0'
                />

                <button 
                    onClick={() => handleOpenModal()}
                    className="flex items-center gap-2 bg-amber-500 text-amber-900 px-4 py-2 mt-2 rounded-full font-semibold shadow-sm hover:bg-amber-400 transition"
                >
                    <Plus className="w-5 h-5" />
                    New User
                </button>
            </div>

            <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-stone-50 border-b border-stone-200">
                            <th className="p-4 font-semibold text-stone-600">ID</th>
                            <th className="p-4 font-semibold text-stone-600">Username</th>
                            <th className="p-4 font-semibold text-stone-600">Email</th>
                            <th className="p-4 font-semibold text-stone-600">Role</th>
                            <th className="p-4 font-semibold text-stone-600 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} className="border-b border-stone-100 hover:bg-stone-50 transition">
                                <td className="p-4 text-stone-500">{user.id}</td>
                                <td className="p-4 font-medium text-stone-800">{user.username}</td>
                                <td className="p-4 text-stone-600">{user.email || '-'}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.role === 'admin' ? 'bg-amber-100 text-amber-800' : 'bg-stone-100 text-stone-600'}`}>
                                        {user.role || 'user'}
                                    </span>
                                </td>
                                <td className="p-4 flex justify-end gap-2">
                                    <button 
                                        onClick={() => handleOpenModal(user)}
                                        className="p-2 text-stone-400 hover:text-amber-600 hover:bg-amber-50 rounded-full transition"
                                    >
                                        <Edit2 className="w-5 h-5" />
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(user.id)}
                                        className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-full transition"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {users.length === 0 && (
                            <tr>
                                <td colSpan="5" className="p-8 text-center text-stone-500">No users found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-stone-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden">
                        <div className="flex justify-between items-center p-6 border-b border-stone-100">
                            <h2 className="text-xl font-semibold">{editingUser ? 'Edit User' : 'Create User'}</h2>
                            <button onClick={handleCloseModal} className="text-stone-400 hover:text-stone-800 transition">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
                            <div>
                                <label htmlFor="username" className="block text-sm font-semibold mb-2">Username</label>
                                <input 
                                    id="username"
                                    type="text" 
                                    value={formData.username}
                                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                                    className="w-full bg-stone-100 rounded-xl p-3 outline-none"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold mb-2">Email</label>
                                <input 
                                    id="email"
                                    type="email" 
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    className="w-full bg-stone-100 rounded-xl p-3 outline-none"
                                />
                            </div>
                            {!editingUser && (
                                <div>
                                    <label htmlFor="password" className="block text-sm font-semibold mb-2">Password</label>
                                    <input 
                                        id="password"
                                        type="password" 
                                        value={formData.password}
                                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                                        className="w-full bg-stone-100 rounded-xl p-3 outline-none"
                                        required={!editingUser}
                                    />
                                </div>
                            )}
                            <div>
                                <label htmlFor="role" className="block text-sm font-semibold mb-2">Role</label>
                                <select 
                                    id="role"
                                    value={formData.role}
                                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                                    className="w-full bg-stone-100 rounded-xl p-3 outline-none appearance-none cursor-pointer"
                                >
                                    <option value="user">User</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                            <div className="mt-4 flex gap-3">
                                <button type="button" onClick={handleCloseModal} className="flex-1 py-3 bg-stone-100 text-stone-600 rounded-full font-semibold hover:bg-stone-200 transition">
                                    Cancel
                                </button>
                                <button type="submit" className="flex-1 py-3 bg-amber-500 text-amber-900 rounded-full font-semibold hover:bg-amber-400 transition">
                                    {editingUser ? 'Save Changes' : 'Create User'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
