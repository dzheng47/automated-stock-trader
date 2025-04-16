import React from 'react';

const Login = () => {
  return (
    <div className="login-container" style={styles.container}>
      <h2>Login</h2>
      <form style={styles.form}>
        {/* You can add fields here later */}
        <p>This is a placeholder login form.</p>
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '400px',
    margin: '80px auto',
    padding: '2rem',
    border: '1px solid #ccc',
    borderRadius: '8px',
    textAlign: 'center',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
};

export default Login;
