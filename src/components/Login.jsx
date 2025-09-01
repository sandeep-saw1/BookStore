import React, { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";

const AuthModal = () => {
  const [modalType, setModalType] = useState(null); // "login" | "signup" | null

  // States for forms
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirm, setSignupConfirm] = useState("");
  const [signupError, setSignupError] = useState("");

  // Login Submit
  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      setLoginError("⚠️ Please fill all fields!");
    } else {
      setLoginError("");
      alert("✅ Logged in successfully!");
      setModalType(null);
    }
  };

  // Signup Submit
  const handleSignup = (e) => {
    e.preventDefault();
    if (!signupName || !signupEmail || !signupPassword || !signupConfirm) {
      setSignupError("⚠️ Please fill all fields!");
    } else if (signupPassword !== signupConfirm) {
      setSignupError("⚠️ Passwords do not match!");
    } else {
      setSignupError("");
      alert("✅ Account created successfully!");
      setModalType(null);
    }
  };

  return (
    <div>
      {/* Trigger */}
      <button
        onClick={() => setModalType("login")}
        className="px-4 py-2 rounded-lg bg-black text-white hover:bg-gray-800"
      >
        Login
      </button>

      {/* LOGIN MODAL */}
      <Dialog.Root open={modalType === "login"} onOpenChange={(open) => !open && setModalType(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50" />
          <Dialog.Content className="fixed top-1/2 left-1/2 w-[90%] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white shadow-lg p-6">
            <Dialog.Title className="text-2xl font-bold mb-4">Log in</Dialog.Title>

            <form className="space-y-4" onSubmit={handleLogin}>
              Email
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="Enter email"
                className="w-full px-3 py-2 border rounded-lg"
              />
              Password
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-3 py-2 border rounded-lg"
              />

              {loginError && <p className="text-red-500 text-sm">{loginError}</p>}

              <button
                type="submit"
                className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800"
              >
                Login
              </button>

              <p className="text-center text-sm text-gray-600 mt-2">
                Don’t have an account?{" "}
                <button
                  type="button"
                  onClick={() => setModalType("signup")}
                  className="text-blue-600 hover:underline"
                >
                  Sign up
                </button>
              </p>
            </form>

            <Dialog.Close asChild>
              <button className="absolute top-2 right-2 text-gray-500 hover:text-black">✖</button>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* SIGNUP MODAL */}
      <Dialog.Root open={modalType === "signup"} onOpenChange={(open) => !open && setModalType(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50" />
          <Dialog.Content className="fixed top-1/2 left-1/2 w-[90%] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white shadow-lg p-6">
            <Dialog.Title className="text-2xl font-bold mb-4">Sign up</Dialog.Title>

            <form className="space-y-4" onSubmit={handleSignup}>
              User Name
              <input
                type="text"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                placeholder="Enter username"
                className="w-full px-3 py-2 border rounded-lg"
              />
              Email
              <input
                type="email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                placeholder="Enter email"
                className="w-full px-3 py-2 border rounded-lg"
              />
              Password
              <input
                type="password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                placeholder="Create password"
                className="w-full px-3 py-2 border rounded-lg"
              />
              Confirm Password
              <input
                type="password"
                value={signupConfirm}
                onChange={(e) => setSignupConfirm(e.target.value)}
                placeholder="Confirm password"
                className="w-full px-3 py-2 border rounded-lg"
              />

              {signupError && <p className="text-red-500 text-sm">{signupError}</p>}

              <button
                type="submit"
                className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800"
              >
                Sign Up
              </button>
            </form>

            <Dialog.Close asChild>
              <button className="absolute top-2 right-2 text-gray-500 hover:text-black">✖</button>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
};

export default AuthModal;
