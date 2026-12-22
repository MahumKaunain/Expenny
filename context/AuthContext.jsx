
'use client'

import { auth, db } from "@/firebase"
import { subscriptions } from "@/utils"
import {
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth"
import {
    doc,
    getDoc,
    setDoc
} from "firebase/firestore"
import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react"

const AuthContext = createContext()

export function useAuth() {
    return useContext(AuthContext)
}

export function AuthProvider(props) {
    const { children } = props

    const [currentUser, setCurrentUser] = useState(null)
    const [userData, setUserData] = useState(null)
    const [loading, setLoading] = useState(true)

    // Signup
    function signup(email, password) {
        return createUserWithEmailAndPassword(auth, email, password)
    }

    // Login
    function login(email, password) {
        return signInWithEmailAndPassword(auth, email, password)
    }

    // Logout
    function logout() {
        setCurrentUser(null)
        setUserData(null)
        return signOut(auth)
    }

    // Save data to Firebase
    async function saveToFirebase(data) {
        try {
            const userRef = doc(db, 'users', currentUser.uid)

            await setDoc(userRef, {
                subscriptions: data
            }, { merge: true })

        } catch (err) {
            console.error("Error saving data:", err.message)
        }
    }

    // Add subscription
    async function handleAddSubscription(newSubscription) {
        if (userData.subscriptions.length > 30) {
            return
        }

        const newSubscriptions = [
            ...userData.subscriptions,
            newSubscription
        ]

        setUserData({ subscriptions: newSubscriptions })

        await saveToFirebase(newSubscriptions)
    }

    // Delete subscription
    async function handleDeleteSubscription(index) {
        const newSubscriptions = userData.subscriptions.filter(
            (val, valIndex) => valIndex !== index
        )

        setUserData({ subscriptions: newSubscriptions })

        await saveToFirebase(newSubscriptions)
    }

    // Check authentication and fetch user data
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {

            setCurrentUser(user)

            if (!user) {
                setUserData(null)
                setLoading(false)
                return
            }

            setLoading(true)

            try {
                const docRef = doc(db, 'users', user.uid)
                const docSnap = await getDoc(docRef)

                let firebaseData = { subscriptions: [] }

                if (docSnap.exists()) {
                    firebaseData = docSnap.data()
                }

                setUserData(firebaseData)

            } catch (err) {
                console.error("Firebase error:", err)
                setUserData({ subscriptions: [] })

            } finally {
                setLoading(false)
            }
        })

        return unsubscribe
    }, [])

    const value = {
        currentUser,
        userData,
        loading,
        signup,
        login,
        logout,
        handleAddSubscription,
        handleDeleteSubscription
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
