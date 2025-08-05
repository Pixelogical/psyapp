"use client";

import { useAuthStore } from "@/store/authStore";

export default function LogoutButton() {
  const logout = useAuthStore((state) => state.logout);

  return (
    <button onClick={logout} className="btn btn-error text-white">
      Logout
    </button>
  );
}
