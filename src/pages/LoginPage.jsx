import { useState } from 'react';

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = username.trim();
    if (name && password) {
      onLogin(name);
    } else {
      alert('Please enter both username and password');
    }
  };

  return (
    <div className="container-fluid">
      <div className="row no-gutter">
        <div className="col-md-6 d-none d-md-flex bg-image" />
        <div className="col-md-6 bg-light">
          <div className="login d-flex align-items-center py-5">
            <div className="container">
              <div className="row">
                <div className="col-lg-10 col-xl-7 mx-auto">
                  <h4 className="display-4 login-title">LOG IN</h4>
                  <p className="text-muted mb-4">Welcome Back to Reelviews!</p>
                  <form onSubmit={handleSubmit}>
                    <div className="form-group mb-3">
                      <input
                        id="inputEmail"
                        type="text"
                        placeholder="Username"
                        aria-label="Username"
                        autoComplete="username"
                        required
                        autoFocus
                        className="form-control border-0 shadow-sm px-4 form-input"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                      />
                    </div>
                    <div className="form-group mb-3">
                      <input
                        id="inputPassword"
                        type="password"
                        placeholder="Password"
                        aria-label="Password"
                        autoComplete="current-password"
                        required
                        className="form-control border-0 shadow-sm px-4 text-primary form-input"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                    <button type="submit" className="login-button text-white">
                      LOGIN
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
