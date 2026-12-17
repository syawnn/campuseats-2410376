import { useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth'
import { auth } from '../firebase.js'
import { AuthContext } from './auth-context.js'
import { ensureUserProfile, subscribeToProfile } from '../services/users.js'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState(null)

  useEffect(() => {
  let stopProfile = () => {}
  let cancelProfileLoad = () => {}

  const stopAuth = onAuthStateChanged(auth, async (firebaseUser) => {
    cancelProfileLoad()
    stopProfile()

    let cancelled = false
    cancelProfileLoad = () => { cancelled = true }

    setUser(firebaseUser)
    setProfile(null)
    setLoading(Boolean(firebaseUser))

    if (!firebaseUser) return

    try {
      await ensureUserProfile(firebaseUser)
      if (cancelled) return

      stopProfile = subscribeToProfile(
        firebaseUser.uid,
        (nextProfile) => {
          if (cancelled) return
          setProfile(nextProfile)
          setLoading(false)
        },
        (error) => {
          if (cancelled) return
          console.error('Could not load user profile:', error)
          setLoading(false)
        },
      )
    } catch (error) {
      if (cancelled) return
      console.error('Could not create user profile:', error)
      setLoading(false)
    }
  })

  return () => {
    cancelProfileLoad()
    stopProfile()
    stopAuth()
  }
}, [])

  async function register(name, email, password) {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    )

    await updateProfile(credential.user, { displayName: name })
    setUser({ ...credential.user, displayName: name })
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password)
  }

  function loginWithGoogle() {
    return signInWithPopup(auth, new GoogleAuthProvider())
  }

  function logout() {
    return signOut(auth)
  }

  const value = {
    user,
    profile,
    role: profile?.role ?? null,
    loading,
    register,
    login,
    loginWithGoogle,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}