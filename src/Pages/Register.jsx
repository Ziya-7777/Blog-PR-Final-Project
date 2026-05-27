import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createUser, getUsers } from '../services/api'
import './Register.css'

const Register = () => {

  const [form,setForm]=useState({ name:"", email:"", password:"" })
  const [error,setError]=useState("")
  const navigate = useNavigate()

  const handleChange =(e)=>{
    const {name,value} = e.target;
    setForm({...form,[name]:value})
  }
 
  const handleSubmit = async(e)=>{
    e.preventDefault();

    try {
      const users = await getUsers();

      const existingUser = users.find((user)=> user.email == form.email );

      if(existingUser){
        setError("Email already registered!!");
        return;
      }

      const newUser = {...form, role: "user"}
      await createUser(newUser);

      alert("Register Successfully");
      navigate("/login")

    } catch {
      setError("Server Error")
    }

  }

  return (
    <div className="auth-page">
      <div className="container">
        <div className="row justify-content-center align-items-center vh-100">
          <div className="col-md-6">
            <div className="auth-card">
              <div className='auth-header'>
                <span className='badge'>Create account</span>
                <h2>Start sharing and exploring</h2>
                <p className='muted'>Build your profile and publish blogs in seconds.</p>
              </div>
              {error && <div className='alert alert-danger'>{error}</div>}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <input type="text" className="form-control" name='name' value={form.name} placeholder="Full Name" onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <input type="email" className="form-control" name='email' value={form.email} placeholder="Email" onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <input type="password" className="form-control" name='password' value={form.password} placeholder="Password" onChange={handleChange} required />
                </div>
                <div className="d-grid">
                  <button type='submit' className='btn btn-primary py-3'>Sign up</button>
                </div>
              </form>
              <div className="mt-3 text-center muted">
                <p>Have an account? <Link to='/login'>Log in</Link></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
