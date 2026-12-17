const Login19 = () => {
  const handleLogin = (formData) =>{
    const username = formData.get("username");
    const password = formData.get("password");
    console.log(username,password);
  }

  

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <form action={handleLogin}
        className="w-full max-w-sm space-y-4 rounded-xl bg-white p-6 shadow-md"
      >
        <h2 className="text-center text-2xl font-bold text-gray-800">Login form by React19</h2>

        <input
          type="text"
          name="username"
          placeholder="Enter username"
          
          className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 active:bg-blue-800"
        >
          Login
        </button>
      </form>
    </div>
  );
};
export default Login19;