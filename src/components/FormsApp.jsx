import { useform } from "../hooks/useform";

export const FormsApp = () => {

  const initialForm = {
    username: '',
    email: '',
    password: ''
  }

  const { username,email,password, oninputChange } = useform(initialForm)

  const hanleSubmit = (event) => {
    event.preventDefault()
    console.log(username,email,password)
  }

  return (
    <>
      <form onSubmit={hanleSubmit}>
        <div className="mb-3">
          <label htmlFor="username" className="form-label">Username</label>
          <input
            type="text"
            className="form-control"
            id="username"
            name="username"
            value={username}
            onChange={oninputChange}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            value={email}
            onChange={oninputChange}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            id="password"
            name="password"
            value={password}
            onChange={oninputChange}
          />
        </div>
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>
    </>
  )

};
