/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useCallback, useState, useEffect } from 'react'
import { useUser, useAuth as useClerkAuth } from '@clerk/clerk-react'
import { AuthService } from '@/features/auth/services/authService'

const AuthContext = createContext(null)

// ── Provider ──────────────────────────────────────────────────────
export function AuthProvider({ children }) {
    const { user, isLoaded, isSignedIn } = useUser()
    const { signOut: clerkSignOut } = useClerkAuth()

    const [profile, setProfile] = useState(null)
    const [profileLoading, setProfileLoading] = useState(true)
    const [needsMobileNumber, setNeedsMobileNumber] = useState(false)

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
        ? displayName.trim().split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0, 2)
        : 'U'

    useEffect(() => {
        const fetchProfile = async () => {
            if (!isSignedIn || !user) {
                setProfile(null)
                setProfileLoading(false)
                setNeedsMobileNumber(false)
                return
            }
            try {
                setProfileLoading(true)
                const data = await AuthService.getProfile()
                setProfile(data.user)
                setNeedsMobileNumber(!data.user.contactNo)
            } catch (err) {
                if (err.response?.status === 404) {
                    // Create skeleton profile for Google OAuth / newly registered users
                    try {
                        const createData = await AuthService.createProfile({
                            clerkUserId: user.id,
                            email: user.primaryEmailAddress?.emailAddress || '',
                            fullName: user.fullName || user.username || ''
                        })
                        setProfile(createData.user)
                        setNeedsMobileNumber(!createData.user.contactNo)
                    } catch (createErr) {
                        console.error('Failed to create skeleton profile:', createErr)
                    }
                } else {
                    console.error('Error fetching user profile:', err)
                }
            } finally {
                setProfileLoading(false)
            }
        }

        if (isLoaded) {
            fetchProfile()
        }
    }, [isLoaded, isSignedIn, user])

    // Clean sign out
    const signOut = useCallback(async () => {
        await clerkSignOut()
        setProfile(null)
        setNeedsMobileNumber(false)
    }, [clerkSignOut])

    const deleteProfile = async () => {
        try {
            await AuthService.deleteProfile()
            await signOut()
            return { success: true }
        } catch (err) {
            console.error('Failed to delete profile:', err)
            return { success: false, error: err.response?.data?.message || err.message }
        }
    }

    const profileComplete = !!profile?.contactNo
    const isAdmin = profile?.role === 'admin'

    const updateProfile = async (updates) => {
        try {
            const data = await AuthService.updateProfile(updates)
            setProfile(data.user)
            if (updates.contactNo) {
                setNeedsMobileNumber(false)
            }
            return { success: true, user: data.user }
        } catch (err) {
            console.error('Failed to update profile:', err)
            return { success: false, error: err.response?.data?.message || err.message }
        }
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
        deleteProfile,

        // Server profile
        profile,
        profileLoading,
        profileComplete,
        isAdmin,
        needsMobileNumber,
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