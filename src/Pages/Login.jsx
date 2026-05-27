import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getUsers } from '../services/api'
import { useAuth } from '../context/AuthContext'
import './Login.css'

const Login = () => {

    const [form,setForm] = useState({ email:"", password:"" })
    const [error,setError] = useState("")
    const {login} = useAuth();
    const navigate = useNavigate()

    const handleChange = (e)=>{
        const {name,value} = e.target;
        setForm({...form,[name]:value})
    }

    const handleSubmit = async(e)=>{
        e.preventDefault();

        try {
            const users = await getUsers();

            const foundUser = users.find((user)=> user.email == form.email && user.password == form.password )

            if(foundUser){
                login(foundUser)
                navigate("/");
            }else{
                setError("Invalid Email or Password")
            }

        } catch {
            setError("Server Error. Make sure JSON Server is running")
        }
    }

    return (
        <div className='auth-page'>
            <div className='container'>
                <div className='row justify-content-center align-items-center vh-100'>
                    <div className='col-md-6'>
                        <div className='auth-card'>
                            <div className='auth-header'>
                                <span className='badge'>Welcome back</span>
                                <h2>Sign in to your account</h2>
                                <p className='muted'>Securely access your dashboard, blog drafts, and saved posts.</p>
                            </div>
                            {error && <div className='alert alert-danger'>{error}</div>}
                            <form onSubmit={handleSubmit}>
                                <div className='mb-3'>
                                    <label className='form-label'>Email</label>
                                    <input type='email' name='email' className='form-control' value={form.email} onChange={handleChange} required />
                                </div>
                                <div className='mb-3'>
                                    <label className='form-label'>Password</label>
                                    <input type='password' name='password' className='form-control' value={form.password} onChange={handleChange} required />
                                </div>

                                <div className='d-flex justify-content-between align-items-center mb-3'>
                                    <Link to='#' className='muted'>Forgot password?</Link>
                                    <button className='btn btn-primary px-4 py-3' type='submit'>Log in</button>
                                </div>
                                <div className='text-center muted'>Don't have an account? <Link to="/register">Sign up</Link></div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login
