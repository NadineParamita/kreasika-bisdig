
const USERS_KEY = "kreasika_users";
const SESSION_KEY = "kreasika_session";
const ORDERS_KEY = "kreasika_orders";

// Mengambil data pengguna
export function getUsers() {
  if (typeof window === "undefined") return [];

  const users = localStorage.getItem(USERS_KEY);

  if (!users) {
    const defaultUsers = [
      {
        id: "admin-001",
        name: "Admin Kreasika",
        email: "admin@kreasika.com",
        password: "admin123",
        role: "admin",
      },
    ];

    localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
    return defaultUsers;
  }

  return JSON.parse(users);
}

// Menyimpan data pengguna
export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Registrasi pengguna baru
export function registerUser(userData) {
  const users = getUsers();

  const emailExists = users.some(
    (user) => user.email === userData.email
  );

  if (emailExists) {
    return { success: false, message: "Email sudah terdaftar." };
  }

  const newUser = {
    id: Date.now().toString(),
    ...userData,
  };

  users.push(newUser);
  saveUsers(users);

  return { success: true, user: newUser };
}

// Login pengguna
export function loginUser(email, password) {
  const users = getUsers();

  const user = users.find(
    (item) =>
      item.email === email &&
      item.password === password
  );

  if (!user) {
    return {
      success: false,
      message: "Email atau password salah.",
    };
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify(user));

  return { success: true, user };
}

// Mengambil pengguna yang sedang login
export function getCurrentUser() {
  if (typeof window === "undefined") return null;

  const session = localStorage.getItem(SESSION_KEY);

  return session ? JSON.parse(session) : null;
}

// Logout
export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}

// Mengambil semua pesanan
export function getOrders() {
  if (typeof window === "undefined") return [];

  return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
}

// Menyimpan semua pesanan
export function saveOrders(orders) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

// Membuat pesanan baru
export function createOrder(orderData) {
  const orders = getOrders();

  const newOrder = {
    id: "ORD-" + Date.now(),
    ...orderData,
    status: "Menunggu Konfirmasi",
    partnerId: null,
    createdAt: new Date().toISOString(),
  };

  orders.push(newOrder);
  saveOrders(orders);

  return newOrder;
}

// Mengubah status pesanan
export function updateOrder(orderId, updates) {
  const orders = getOrders();

  const updatedOrders = orders.map((order) =>
    order.id === orderId
      ? { ...order, ...updates }
      : order
  );

  saveOrders(updatedOrders);

  return updatedOrders;
}
