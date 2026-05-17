import { useState } from "react"
import { useNavigate } from "react-router-dom"

import { useAuth } from "../context/AuthContext"

function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  function handleSubmit(event){
    event.preventDefault()

    const success = login(email,password)

    if(success){
      navigate("dashboard")
    } else {
      setError("İnvalid email or password")
    }
  }

  return (
    <div className="container d-flex justify-content-center align-items-center ">
      <div className="card border-0 shadow-sm " style={{width:"400px"}}>
        <div className="card-body p-4">
          <h2 className="mb-3 text-center">Restaurant POS Login</h2>
          <p className="text-muted text-center">
            admin@test.com / cashier@test.com / waiter@test.com
            <br/>
          </p>

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="">
              <label className="form-label">Email</label>
              <input
              className="form-control"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@test.com"
              >
              </input>
            </div>

            <div>
              <label className="form-label">Password</label>
              <input
              className="form-control"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="123456"
              >
              
              </input>
            </div>

            <button className="btn btn-primary mt-4 w-100" type="submit">
              Login
            </button>

          </form>
        </div>
      </div>
    </div>
  )
}

export default LoginPage