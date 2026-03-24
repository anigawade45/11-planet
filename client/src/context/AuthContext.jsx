// ─────────────────────────────────────────────────────────────────
//  AuthContext — Clerk only (no backend yet)
//
//  Wraps Clerk's useUser and useAuth into one clean hook
//  so every component imports from ONE place.
//
//  When backend is ready — ADD profile fetching here.
//  Components that use useAuth() need ZERO changes.
//
//  Usage:
//    import { useAuth } from '@/context/AuthContext'
//    const { user, isSignedIn, displayName, avatarUrl } = useAuth()
// ─────────────────────────────────────────────────────────────────
import { createContext, useContext, useCallback } from 'react'
import { useUser, useAuth as useClerkAuth } from '@clerk/clerk-react'

const AuthContext = createContext(null)

// ── Provider ──────────────────────────────────────────────────────
export function AuthProvider({ children }) {
    const { user, isLoaded, isSignedIn } = useUser()
    const { signOut: clerkSignOut } = useClerkAuth()

    // ── Computed helpers ──────────────────────────────────────────

    // Best display name from whatever Clerk has
    const displayName =
        user?.fullName ||
        user?.username ||
        user?.primaryEmailAddress?.emailAddress?.split('@')[0] ||
        'User'

    // Email string
    const email = user?.primaryEmailAddress?.emailAddress || ''

    // Clerk profile image
    const avatarUrl = user?.imageUrl || null

    // User initials — fallback avatar when no image
    const initials = displayName
        .split(' ')
        .map(w => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)

    // Clean sign out
    const signOut = useCallback(async () => {
        await clerkSignOut()
    }, [clerkSignOut])

    // ── Placeholders — filled in when backend is ready ────────────
    // These are null now but the shape is defined so Profile.jsx
    // can render "not filled yet" states without breaking.
    const profile = null          // will be: { contactNo, profession, degree... }
    const profileLoading = false  // will be: true while fetching
    const profileComplete = false // will be: true after Step 2 is saved to DB
    const isStudent = false    // will be: profile?.profession === 'student'
    const isResearcher = false    // will be: profile?.profession === 'researcher'
    const isAdmin = false    // will be: profile?.role === 'admin'

    // Stub — will call PATCH /users/me when backend is ready
    const updateProfile = async () => {
        console.warn('updateProfile: backend not connected yet')
        return { success: false, error: 'Backend not ready' }
    }

    // ── Context value ─────────────────────────────────────────────
    const value = {
        // Clerk — available NOW
        user,
        isSignedIn: !!isSignedIn,
        isLoaded,
        displayName,
        email,
        avatarUrl,
        initials,
        signOut,

        // Server profile — all null/false until backend is connected
        profile,
        profileLoading,
        profileComplete,
        isStudent,
        isResearcher,
        isAdmin,
        updateProfile,
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

// ── Hook ──────────────────────────────────────────────────────────
export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within AuthProvider')
    return ctx
}