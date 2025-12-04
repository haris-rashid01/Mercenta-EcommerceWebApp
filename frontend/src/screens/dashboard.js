import React, { useState, useEffect, useContext, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// Components, Slices, and Context (Your originals)
import AdminNavbar from "../components/adminNavbar";
import { logout } from "../Slices/authSlice";
import { ThemeContext } from "../context/themeContext";

// Icons for a professional look
import { FiBox, FiUsers, FiShoppingBag, FiCreditCard, FiPlus, FiEdit, FiTrash2, FiX, FiDollarSign } from 'react-icons/fi';

// Main Dashboard Component
function AdminDashboard() {
    // --- ALL YOUR EXISTING STATE AND LOGIC (UNCHANGED) ---
    const { token, user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const { theme } = useContext(ThemeContext);

    const [products, setProducts] = useState([]);
    const [message, setMessage] = useState("");
    const [users, setUsers] = useState([]);
    const [orders, setOrders] = useState([]);
    const [payments, setPayments] = useState([]);
    const [editingProduct, setEditingProduct] = useState(null);
    const [newProduct, setNewProduct] = useState({ name: "", price: "", description: "", category: "", image: "", quantity: 1 });
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('products');

    useEffect(() => {
        // Your fetch logic... (unchanged)
        fetch("http://localhost:5000/api/products", { headers: { Authorization: `Bearer ${token}` } }).then(res => res.json()).then(data => setProducts(Array.isArray(data) ? data : [])).catch(err => console.error("Products fetch failed:", err));
        if (user.role === "admin") {
            fetch("http://localhost:5000/api/users", { headers: { Authorization: `Bearer ${token}` } }).then(res => res.json()).then(data => setUsers(Array.isArray(data) ? data : [])).catch(err => console.error("Users fetch failed:", err));
        }
        fetch("http://localhost:5000/api/orders", { headers: { Authorization: `Bearer ${token}` } }).then(res => res.json()).then(data => setOrders(Array.isArray(data) ? data : [])).catch(err => console.error("Orders fetch failed:", err));
        fetch("http://localhost:5000/api/stripe/payments", { headers: { Authorization: `Bearer ${token}` } }).then(res => res.json()).then(data => setPayments(Array.isArray(data) ? data : [])).catch(err => console.error("Payments fetch failed:", err));
    }, [token, user.role]);
    
    useEffect(() => {
        // Your popstate logic... (unchanged)
        const handlePopState = () => { dispatch(logout()); navigate("/"); };
        window.addEventListener("popstate", handlePopState);
        return () => window.removeEventListener("popstate", handlePopState);
    }, [dispatch, navigate, location]);

    const handleAddProduct = async (e) => {
        e.preventDefault();
        // Your add product logic... (unchanged)
        try {
            const res = await fetch("http://localhost:5000/api/products", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify(newProduct) });
            const data = await res.json();
            setMessage(data.msg);
            if (res.ok) { setProducts((prev) => [...prev, data.product || data]); setIsAddModalOpen(false); }
            setNewProduct({ name: "", price: "", description: "", category: "", image: "", quantity: 1 });
        } catch (err) { console.error("Add product failed:", err); }
    };

    const handleDeleteProduct = async (id) => {
        // Your delete product logic... (unchanged)
        try {
            const res = await fetch(`http://localhost:5000/api/products/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
            if (res.ok) setProducts(products.filter((p) => p._id !== id));
        } catch (err) { console.error("Delete product failed:", err); }
    };

    const handleAssignRole = async (userId, role) => {
        // Your assign role logic... (unchanged)
        try {
            const res = await fetch(`http://localhost:5000/api/users/${userId}/role`, { method: "PUT", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ role }) });
            if (res.ok) setUsers(users.map((u) => (u._id === userId ? { ...u, role } : u)));
        } catch (err) { console.error("Assign role failed:", err); }
    };

    const handleUpdateProduct = async (e) => {
        e.preventDefault();
        // Your update product logic... (unchanged)
        try {
            const res = await fetch(`http://localhost:5000/api/products/${editingProduct._id}`, { method: "PUT", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify(editingProduct) });
            const data = await res.json();
            setMessage(data.msg);
            if (res.ok) { setProducts(products.map((p) => (p._id === editingProduct._id ? data.product : p))); setEditingProduct(null); }
        } catch (err) { console.error("Update product failed:", err); }
    };

   

    // Memoized calculation for total revenue
    const totalRevenue = useMemo(() => payments.filter(p => p.status === 'succeeded').reduce((acc, p) => acc + p.amount, 0), [payments]);

     if (!user || (user.role !== "admin" && user.role !== "subadmin")) {
        return <p className="text-center text-red-500 font-bold p-8">Access Denied</p>;
    }
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
            <AdminNavbar />
            <main className="p-4 sm:p-6 lg:p-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                        <p className="text-gray-500 dark:text-gray-400">Welcome back, {user.name || user.email}!</p>
                    </motion.div>

                    {/* Stat Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-8">
                        <StatCard icon={<FiBox size={24} />} title="Total Products" value={products.length} color="indigo" />
                        <StatCard icon={<FiUsers size={24} />} title="Total Users" value={users.length} color="blue" />
                        <StatCard icon={<FiShoppingBag size={24} />} title="Total Orders" value={orders.length} color="green" />
                        <StatCard icon={<FiDollarSign size={24} />} title="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} color="amber" />
                    </div>

                    {/* Tabbed Interface */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md">
                        {/* Tabs */}
                        <div className="border-b border-gray-200 dark:border-gray-700">
                            <nav className="flex space-x-4 p-4" aria-label="Tabs">
                                <TabButton name="products" label="Products" activeTab={activeTab} setActiveTab={setActiveTab} />
                                {user.role === 'admin' && <TabButton name="users" label="Users" activeTab={activeTab} setActiveTab={setActiveTab} />}
                                <TabButton name="orders" label="Orders" activeTab={activeTab} setActiveTab={setActiveTab} />
                                <TabButton name="payments" label="Payments" activeTab={activeTab} setActiveTab={setActiveTab} />
                            </nav>
                        </div>
                        {/* Content */}
                        <div className="p-6">
                            <AnimatePresence mode="wait">
                                <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                                    {activeTab === 'products' && <ProductsPanel products={products} setEditingProduct={setEditingProduct} handleDeleteProduct={handleDeleteProduct} setIsAddModalOpen={setIsAddModalOpen} userRole={user.role} />}
                                    {activeTab === 'users' && user.role === 'admin' && <UsersPanel users={users} handleAssignRole={handleAssignRole} />}
                                    {activeTab === 'orders' && <OrdersPanel orders={orders} />}
                                    {activeTab === 'payments' && <PaymentsPanel payments={payments} />}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </main>
            
            {/* --- MODALS --- */}
            <ProductFormModal 
                isOpen={isAddModalOpen || !!editingProduct}
                closeModal={() => { setIsAddModalOpen(false); setEditingProduct(null); }}
                productData={editingProduct || newProduct}
                setProductData={editingProduct ? setEditingProduct : setNewProduct}
                handleSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}
                isEditing={!!editingProduct}
            />
        </div>
    );
}

// --- Reusable UI Components ---

const StatCard = ({ icon, title, value, color }) => {
    const colors = {
        indigo: "from-indigo-500 to-indigo-600",
        blue: "from-blue-500 to-blue-600",
        green: "from-green-500 to-green-600",
        amber: "from-amber-500 to-amber-600",
    };
    return (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
            className={`bg-gradient-to-br ${colors[color]} text-white p-6 rounded-lg shadow-lg`}>
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium uppercase opacity-80">{title}</p>
                    <p className="text-3xl font-bold">{value}</p>
                </div>
                <div className="opacity-80">{icon}</div>
            </div>
        </motion.div>
    );
};

const TabButton = ({ name, label, activeTab, setActiveTab }) => (
    <button
        onClick={() => setActiveTab(name)}
        className={`${activeTab === name
            ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-400'
            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            } px-4 py-2 font-semibold text-sm rounded-md transition-colors`}
    >
        {label}
    </button>
);


// --- Panel Components for Tabs ---

const ProductsPanel = ({ products, setEditingProduct, handleDeleteProduct, setIsAddModalOpen, userRole }) => (
    <div>
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Manage Products</h3>
            <button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-2 bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors">
                <FiPlus /> Add Product
            </button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                {/* Table Head */}
                <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                        <th className="p-4 font-semibold">Name</th>
                        <th className="p-4 font-semibold">Price</th>
                        <th className="p-4 font-semibold">Category</th>
                        <th className="p-4 font-semibold">Qty</th>
                        <th className="p-4 font-semibold">Actions</th>
                    </tr>
                </thead>
                {/* Table Body */}
                <tbody>
                    {products.map(p => (
                        <tr key={p._id} className="border-b dark:border-gray-700">
                            <td className="p-4">{p.name}</td>
                            <td className="p-4">${p.price}</td>
                            <td className="p-4">{p.category}</td>
                            <td className="p-4">{p.quantity}</td>
                            <td className="p-4 flex gap-2">
                                <button onClick={() => setEditingProduct(p)} className="text-amber-500 hover:text-amber-600"><FiEdit size={18} /></button>
                                {userRole === 'admin' && <button onClick={() => handleDeleteProduct(p._id)} className="text-red-500 hover:text-red-600"><FiTrash2 size={18} /></button>}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const UsersPanel = ({ users, handleAssignRole }) => (
    <div>
        <h3 className="text-xl font-bold mb-4">Manage Users</h3>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                        <th className="p-4 font-semibold">User</th>
                        <th className="p-4 font-semibold">Role</th>
                        <th className="p-4 font-semibold">Assign Role</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(u => (
                        <tr key={u._id} className="border-b dark:border-gray-700">
                            <td className="p-4">{u.name || u.email}</td>
                            <td className="p-4 capitalize">{u.role}</td>
                            <td className="p-4">
                                <select value={u.role} onChange={(e) => handleAssignRole(u._id, e.target.value)} className="bg-gray-50 border border-gray-300 rounded-md p-1 dark:bg-gray-600 dark:border-gray-500">
                                    <option value="user">User</option>
                                    <option value="subadmin">Sub-admin</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const OrdersPanel = ({ orders }) => (
    <div>
        <h3 className="text-xl font-bold mb-4">Recent Orders</h3>
        <div className="overflow-x-auto">
             <table className="w-full text-left">
                <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                        <th className="p-4 font-semibold">Order ID</th>
                        <th className="p-4 font-semibold">User</th>
                        <th className="p-4 font-semibold">Total</th>
                        <th className="p-4 font-semibold">Status</th>
                        <th className="p-4 font-semibold">Date</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(o => (
                        <tr key={o._id} className="border-b dark:border-gray-700">
                            <td className="p-4 font-mono text-xs">{o._id}</td>
                            <td className="p-4">{o.user?.name || o.user?.email || "N/A"}</td>
                            <td className="p-4 font-semibold">${o.total.toLocaleString()}</td>
                            <td className="p-4"><span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">{o.status}</span></td>
                            <td className="p-4 text-sm">{new Date(o.createdAt).toLocaleDateString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const PaymentsPanel = ({ payments }) => (
     <div>
        <h3 className="text-xl font-bold mb-4">Payment History</h3>
        <div className="overflow-x-auto">
             <table className="w-full text-left">
                <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                        <th className="p-4 font-semibold">User</th>
                        <th className="p-4 font-semibold">Amount</th>
                        <th className="p-4 font-semibold">Status</th>
                        <th className="p-4 font-semibold">Date</th>
                    </tr>
                </thead>
                <tbody>
                    {payments.map(p => (
                        <tr key={p._id} className="border-b dark:border-gray-700">
                            <td className="p-4">{p.userId?.name || p.userId?.email || "N/A"}</td>
                            <td className="p-4 font-semibold">${p.amount}</td>
                            <td className="p-4">
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${p.status === 'succeeded' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {p.status}
                                </span>
                            </td>
                            <td className="p-4 text-sm">{new Date(p.createdAt).toLocaleDateString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);


// --- Product Form Modal ---
const ProductFormModal = ({ isOpen, closeModal, productData, setProductData, handleSubmit, isEditing }) => (
    <AnimatePresence>
        {isOpen && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
                onClick={closeModal}
            >
                <motion.div
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                    className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-lg p-6"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-bold">{isEditing ? "Edit Product" : "Add New Product"}</h2>
                        <button onClick={closeModal} className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"><FiX size={24} /></button>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Form Fields */}
                        <input type="text" placeholder="Name" value={productData.name} onChange={(e) => setProductData({ ...productData, name: e.target.value })} required className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"/>
                        <div className="flex gap-4">
                           <input type="number" placeholder="Price" value={productData.price} onChange={(e) => setProductData({ ...productData, price: e.target.value })} required className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"/>
                           <input type="number" placeholder="Quantity" value={productData.quantity} onChange={(e) => setProductData({ ...productData, quantity: e.target.value })} required className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"/>
                        </div>
                        <input type="text" placeholder="Category" value={productData.category} onChange={(e) => setProductData({ ...productData, category: e.target.value })} required className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"/>
                        <textarea placeholder="Description" value={productData.description} onChange={(e) => setProductData({ ...productData, description: e.target.value })} required className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"/>
                        <input type="text" placeholder="Image URL" value={productData.image} onChange={(e) => setProductData({ ...productData, image: e.target.value })} className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"/>
                        
                        <div className="flex justify-end gap-4 pt-4">
                           <button type="button" onClick={closeModal} className="px-4 py-2 rounded bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-gray-200 hover:bg-gray-300">Cancel</button>
                           <button type="submit" className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700">{isEditing ? "Save Changes" : "Add Product"}</button>
                        </div>
                    </form>
                </motion.div>
            </motion.div>
        )}
    </AnimatePresence>
);

export default AdminDashboard;