import { supabase } from "@/lib/supabase";
import type { AdminUser, UserRole } from "@/types";

const STORAGE_KEY = "smartopd_admin";

export const authService = {
  async register(email: string, password: string, name: string, role: UserRole): Promise<{ success: boolean; user: AdminUser | null; error?: string }> {
    // Validate inputs
    if (!email || !password || !name) {
      console.error("[AuthService] Missing required fields");
      return { success: false, user: null, error: "Missing email, password, or name" };
    }

    if (password.length < 6) {
      console.error("[AuthService] Password too short");
      return { success: false, user: null, error: "Password must be at least 6 characters" };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          role,
        },
      },
    });

    if (error || !data.user) {
      console.error("[AuthService] Registration failed:", error?.message || "Unknown error");
      return { success: false, user: null, error: error?.message || "Registration failed" };
    }

    const user: AdminUser = {
      email: data.user.email!,
      name,
      role,
      isAuthenticated: true,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));

    return { success: true, user };
  },

  async login(email: string, password: string): Promise<{ success: boolean; user: AdminUser | null; error?: string }> {
    // Validate inputs
    if (!email || !password) {
      console.error("[AuthService] Email or password missing");
      return { success: false, user: null, error: "Email and password are required" };
    }

    console.log("[AuthService] Attempting login for:", email);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error("[AuthService] Login failed - Status:", error.status);
      console.error("[AuthService] Login failed - Message:", error.message);
      console.error("[AuthService] Login failed - Error:", error);
      
      // Provide more specific error messages
      if (error.status === 400) {
        if (error.message?.includes("Invalid login credentials")) {
          return { success: false, user: null, error: "Invalid email or password" };
        } else if (error.message?.includes("Email not confirmed")) {
          return { success: false, user: null, error: "Please verify your email before logging in" };
        }
        return { success: false, user: null, error: "Login failed: " + (error.message || "Invalid credentials") };
      }
      return { success: false, user: null, error: error.message || "Login failed" };
    }

    if (!data.user) {
      console.error("[AuthService] No user returned from login");
      return { success: false, user: null, error: "Login failed: No user data" };
    }

    console.log("[AuthService] Login successful for user ID:", data.user.id);

    // Fetch user profile
    let profile = null;
    const { data: profileData, error: profileError } = await supabase
      .from("profiles")
      .select("name, role")
      .eq("id", data.user.id)
      .single();

    if (profileError) {
      console.warn("[AuthService] Profile not found, creating new profile for:", email);
      
      // Auto-create profile if it doesn't exist (handles manually created users)
      const { data: newProfile, error: createError } = await supabase
        .from("profiles")
        .insert({
          id: data.user.id,
          name: email.split("@")[0],
          role: "RECEPTIONIST",
        })
        .select("name, role")
        .single();

      if (createError) {
        console.error("[AuthService] Failed to create profile:", createError.message);
        // Continue with defaults anyway
      } else {
        profile = newProfile;
        console.log("[AuthService] Profile created successfully");
      }
    } else {
      profile = profileData;
    }

    const user: AdminUser = {
      email: data.user.email!,
      name: profile?.name || data.user.email!,
      role: (profile?.role as UserRole) || "RECEPTIONIST",
      isAuthenticated: true,
    };

    console.log("[AuthService] Login complete. User role:", user.role);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));

    return { success: true, user };
  },

  async logout() {
    console.log("[AuthService] Logging out");
    await supabase.auth.signOut();
    localStorage.removeItem(STORAGE_KEY);
  },

  isAuthenticated(): boolean {
    const isAuth = !!localStorage.getItem(STORAGE_KEY);
    console.log("[AuthService] isAuthenticated:", isAuth);
    return isAuth;
  },

  getCurrentUser(): AdminUser | null {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    try {
      return JSON.parse(data);
    } catch (e) {
      console.error("[AuthService] Failed to parse stored user:", e);
      return null;
    }
  },

  getRole(): UserRole | null {
    return authService.getCurrentUser()?.role ?? null;
  },
};
