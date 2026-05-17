import { createContext, useContext, useState } from "react"

const AuthContext = createContext()

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user")

    return savedUser ? JSON.parse(savedUser) : null
  })

  function login(email, password) {
    const users = [
      {
        name: "Admin User",
        email: "admin@test.com",
        password: "123456",
        role: "admin",
      },
      {
        name: "Cashier User",
        email: "cashier@test.com",
        password: "123456",
        role: "cashier",
      },
      {
        name: "Waiter User",
        email: "waiter@test.com",
        password: "123456",
        role: "waiter",
      },
    ]

    const foundUser = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    )

    if (!foundUser) {
      return false
    }

    const loggedUser = {
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role,
    }

    setUser(loggedUser)
    localStorage.setItem("user", JSON.stringify(loggedUser))

    return true
  }

  function logout() {
    setUser(null)
    localStorage.removeItem("user")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

function useAuth() {
  return useContext(AuthContext)
}

export { AuthProvider, useAuth }