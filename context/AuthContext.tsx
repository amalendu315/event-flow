"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import type { Customer } from "../lib/types";
import { customers } from "../lib/data";

interface AuthContextType {
  user: Customer | null;
  login: (userId: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<Customer | null>(null);

  const login = (userId: string) => {
    const customer = customers.find((c) => c.id === userId) || null;
    setUser(customer);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
